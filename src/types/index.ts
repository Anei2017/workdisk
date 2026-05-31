export type ProjectStatus = 'active' | 'completed';

export interface Project {
  id: string;
  name: string;
  status: ProjectStatus;
  deadline: string;
  clientId?: string;
  createdAt: string;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export type TaskStatus = 'TODO' | 'DONE';

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  dueDate: string;
  projectId?: string;
  createdAt: string;
}

export type InvoiceStatus = 'paid' | 'unpaid';

export interface Invoice {
  id: string;
  title: string;
  amount: number;
  status: InvoiceStatus;
  clientId?: string;
  createdAt: string;
}

export interface Profile {
  displayName: string;
  email: string;
}

export type ActivityType = 'project' | 'task' | 'invoice' | 'client';

export interface Activity {
  id: string;
  type: ActivityType;
  message: string;
  timestamp: string;
}
