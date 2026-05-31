import { useEffect, useState, type FormEvent } from 'react';
import { FormActions, FormField, Modal, inputClass, selectClass } from '../components/Modal';
import { useApp } from '../context/AppContext';
import type { Invoice, InvoiceStatus } from '../types';

interface InvoiceFormModalProps {
  open: boolean;
  onClose: () => void;
  editItem?: Invoice | null;
}

export function InvoiceFormModal({ open, onClose, editItem }: InvoiceFormModalProps) {
  const { addInvoice, updateInvoice, clients } = useApp();
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [status, setStatus] = useState<InvoiceStatus>('unpaid');
  const [clientId, setClientId] = useState('');

  useEffect(() => {
    if (editItem) {
      setTitle(editItem.title);
      setAmount(String(editItem.amount));
      setStatus(editItem.status);
      setClientId(editItem.clientId ?? '');
    } else {
      setTitle('');
      setAmount('');
      setStatus('unpaid');
      setClientId('');
    }
  }, [editItem, open]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const data = { title, amount: parseFloat(amount), status, clientId: clientId || undefined };
    if (editItem) {
      updateInvoice(editItem.id, data);
    } else {
      addInvoice(data);
    }
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={editItem ? 'Edit Invoice' : 'Create Invoice'}>
      <form onSubmit={handleSubmit}>
        <FormField label="Title">
          <input className={inputClass} value={title} onChange={(e) => setTitle(e.target.value)} required placeholder="Invoice title" />
        </FormField>
        <FormField label="Amount ($)">
          <input className={inputClass} type="number" min="0" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} required placeholder="0.00" />
        </FormField>
        <FormField label="Status">
          <select className={selectClass} value={status} onChange={(e) => setStatus(e.target.value as InvoiceStatus)}>
            <option value="unpaid">Unpaid</option>
            <option value="paid">Paid</option>
          </select>
        </FormField>
        <FormField label="Client (optional)">
          <select className={selectClass} value={clientId} onChange={(e) => setClientId(e.target.value)}>
            <option value="">No client</option>
            {clients.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </FormField>
        <FormActions onCancel={onClose} submitLabel={editItem ? 'Save Changes' : 'Create Invoice'} />
      </form>
    </Modal>
  );
}
