import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  updateDoc,
  type Unsubscribe,
} from 'firebase/firestore';
import { generateId } from '../data/mockData';
import { db } from '../lib/firebase';
import type {
  Activity,
  ActivityType,
  Client,
  Invoice,
  Profile,
  Project,
  Task,
} from '../types';

function stripUndefined<T extends object>(obj: T): T {
  return Object.fromEntries(
    Object.entries(obj).filter(([, value]) => value !== undefined),
  ) as T;
}

function profileRef(userId: string) {
  return doc(db, 'users', userId, 'profile', 'settings');
}

function collectionRef(userId: string, name: string) {
  return collection(db, 'users', userId, name);
}

export async function initializeUserWorkspace(
  userId: string,
  name: string,
  email: string,
): Promise<void> {
  const ref = profileRef(userId);
  const snap = await getDoc(ref);
  if (snap.exists()) return;

  await setDoc(ref, {
    displayName: name.trim(),
    email: email.trim().toLowerCase(),
  });
}

export async function fetchUserData(userId: string): Promise<{
  profile: Profile;
  projects: Project[];
  clients: Client[];
  tasks: Task[];
  invoices: Invoice[];
  activities: Activity[];
}> {
  const [profileSnap, projectsSnap, clientsSnap, tasksSnap, invoicesSnap, activitiesSnap] =
    await Promise.all([
      getDoc(profileRef(userId)),
      getDocs(query(collectionRef(userId, 'projects'), orderBy('createdAt', 'desc'))),
      getDocs(query(collectionRef(userId, 'clients'), orderBy('createdAt', 'desc'))),
      getDocs(query(collectionRef(userId, 'tasks'), orderBy('createdAt', 'desc'))),
      getDocs(query(collectionRef(userId, 'invoices'), orderBy('createdAt', 'desc'))),
      getDocs(
        query(collectionRef(userId, 'activities'), orderBy('timestamp', 'desc'), limit(20)),
      ),
    ]);

  return {
    profile: profileSnap.exists()
      ? (profileSnap.data() as Profile)
      : { displayName: '', email: '' },
    projects: projectsSnap.docs.map((d) => d.data() as Project),
    clients: clientsSnap.docs.map((d) => d.data() as Client),
    tasks: tasksSnap.docs.map((d) => d.data() as Task),
    invoices: invoicesSnap.docs.map((d) => d.data() as Invoice),
    activities: activitiesSnap.docs.map((d) => d.data() as Activity),
  };
}

export function subscribeToUserData(
  userId: string,
  handlers: {
    onProfile: (profile: Profile) => void;
    onProjects: (projects: Project[]) => void;
    onClients: (clients: Client[]) => void;
    onTasks: (tasks: Task[]) => void;
    onInvoices: (invoices: Invoice[]) => void;
    onActivities: (activities: Activity[]) => void;
  },
): Unsubscribe[] {
  return [
    onSnapshot(profileRef(userId), (snap) => {
      handlers.onProfile(
        snap.exists() ? (snap.data() as Profile) : { displayName: '', email: '' },
      );
    }),
    onSnapshot(
      query(collectionRef(userId, 'projects'), orderBy('createdAt', 'desc')),
      (snap) => handlers.onProjects(snap.docs.map((d) => d.data() as Project)),
    ),
    onSnapshot(
      query(collectionRef(userId, 'clients'), orderBy('createdAt', 'desc')),
      (snap) => handlers.onClients(snap.docs.map((d) => d.data() as Client)),
    ),
    onSnapshot(
      query(collectionRef(userId, 'tasks'), orderBy('createdAt', 'desc')),
      (snap) => handlers.onTasks(snap.docs.map((d) => d.data() as Task)),
    ),
    onSnapshot(
      query(collectionRef(userId, 'invoices'), orderBy('createdAt', 'desc')),
      (snap) => handlers.onInvoices(snap.docs.map((d) => d.data() as Invoice)),
    ),
    onSnapshot(
      query(collectionRef(userId, 'activities'), orderBy('timestamp', 'desc'), limit(20)),
      (snap) => handlers.onActivities(snap.docs.map((d) => d.data() as Activity)),
    ),
  ];
}

export async function updateProfile(userId: string, data: Partial<Profile>): Promise<void> {
  await updateDoc(profileRef(userId), stripUndefined(data));
}

export async function createProject(
  userId: string,
  data: Omit<Project, 'id' | 'createdAt'>,
): Promise<Project> {
  const project: Project = {
    ...data,
    id: generateId('p'),
    createdAt: new Date().toISOString(),
  };
  await setDoc(doc(db, 'users', userId, 'projects', project.id), stripUndefined(project));
  return project;
}

export async function updateProjectDoc(
  userId: string,
  id: string,
  data: Partial<Project>,
): Promise<void> {
  await updateDoc(doc(db, 'users', userId, 'projects', id), stripUndefined(data));
}

export async function deleteProjectDoc(userId: string, id: string): Promise<void> {
  await deleteDoc(doc(db, 'users', userId, 'projects', id));
}

export async function createClient(
  userId: string,
  data: Omit<Client, 'id' | 'createdAt'>,
): Promise<Client> {
  const client: Client = {
    ...data,
    id: generateId('c'),
    createdAt: new Date().toISOString(),
  };
  await setDoc(doc(db, 'users', userId, 'clients', client.id), client);
  return client;
}

export async function updateClientDoc(
  userId: string,
  id: string,
  data: Partial<Client>,
): Promise<void> {
  await updateDoc(doc(db, 'users', userId, 'clients', id), stripUndefined(data));
}

export async function deleteClientDoc(userId: string, id: string): Promise<void> {
  await deleteDoc(doc(db, 'users', userId, 'clients', id));
}

export async function createTask(
  userId: string,
  data: Omit<Task, 'id' | 'createdAt'>,
): Promise<Task> {
  const task: Task = {
    ...data,
    id: generateId('t'),
    createdAt: new Date().toISOString(),
  };
  await setDoc(doc(db, 'users', userId, 'tasks', task.id), stripUndefined(task));
  return task;
}

export async function updateTaskDoc(
  userId: string,
  id: string,
  data: Partial<Task>,
): Promise<void> {
  await updateDoc(doc(db, 'users', userId, 'tasks', id), stripUndefined(data));
}

export async function deleteTaskDoc(userId: string, id: string): Promise<void> {
  await deleteDoc(doc(db, 'users', userId, 'tasks', id));
}

export async function createInvoice(
  userId: string,
  data: Omit<Invoice, 'id' | 'createdAt'>,
): Promise<Invoice> {
  const invoice: Invoice = {
    ...data,
    id: generateId('i'),
    createdAt: new Date().toISOString(),
  };
  await setDoc(doc(db, 'users', userId, 'invoices', invoice.id), stripUndefined(invoice));
  return invoice;
}

export async function updateInvoiceDoc(
  userId: string,
  id: string,
  data: Partial<Invoice>,
): Promise<void> {
  await updateDoc(doc(db, 'users', userId, 'invoices', id), stripUndefined(data));
}

export async function deleteInvoiceDoc(userId: string, id: string): Promise<void> {
  await deleteDoc(doc(db, 'users', userId, 'invoices', id));
}

export async function createActivity(
  userId: string,
  type: ActivityType,
  message: string,
): Promise<void> {
  const activity: Activity = {
    id: generateId('a'),
    type,
    message,
    timestamp: new Date().toISOString(),
  };
  await setDoc(doc(db, 'users', userId, 'activities', activity.id), activity);
}
