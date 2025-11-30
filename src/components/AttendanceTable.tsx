import { AttendanceRecord } from '@/types/employee';
import { Employee } from '@/types/employee';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';

interface AttendanceTableProps {
  records: AttendanceRecord[];
  employees: Employee[];
}

export const AttendanceTable = ({ records, employees }: AttendanceTableProps) => {
  const getEmployeeName = (employeeId: string) => {
    const employee = employees.find(e => e.id === employeeId);
    return employee?.name || 'Unknown';
  };

  const statusColors = {
    present: 'bg-success/10 text-success border-success/20',
    absent: 'bg-destructive/10 text-destructive border-destructive/20',
    late: 'bg-warning/10 text-warning border-warning/20',
    'half-day': 'bg-secondary/10 text-secondary border-secondary/20',
  };

  const calculateWorkHours = (checkIn: string, checkOut: string | null) => {
    if (!checkOut) return 'In Progress';
    const checkInTime = new Date(`2000-01-01T${checkIn}`);
    const checkOutTime = new Date(`2000-01-01T${checkOut}`);
    const hours = (checkOutTime.getTime() - checkInTime.getTime()) / (1000 * 60 * 60);
    return `${hours.toFixed(1)}h`;
  };

  return (
    <Card className="shadow-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Employee</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Check In</TableHead>
            <TableHead>Check Out</TableHead>
            <TableHead>Work Hours</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {records.map((record) => (
            <TableRow key={record.id}>
              <TableCell className="font-medium">{getEmployeeName(record.employeeId)}</TableCell>
              <TableCell>{new Date(record.date).toLocaleDateString()}</TableCell>
              <TableCell>{record.checkIn}</TableCell>
              <TableCell>{record.checkOut || '-'}</TableCell>
              <TableCell>{calculateWorkHours(record.checkIn, record.checkOut)}</TableCell>
              <TableCell>
                <Badge className={statusColors[record.status]}>
                  {record.status}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
};
