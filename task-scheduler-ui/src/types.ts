export interface TaskInput {
  title: string;
  estimatedHours: number;
  dueDate: string;
  dependencies: string[];
}

export interface TaskScheduleInfo {
  title: string;
  estimatedHours: number;
  dueDate: string | null;
  order: number;
  suggestedStartDate: string | null;
}

export interface ScheduleResponse {
  recommendedOrder: string[];
  schedule: TaskScheduleInfo[];
  error?: string;
}
