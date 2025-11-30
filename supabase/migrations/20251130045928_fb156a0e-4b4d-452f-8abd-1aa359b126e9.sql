-- Update all existing 'student' users to 'admin' role
UPDATE public.user_roles 
SET role = 'admin' 
WHERE role = 'student';

-- Create attendance records table for tracking check-ins/check-outs
CREATE TABLE IF NOT EXISTS public.attendance_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  date date NOT NULL DEFAULT CURRENT_DATE,
  check_in timestamptz NOT NULL DEFAULT now(),
  check_out timestamptz,
  status text NOT NULL DEFAULT 'present' CHECK (status IN ('present', 'absent', 'late', 'half-day')),
  work_hours numeric(4,2),
  notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(user_id, date)
);

-- Enable RLS on attendance_records
ALTER TABLE public.attendance_records ENABLE ROW LEVEL SECURITY;

-- Employees can view their own attendance
CREATE POLICY "Employees can view own attendance" 
ON public.attendance_records 
FOR SELECT 
USING (auth.uid() = user_id);

-- Admins can view all attendance records
CREATE POLICY "Admins can view all attendance" 
ON public.attendance_records 
FOR SELECT 
USING (public.has_role(auth.uid(), 'admin'));

-- Employees can insert their own attendance
CREATE POLICY "Employees can insert own attendance" 
ON public.attendance_records 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- Employees can update their own attendance
CREATE POLICY "Employees can update own attendance" 
ON public.attendance_records 
FOR UPDATE 
USING (auth.uid() = user_id);

-- Admins can update any attendance
CREATE POLICY "Admins can update all attendance" 
ON public.attendance_records 
FOR UPDATE 
USING (public.has_role(auth.uid(), 'admin'));

-- Admins can delete any attendance
CREATE POLICY "Admins can delete attendance" 
ON public.attendance_records 
FOR DELETE 
USING (public.has_role(auth.uid(), 'admin'));

-- Create trigger for updating updated_at
CREATE TRIGGER update_attendance_updated_at
BEFORE UPDATE ON public.attendance_records
FOR EACH ROW
EXECUTE FUNCTION public.handle_updated_at();

-- Create function to calculate work hours
CREATE OR REPLACE FUNCTION public.calculate_work_hours()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NEW.check_out IS NOT NULL THEN
    NEW.work_hours = EXTRACT(EPOCH FROM (NEW.check_out - NEW.check_in)) / 3600;
  END IF;
  RETURN NEW;
END;
$$;

-- Create trigger to auto-calculate work hours
CREATE TRIGGER calculate_work_hours_trigger
BEFORE INSERT OR UPDATE ON public.attendance_records
FOR EACH ROW
EXECUTE FUNCTION public.calculate_work_hours();