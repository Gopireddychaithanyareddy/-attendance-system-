import { useState, useEffect } from 'react';
import { StatCard } from '@/components/StatCard';
import { AttendanceTable } from '@/components/AttendanceTable';
import { mockEmployees, mockAttendance } from '@/data/mockData';
import { Users, UserCheck, UserX, Clock, TrendingUp } from 'lucide-react';
import { Card } from '@/components/ui/card';

export const Dashboard = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const stats = {
    totalEmployees: mockEmployees.length,
    presentToday: mockAttendance.filter(a => a.status === 'present' || a.status === 'late').length,
    absentToday: mockEmployees.length - mockAttendance.length,
    lateToday: mockAttendance.filter(a => a.status === 'late').length,
    onLeave: mockEmployees.filter(e => e.status === 'on-leave').length,
  };

  const attendanceRate = ((stats.presentToday / stats.totalEmployees) * 100).toFixed(1);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's today's attendance overview.</p>
        </div>
        <Card className="p-4 shadow-card">
          <div className="flex items-center gap-3">
            <Clock className="w-5 h-5 text-primary" />
            <div>
              <p className="text-sm text-muted-foreground">Current Time</p>
              <p className="text-lg font-semibold text-foreground">
                {currentTime.toLocaleTimeString()}
              </p>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Employees"
          value={stats.totalEmployees}
          icon={Users}
          color="primary"
        />
        <StatCard
          title="Present Today"
          value={stats.presentToday}
          icon={UserCheck}
          trend={`${attendanceRate}% attendance`}
          trendUp={Number(attendanceRate) >= 80}
          color="success"
        />
        <StatCard
          title="Absent Today"
          value={stats.absentToday}
          icon={UserX}
          color="destructive"
        />
        <StatCard
          title="Late Arrivals"
          value={stats.lateToday}
          icon={Clock}
          color="warning"
        />
      </div>

      <div>
        <h2 className="text-2xl font-bold text-foreground mb-4">Today's Attendance</h2>
        <AttendanceTable records={mockAttendance} employees={mockEmployees} />
      </div>

      <Card className="p-6 shadow-card">
        <h3 className="text-xl font-bold text-foreground mb-4">Quick Stats</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Attendance Rate</p>
              <p className="text-2xl font-bold text-foreground">{attendanceRate}%</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-warning/10 flex items-center justify-center">
              <Clock className="w-6 h-6 text-warning" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Avg. Check-in Time</p>
              <p className="text-2xl font-bold text-foreground">9:05 AM</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
              <Users className="w-6 h-6 text-success" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">On Leave</p>
              <p className="text-2xl font-bold text-foreground">{stats.onLeave}</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};
