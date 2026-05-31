export interface User {
  id: string;
  name: string;
  email: string;
}

export interface UserWorkspace {
  profile: { displayName: string; email: string };
  projects: import('./index').Project[];
  clients: import('./index').Client[];
  tasks: import('./index').Task[];
  invoices: import('./index').Invoice[];
  activities: import('./index').Activity[];
}
