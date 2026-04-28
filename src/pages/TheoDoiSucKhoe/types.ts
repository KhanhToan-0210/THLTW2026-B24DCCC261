export type ExerciseType = 'Cardio' | 'Strength' | 'Yoga' | 'HIIT' | 'Other';
export type Status = 'Hoàn thành' | 'Bỏ lỡ';
export type GoalType = 'Giảm cân' | 'Tăng cơ' | 'Cải thiện sức bền' | 'Khác';
export type GoalStatus = 'Đang thực hiện' | 'Đã đạt' | 'Đã hủy';
export type Difficulty = 'Dễ' | 'Trung bình' | 'Khó';
export type MuscleGroup = 'Chest' | 'Back' | 'Legs' | 'Shoulders' | 'Arms' | 'Core' | 'Full Body';

export interface WorkoutLog {
  id: string;
  date: string;
  type: ExerciseType;
  duration: number; // phút
  calories: number;
  notes: string;
  status: Status;
}

export interface HealthMetric {
  id: string;
  date: string;
  weight: number; // kg
  height: number; // cm
  restingHeartRate: number; // bpm
  sleepHours: number;
}

export interface Goal {
  id: string;
  name: string;
  type: GoalType;
  targetValue: number;
  currentValue: number;
  deadline: string;
  status: GoalStatus;
}

export interface Exercise {
  id: string;
  name: string;
  muscleGroup: MuscleGroup;
  difficulty: Difficulty;
  description: string;
  caloriesPerHour: number;
}