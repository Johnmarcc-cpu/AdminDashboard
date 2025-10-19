// Add any shared types here
export interface Student {
  id: string;
  name: string;
  email: string;
  class: string;
  status: 'active' | 'inactive';
}

export interface Instructor {
  id: string;
  name: string;
  email: string;
  department: string;
  courses: string[];
  status: 'active' | 'inactive';
}

export interface AttendanceRecord {
  id: string;
  date: string;
  className: string;
  present: number;
  absent: number;
  late: number;
  total: number;
}