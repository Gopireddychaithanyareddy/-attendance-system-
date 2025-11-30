import { useState } from 'react';
import { AttendanceTable } from '@/components/AttendanceTable';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { mockEmployees, mockAttendance } from '@/data/mockData';
import { AttendanceRecord } from '@/types/employee';
import { Calendar, Download, Filter } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';

export const Attendance = () => {
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>(mockAttendance);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const { toast } = useToast();

  const filteredRecords = attendanceRecords.filter(record => {
    const matchesDate = record.date === selectedDate;
    const matchesStatus = filterStatus === 'all' || record.status === filterStatus;
    return matchesDate && matchesStatus;
  });

  const handleCheckIn = (employeeId: string) => {
    const now = new Date();
    const timeString = now.toTimeString().split(' ')[0];
    const isLate = now.getHours() > 9 || (now.getHours() === 9 && now.getMinutes() > 10);
    
    const newRecord: AttendanceRecord = {
      id: Date.now().toString(),
      employeeId,
      date: selectedDate,
      checkIn: timeString,
      checkOut: null,
      status: isLate ? 'late' : 'present',
      workHours: 0,
    };

    setAttendanceRecords([...attendanceRecords, newRecord]);
    toast({
      title: 'Check-in successful',
      description: `Employee checked in at ${timeString}`,
    });
  };

  const handleCheckOut = (recordId: string) => {
    const now = new Date();
    const timeString = now.toTimeString().split(' ')[0];
    
    setAttendanceRecords(attendanceRecords.map(record => {
      if (record.id === recordId) {
        const checkInTime = new Date(`2000-01-01T${record.checkIn}`);
        const checkOutTime = new Date(`2000-01-01T${timeString}`);
        const workHours = (checkOutTime.getTime() - checkInTime.getTime()) / (1000 * 60 * 60);
        
        return {
          ...record,
          checkOut: timeString,
          workHours: Number(workHours.toFixed(2)),
        };
      }
      return record;
    }));

    toast({
      title: 'Check-out successful',
      description: `Employee checked out at ${timeString}`,
    });
  };

  const handleExport = () => {
    toast({
      title: 'Exporting data',
      description: 'Attendance report is being generated...',
    });
  };

  const employeesWithoutAttendance = mockEmployees.filter(
    emp => !attendanceRecords.some(record => record.employeeId === emp.id && record.date === selectedDate)
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Attendance Tracking</h1>
          <p className="text-muted-foreground">Monitor and manage employee attendance records.</p>
        </div>
        <Button onClick={handleExport} variant="outline">
          <Download className="w-4 h-4 mr-2" />
          Export Report
        </Button>
      </div>

      <Card className="p-6 shadow-card">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <label className="text-sm font-medium text-muted-foreground mb-2 block">Date</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <div className="flex-1">
            <label className="text-sm font-medium text-muted-foreground mb-2 block">Status Filter</label>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger>
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="present">Present</SelectItem>
                <SelectItem value="absent">Absent</SelectItem>
                <SelectItem value="late">Late</SelectItem>
                <SelectItem value="half-day">Half Day</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      {employeesWithoutAttendance.length > 0 && (
        <Card className="p-6 shadow-card">
          <h3 className="text-lg font-semibold text-foreground mb-4">Quick Check-In</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {employeesWithoutAttendance.map(employee => (
              <Button
                key={employee.id}
                variant="outline"
                className="justify-start"
                onClick={() => handleCheckIn(employee.id)}
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-semibold text-sm mr-3">
                  {employee.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                </div>
                {employee.name}
              </Button>
            ))}
          </div>
        </Card>
      )}

      <div>
        <h2 className="text-2xl font-bold text-foreground mb-4">Attendance Records</h2>
        <AttendanceTable records={filteredRecords} employees={mockEmployees} />
      </div>
    </div>
  );
};
