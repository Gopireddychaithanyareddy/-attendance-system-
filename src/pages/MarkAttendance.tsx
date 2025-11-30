import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Clock, CheckCircle, XCircle } from 'lucide-react';
import { format } from 'date-fns';

export function MarkAttendance() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [todayAttendance, setTodayAttendance] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (user) {
      fetchTodayAttendance();
    }
  }, [user]);

  const fetchTodayAttendance = async () => {
    if (!user) return;
    
    const today = format(new Date(), 'yyyy-MM-dd');
    const { data, error } = await supabase
      .from('attendance_records')
      .select('*')
      .eq('user_id', user.id)
      .eq('date', today)
      .maybeSingle();

    if (error) {
      console.error('Error fetching attendance:', error);
    } else {
      setTodayAttendance(data);
    }
    setLoading(false);
  };

  const handleCheckIn = async () => {
    if (!user) return;

    const now = new Date();
    const today = format(now, 'yyyy-MM-dd');
    const checkInTime = now.toISOString();
    
    // Determine status based on time (late if after 9:30 AM)
    const hour = now.getHours();
    const minute = now.getMinutes();
    const isLate = hour > 9 || (hour === 9 && minute > 30);

    const { data, error } = await supabase
      .from('attendance_records')
      .insert({
        user_id: user.id,
        date: today,
        check_in: checkInTime,
        status: isLate ? 'late' : 'present'
      })
      .select()
      .single();

    if (error) {
      toast({
        title: 'Error',
        description: 'Failed to check in. Please try again.',
        variant: 'destructive',
      });
    } else {
      setTodayAttendance(data);
      toast({
        title: 'Success',
        description: isLate ? 'Checked in (Late)' : 'Checked in successfully!',
      });
    }
  };

  const handleCheckOut = async () => {
    if (!user || !todayAttendance) return;

    const checkOutTime = new Date().toISOString();

    const { data, error } = await supabase
      .from('attendance_records')
      .update({
        check_out: checkOutTime
      })
      .eq('id', todayAttendance.id)
      .select()
      .single();

    if (error) {
      toast({
        title: 'Error',
        description: 'Failed to check out. Please try again.',
        variant: 'destructive',
      });
    } else {
      setTodayAttendance(data);
      toast({
        title: 'Success',
        description: 'Checked out successfully!',
      });
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center min-h-screen">Loading...</div>;
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Mark Attendance</h1>
        <div className="text-right">
          <p className="text-sm text-muted-foreground">{format(currentTime, 'EEEE, MMMM d, yyyy')}</p>
          <p className="text-2xl font-bold flex items-center gap-2">
            <Clock className="h-5 w-5" />
            {format(currentTime, 'hh:mm:ss a')}
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Today's Attendance</CardTitle>
          <CardDescription>Track your work hours by checking in and out</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {!todayAttendance ? (
            <div className="text-center space-y-4">
              <XCircle className="h-16 w-16 text-muted-foreground mx-auto" />
              <p className="text-muted-foreground">You haven't checked in today</p>
              <Button onClick={handleCheckIn} size="lg">
                Check In
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-accent rounded-lg">
                <div>
                  <p className="text-sm text-muted-foreground">Check In</p>
                  <p className="text-xl font-bold">
                    {format(new Date(todayAttendance.check_in), 'hh:mm a')}
                  </p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-500" />
              </div>

              {todayAttendance.check_out ? (
                <div className="flex items-center justify-between p-4 bg-accent rounded-lg">
                  <div>
                    <p className="text-sm text-muted-foreground">Check Out</p>
                    <p className="text-xl font-bold">
                      {format(new Date(todayAttendance.check_out), 'hh:mm a')}
                    </p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-green-500" />
                </div>
              ) : (
                <div className="text-center">
                  <Button onClick={handleCheckOut} size="lg" variant="outline">
                    Check Out
                  </Button>
                </div>
              )}

              {todayAttendance.work_hours && (
                <div className="text-center p-4 border rounded-lg">
                  <p className="text-sm text-muted-foreground">Total Work Hours</p>
                  <p className="text-2xl font-bold">{todayAttendance.work_hours.toFixed(2)} hrs</p>
                </div>
              )}

              <div className="flex items-center justify-center gap-2">
                <span className={`px-3 py-1 rounded-full text-sm ${
                  todayAttendance.status === 'present' ? 'bg-green-500/20 text-green-700' :
                  todayAttendance.status === 'late' ? 'bg-yellow-500/20 text-yellow-700' :
                  'bg-gray-500/20 text-gray-700'
                }`}>
                  {todayAttendance.status.toUpperCase()}
                </span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
