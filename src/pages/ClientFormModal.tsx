import { useEffect, useState, type FormEvent } from 'react';
import { FormActions, FormField, Modal, inputClass } from '../components/Modal';
import { useApp } from '../context/AppContext';
import type { Client } from '../types';

interface ClientFormModalProps {
  open: boolean;
  onClose: () => void;
  editItem?: Client | null;
}

export function ClientFormModal({ open, onClose, editItem }: ClientFormModalProps) {
  const { addClient, updateClient } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    if (editItem) {
      setName(editItem.name);
      setEmail(editItem.email);
    } else {
      setName('');
      setEmail('');
    }
  }, [editItem, open]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (editItem) {
      updateClient(editItem.id, { name, email });
    } else {
      addClient({ name, email });
    }
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={editItem ? 'Edit Client' : 'Add Client'}>
      <form onSubmit={handleSubmit}>
        <FormField label="Name">
          <input className={inputClass} value={name} onChange={(e) => setName(e.target.value)} required placeholder="Client name" />
        </FormField>
        <FormField label="Email">
          <input className={inputClass} type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="client@email.com" />
        </FormField>
        <FormActions onCancel={onClose} submitLabel={editItem ? 'Save Changes' : 'Add Client'} />
      </form>
    </Modal>
  );
}
