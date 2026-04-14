export type CourseStatus = 'Đang mở' | 'Đã kết thúc' | 'Tạm dừng';

export interface Course {
  id: string;
  name: string;
  instructorId: string;
  studentCount: number;
  description: string;
  status: CourseStatus;
}

export interface Instructor {
  id: string;
  name: string;
}