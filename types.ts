
export enum Priority {
  High = 'High',
  Medium = 'Medium',
  Low = 'Low',
  Work = 'Work',
  Personal = 'Personal',
}

export interface Task {
  id: string;
  name: string;
  date: string; // YYYY-MM-DD format
  time: string; // HH:MM format
  endTime: string; // HH:MM format
  priority: Priority;
  isDone: boolean;
  notes?: string;
}

export interface User {
  name: string;
  email: string;
}
