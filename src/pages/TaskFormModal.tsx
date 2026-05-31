import { useEffect, useState, type FormEvent } from 'react';
import { FormActions, FormField, Modal, inputClass, selectClass } from '../components/Modal';
import { useApp } from '../context/AppContext';
import type { Task, TaskStatus } from '../types';

interface TaskFormModalProps {
  open: boolean;
  onClose: () => void;
  editItem?: Task | null;
}

export function TaskFormModal({ open, onClose, editItem }: TaskFormModalProps) {
  const { addTask, updateTask, projects } = useApp();
  const [title, setTitle] = useState('');
  const [status, setStatus] = useState<TaskStatus>('TODO');
  const [dueDate, setDueDate] = useState('');
  const [projectId, setProjectId] = useState('');

  useEffect(() => {
    if (editItem) {
      setTitle(editItem.title);
      setStatus(editItem.status);
      setDueDate(editItem.dueDate);
      setProjectId(editItem.projectId ?? '');
    } else {
      setTitle('');
      setStatus('TODO');
      setDueDate('');
      setProjectId('');
    }
  }, [editItem, open]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const data = { title, status, dueDate, projectId: projectId || undefined };
    if (editItem) {
      updateTask(editItem.id, data);
    } else {
      addTask(data);
    }
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={editItem ? 'Edit Task' : 'Add Task'}>
      <form onSubmit={handleSubmit}>
        <FormField label="Title">
          <input className={inputClass} value={title} onChange={(e) => setTitle(e.target.value)} required placeholder="Task title" />
        </FormField>
        <FormField label="Status">
          <select className={selectClass} value={status} onChange={(e) => setStatus(e.target.value as TaskStatus)}>
            <option value="TODO">To Do</option>
            <option value="DONE">Done</option>
          </select>
        </FormField>
        <FormField label="Due Date">
          <input className={inputClass} type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} required />
        </FormField>
        <FormField label="Project (optional)">
          <select className={selectClass} value={projectId} onChange={(e) => setProjectId(e.target.value)}>
            <option value="">No project</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </FormField>
        <FormActions onCancel={onClose} submitLabel={editItem ? 'Save Changes' : 'Add Task'} />
      </form>
    </Modal>
  );
}
