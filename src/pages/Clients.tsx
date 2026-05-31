import { Plus } from 'lucide-react';
import { useState } from 'react';
import { DataTable, type Column } from '../components/DataTable';
import { useApp } from '../context/AppContext';
import type { Client } from '../types';
import { ClientFormModal } from './ClientFormModal';

export function Clients() {
  const { clients, deleteClient } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState<Client | null>(null);

  const columns: Column<Client>[] = [
    { key: 'name', header: 'Name', render: (c) => <span className="font-medium">{c.name}</span> },
    { key: 'email', header: 'Email', render: (c) => <span className="text-text-secondary">{c.email}</span> },
  ];

  const handleEdit = (item: Client) => {
    setEditItem(item);
    setModalOpen(true);
  };

  const handleDelete = (item: Client) => {
    if (window.confirm(`Delete client "${item.name}"?`)) {
      deleteClient(item.id);
    }
  };

  const handleClose = () => {
    setModalOpen(false);
    setEditItem(null);
  };

  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">Clients</h1>
          <p className="mt-1 text-text-secondary">Manage your client contacts</p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-bg transition-all hover:bg-accent/90 hover:shadow-[var(--shadow-glow)]"
        >
          <Plus size={18} />
          Add Client
        </button>
      </div>

      <DataTable
        columns={columns}
        data={clients}
        onEdit={handleEdit}
        onDelete={handleDelete}
        emptyMessage="No clients yet. Add your first client!"
      />

      <ClientFormModal open={modalOpen} onClose={handleClose} editItem={editItem} />
    </div>
  );
}
