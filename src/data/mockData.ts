import { Employee, AttendanceRecord, LeaveRequest } from '@/types/employee';

export const mockEmployees: Employee[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@company.com',
    department: 'Engineering',
    position: 'Senior Developer',
    phone: '+1 234-567-8901',
    joinDate: '2022-01-15',
    status: 'active',
  },
  {
    id: '2',
    name: 'Michael Chen',
    email: 'michael.chen@company.com',
    department: 'Design',
    position: 'UI/UX Designer',
    phone: '+1 234-567-8902',
    joinDate: '2021-06-20',
    status: 'active',
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    email: 'emily.rodriguez@company.com',
    department: 'Marketing',
    position: 'Marketing Manager',
    phone: '+1 234-567-8903',
    joinDate: '2020-03-10',
    status: 'on-leave',
  },
  {
    id: '4',
    name: 'David Kim',
    email: 'david.kim@company.com',
    department: 'Engineering',
    position: 'DevOps Engineer',
    phone: '+1 234-567-8904',
    joinDate: '2022-08-01',
    status: 'active',
  },
  {
    id: '5',
    name: 'Jessica Williams',
    email: 'jessica.williams@company.com',
    department: 'HR',
    position: 'HR Manager',
    phone: '+1 234-567-8905',
    joinDate: '2019-11-15',
    status: 'active',
  },
];

const today = new Date().toISOString().split('T')[0];

export const mockAttendance: AttendanceRecord[] = [
  {
    id: '1',
    employeeId: '1',
    date: today,
    checkIn: '09:00:00',
    checkOut: null,
    status: 'present',
    workHours: 0,
  },
  {
    id: '2',
    employeeId: '2',
    date: today,
    checkIn: '09:15:00',
    checkOut: null,
    status: 'late',
    workHours: 0,
  },
  {
    id: '3',
    employeeId: '4',
    date: today,
    checkIn: '08:55:00',
    checkOut: null,
    status: 'present',
    workHours: 0,
  },
  {
    id: '4',
    employeeId: '5',
    date: today,
    checkIn: '09:05:00',
    checkOut: null,
    status: 'present',
    workHours: 0,
  },
];

export const mockLeaveRequests: LeaveRequest[] = [
  {
    id: '1',
    employeeId: '3',
    startDate: today,
    endDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    type: 'vacation',
    reason: 'Family vacation',
    status: 'approved',
    requestDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  },
];
