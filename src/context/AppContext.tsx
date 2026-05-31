import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import {
  createActivity,
  createClient,
  createInvoice,
  createProject,
  createTask,
  deleteClientDoc,
  deleteInvoiceDoc,
  deleteProjectDoc,
  deleteTaskDoc,
  fetchUserData,
  initializeUserWorkspace,
  subscribeToUserData,
  updateClientDoc,
  updateInvoiceDoc,
  updateProfile as updateProfileDoc,
  updateProjectDoc,
  updateTaskDoc,
} from '../services/firestoreService';
import { useAuth } from './AuthContext';
import type {
  Activity,
  ActivityType,
  Client,
  Invoice,
  Profile,
  Project,
  Task,
} from '../types';

interface AppContextValue {
  profile: Profile;
  updateProfile: (data: Partial<Profile>) => void;
  projects: Project[];
  addProject: (data: Omit<Project, 'id' | 'createdAt'>) => void;
  updateProject: (id: string, data: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  clients: Client[];
  addClient: (data: Omit<Client, 'id' | 'createdAt'>) => void;
  updateClient: (id: string, data: Partial<Client>) => void;
  deleteClient: (id: string) => void;
  tasks: Task[];
  addTask: (data: Omit<Task, 'id' | 'createdAt'>) => void;
  updateTask: (id: string, data: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  invoices: Invoice[];
  addInvoice: (data: Omit<Invoice, 'id' | 'createdAt'>) => void;
  updateInvoice: (id: string, data: Partial<Invoice>) => void;
  deleteInvoice: (id: string) => void;
  activities: Activity[];
  addActivity: (type: ActivityType, message: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const userIdRef = useRef<string | null>(null);

  const [profile, setProfile] = useState<Profile>({ displayName: '', email: '' });
  const [projects, setProjects] = useState<Project[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);

  useEffect(() => {
    if (!user) {
      userIdRef.current = null;
      setProfile({ displayName: '', email: '' });
      setProjects([]);
      setClients([]);
      setTasks([]);
      setInvoices([]);
      setActivities([]);
      return;
    }

    userIdRef.current = user.id;
    let cancelled = false;

    const load = async () => {
      try {
        await initializeUserWorkspace(user.id, user.name, user.email);
        const data = await fetchUserData(user.id);
        if (cancelled) return;
        setProfile(data.profile);
        setProjects(data.projects);
        setClients(data.clients);
        setTasks(data.tasks);
        setInvoices(data.invoices);
        setActivities(data.activities);
      } catch {
        // Firestore listeners will sync when available
      }
    };

    load();

    const unsubscribers = subscribeToUserData(user.id, {
      onProfile: setProfile,
      onProjects: setProjects,
      onClients: setClients,
      onTasks: setTasks,
      onInvoices: setInvoices,
      onActivities: setActivities,
    });

    return () => {
      cancelled = true;
      unsubscribers.forEach((unsub) => unsub());
    };
  }, [user]);

  const uid = () => userIdRef.current;

  const addActivity = (type: ActivityType, message: string) => {
    const userId = uid();
    if (!userId) return;
    createActivity(userId, type, message);
  };

  const updateProfile = (data: Partial<Profile>) => {
    const userId = uid();
    if (!userId) return;
    updateProfileDoc(userId, data);
    addActivity('client', 'Profile updated');
  };

  const addProject = (data: Omit<Project, 'id' | 'createdAt'>) => {
    const userId = uid();
    if (!userId) return;
    createProject(userId, data);
    addActivity('project', `Project "${data.name}" created`);
  };

  const updateProject = (id: string, data: Partial<Project>) => {
    const userId = uid();
    if (!userId) return;
    updateProjectDoc(userId, id, data);
    if (data.name) addActivity('project', `Project "${data.name}" updated`);
  };

  const deleteProject = (id: string) => {
    const userId = uid();
    if (!userId) return;
    const project = projects.find((p) => p.id === id);
    deleteProjectDoc(userId, id);
    if (project) addActivity('project', `Project "${project.name}" deleted`);
  };

  const addClient = (data: Omit<Client, 'id' | 'createdAt'>) => {
    const userId = uid();
    if (!userId) return;
    createClient(userId, data);
    addActivity('client', `Client "${data.name}" added`);
  };

  const updateClient = (id: string, data: Partial<Client>) => {
    const userId = uid();
    if (!userId) return;
    updateClientDoc(userId, id, data);
    if (data.name) addActivity('client', `Client "${data.name}" updated`);
  };

  const deleteClient = (id: string) => {
    const userId = uid();
    if (!userId) return;
    const client = clients.find((c) => c.id === id);
    deleteClientDoc(userId, id);
    if (client) addActivity('client', `Client "${client.name}" deleted`);
  };

  const addTask = (data: Omit<Task, 'id' | 'createdAt'>) => {
    const userId = uid();
    if (!userId) return;
    createTask(userId, data);
    addActivity('task', `Task "${data.title}" added`);
  };

  const updateTask = (id: string, data: Partial<Task>) => {
    const userId = uid();
    if (!userId) return;
    updateTaskDoc(userId, id, data);
    if (data.title) addActivity('task', `Task "${data.title}" updated`);
  };

  const deleteTask = (id: string) => {
    const userId = uid();
    if (!userId) return;
    const task = tasks.find((t) => t.id === id);
    deleteTaskDoc(userId, id);
    if (task) addActivity('task', `Task "${task.title}" deleted`);
  };

  const addInvoice = (data: Omit<Invoice, 'id' | 'createdAt'>) => {
    const userId = uid();
    if (!userId) return;
    createInvoice(userId, data);
    addActivity('invoice', `Invoice "${data.title}" created`);
  };

  const updateInvoice = (id: string, data: Partial<Invoice>) => {
    const userId = uid();
    if (!userId) return;
    updateInvoiceDoc(userId, id, data);
    if (data.title) addActivity('invoice', `Invoice "${data.title}" updated`);
  };

  const deleteInvoice = (id: string) => {
    const userId = uid();
    if (!userId) return;
    const invoice = invoices.find((i) => i.id === id);
    deleteInvoiceDoc(userId, id);
    if (invoice) addActivity('invoice', `Invoice "${invoice.title}" deleted`);
  };

  return (
    <AppContext.Provider
      value={{
        profile,
        updateProfile,
        projects,
        addProject,
        updateProject,
        deleteProject,
        clients,
        addClient,
        updateClient,
        deleteClient,
        tasks,
        addTask,
        updateTask,
        deleteTask,
        invoices,
        addInvoice,
        updateInvoice,
        deleteInvoice,
        activities,
        addActivity,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
