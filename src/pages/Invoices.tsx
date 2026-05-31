import { Plus } from 'lucide-react';
import { useState } from 'react';
import { DataTable, type Column } from '../components/DataTable';
import { StatusBadge, invoiceStatusVariant } from '../components/StatusBadge';
import { useApp } from '../context/AppContext';
import type { Invoice } from '../types';
import { InvoiceFormModal } from './InvoiceFormModal';

export function Invoices() {
  const { invoices, deleteInvoice, clients } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState<Invoice | null>(null);

  const getClientName = (clientId?: string) =>
    clients.find((c) => c.id === clientId)?.name ?? '—';

  const totalPaid = invoices.filter((i) => i.status === 'paid').reduce((s, i) => s + i.amount, 0);
  const totalUnpaid = invoices.filter((i) => i.status === 'unpaid').reduce((s, i) => s + i.amount, 0);

  const columns: Column<Invoice>[] = [
    { key: 'title', header: 'Title', render: (i) => <span className="font-medium">{i.title}</span> },
    {
      key: 'amount',
      header: 'Amount',
      render: (i) => <span className="font-semibold text-accent">${i.amount.toLocaleString()}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (i) => <StatusBadge status={i.status} variant={invoiceStatusVariant(i.status)} />,
    },
    {
      key: 'client',
      header: 'Client',
      render: (i) => <span className="text-text-secondary">{getClientName(i.clientId)}</span>,
    },
  ];

  const handleEdit = (item: Invoice) => {
    setEditItem(item);
    setModalOpen(true);
  };

  const handleDelete = (item: Invoice) => {
    if (window.confirm(`Delete invoice "${item.title}"?`)) {
      deleteInvoice(item.id);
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
          <h1 className="text-2xl font-bold text-text">Invoices</h1>
          <p className="mt-1 text-text-secondary">View and manage invoice records</p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-bg transition-all hover:bg-accent/90 hover:shadow-[var(--shadow-glow)]"
        >
          <Plus size={18} />
          Create Invoice
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div
          className="rounded-xl border border-border bg-card p-5"
          style={{ boxShadow: 'var(--shadow-card)' }}
        >
          <p className="text-sm text-text-secondary">Total Paid</p>
          <p className="mt-1 text-2xl font-bold text-success">${totalPaid.toLocaleString()}</p>
        </div>
        <div
          className="rounded-xl border border-border bg-card p-5"
          style={{ boxShadow: 'var(--shadow-card)' }}
        >
          <p className="text-sm text-text-secondary">Total Unpaid</p>
          <p className="mt-1 text-2xl font-bold text-danger">${totalUnpaid.toLocaleString()}</p>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={invoices}
        onEdit={handleEdit}
        onDelete={handleDelete}
        emptyMessage="No invoices yet. Create your first invoice!"
      />

      <InvoiceFormModal open={modalOpen} onClose={handleClose} editItem={editItem} />
    </div>
  );
}
