export type TaskStatus = 'Cần làm' | 'Đang làm' | 'Hoàn thành';
export type TaskPriority = 'Cao' | 'Trung bình' | 'Thấp';

export interface Task {
  id: string;
  title: string;
  description: string;
  deadline: string; // Định dạng YYYY-MM-DD
  priority: TaskPriority;
  tags: string[];
  status: TaskStatus;
}