import { useEffect, useState, type FormEvent } from 'react';
import { FormActions, FormField, Modal, inputClass, selectClass } from '../components/Modal';
import { useApp } from '../context/AppContext';
import type { Project, ProjectStatus } from '../types';

interface ProjectFormModalProps {
  open: boolean;
  onClose: () => void;
  editItem?: Project | null;
}

export function ProjectFormModal({ open, onClose, editItem }: ProjectFormModalProps) {
  const { addProject, updateProject, clients } = useApp();
  const [name, setName] = useState('');
  const [status, setStatus] = useState<ProjectStatus>('active');
  const [deadline, setDeadline] = useState('');
  const [clientId, setClientId] = useState('');

  useEffect(() => {
    if (editItem) {
      setName(editItem.name);
      setStatus(editItem.status);
      setDeadline(editItem.deadline);
      setClientId(editItem.clientId ?? '');
    } else {
      setName('');
      setStatus('active');
      setDeadline('');
      setClientId('');
    }
  }, [editItem, open]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const data = { name, status, deadline, clientId: clientId || undefined };
    if (editItem) {
      updateProject(editItem.id, data);
    } else {
      addProject(data);
    }
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={editItem ? 'Edit Project' : 'Add Project'}>
      <form onSubmit={handleSubmit}>
        <FormField label="Project Name">
          <input className={inputClass} value={name} onChange={(e) => setName(e.target.value)} required placeholder="Enter project name" />
        </FormField>
        <FormField label="Status">
          <select className={selectClass} value={status} onChange={(e) => setStatus(e.target.value as ProjectStatus)}>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
          </select>
        </FormField>
        <FormField label="Deadline">
          <input className={inputClass} type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} required />
        </FormField>
        <FormField label="Client (optional)">
          <select className={selectClass} value={clientId} onChange={(e) => setClientId(e.target.value)}>
            <option value="">No client</option>
            {clients.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </FormField>
        <FormActions onCancel={onClose} submitLabel={editItem ? 'Save Changes' : 'Add Project'} />
      </form>
    </Modal>
  );
}
