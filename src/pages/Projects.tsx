import { Plus } from 'lucide-react';
import { useState } from 'react';
import { DataTable, type Column } from '../components/DataTable';
import { StatusBadge, projectStatusVariant } from '../components/StatusBadge';
import { useApp } from '../context/AppContext';
import type { Project } from '../types';
import { ProjectFormModal } from './ProjectFormModal';

export function Projects() {
  const { projects, deleteProject, clients } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState<Project | null>(null);

  const getClientName = (clientId?: string) =>
    clients.find((c) => c.id === clientId)?.name ?? '—';

  const columns: Column<Project>[] = [
    { key: 'name', header: 'Project Name', render: (p) => <span className="font-medium">{p.name}</span> },
    {
      key: 'status',
      header: 'Status',
      render: (p) => <StatusBadge status={p.status} variant={projectStatusVariant(p.status)} />,
    },
    {
      key: 'deadline',
      header: 'Deadline',
      render: (p) => (
        <span className="text-text-secondary">
          {new Date(p.deadline + 'T00:00:00').toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          })}
        </span>
      ),
    },
    {
      key: 'client',
      header: 'Client',
      render: (p) => <span className="text-text-secondary">{getClientName(p.clientId)}</span>,
    },
  ];

  const handleEdit = (item: Project) => {
    setEditItem(item);
    setModalOpen(true);
  };

  const handleDelete = (item: Project) => {
    if (window.confirm(`Delete project "${item.name}"?`)) {
      deleteProject(item.id);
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
          <h1 className="text-2xl font-bold text-text">Projects</h1>
          <p className="mt-1 text-text-secondary">Manage your freelance projects</p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-bg transition-all hover:bg-accent/90 hover:shadow-[var(--shadow-glow)]"
        >
          <Plus size={18} />
          Add Project
        </button>
      </div>

      <DataTable
        columns={columns}
        data={projects}
        onEdit={handleEdit}
        onDelete={handleDelete}
        emptyMessage="No projects yet. Create your first project!"
      />

      <ProjectFormModal open={modalOpen} onClose={handleClose} editItem={editItem} />
    </div>
  );
}
