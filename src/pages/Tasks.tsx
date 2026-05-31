import { Plus } from 'lucide-react';
import { useState } from 'react';
import { DataTable, type Column } from '../components/DataTable';
import { StatusBadge, taskStatusVariant } from '../components/StatusBadge';
import { useApp } from '../context/AppContext';
import type { Task } from '../types';
import { TaskFormModal } from './TaskFormModal';

export function Tasks() {
  const { tasks, deleteTask, projects } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState<Task | null>(null);
  const [filter, setFilter] = useState<'all' | 'TODO' | 'DONE'>('all');

  const getProjectName = (projectId?: string) =>
    projects.find((p) => p.id === projectId)?.name ?? '—';

  const filtered = filter === 'all' ? tasks : tasks.filter((t) => t.status === filter);

  const columns: Column<Task>[] = [
    { key: 'title', header: 'Title', render: (t) => <span className="font-medium">{t.title}</span> },
    {
      key: 'status',
      header: 'Status',
      render: (t) => <StatusBadge status={t.status} variant={taskStatusVariant(t.status)} />,
    },
    {
      key: 'dueDate',
      header: 'Due Date',
      render: (t) => (
        <span className="text-text-secondary">
          {new Date(t.dueDate + 'T00:00:00').toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          })}
        </span>
      ),
    },
    {
      key: 'project',
      header: 'Project',
      render: (t) => <span className="text-text-secondary">{getProjectName(t.projectId)}</span>,
    },
  ];

  const handleEdit = (item: Task) => {
    setEditItem(item);
    setModalOpen(true);
  };

  const handleDelete = (item: Task) => {
    if (window.confirm(`Delete task "${item.title}"?`)) {
      deleteTask(item.id);
    }
  };

  const handleClose = () => {
    setModalOpen(false);
    setEditItem(null);
  };

  const filters = [
    { value: 'all' as const, label: 'All' },
    { value: 'TODO' as const, label: 'To Do' },
    { value: 'DONE' as const, label: 'Done' },
  ];

  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">Tasks</h1>
          <p className="mt-1 text-text-secondary">Track and manage your tasks</p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-bg transition-all hover:bg-accent/90 hover:shadow-[var(--shadow-glow)]"
        >
          <Plus size={18} />
          Add Task
        </button>
      </div>

      <div className="flex gap-2">
        {filters.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => setFilter(value)}
            className={`rounded-lg px-3.5 py-1.5 text-sm font-medium transition-all ${
              filter === value
                ? 'bg-accent/15 text-accent'
                : 'text-text-secondary hover:bg-border/40 hover:text-text'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <DataTable
        columns={columns}
        data={filtered}
        onEdit={handleEdit}
        onDelete={handleDelete}
        emptyMessage="No tasks found."
      />

      <TaskFormModal open={modalOpen} onClose={handleClose} editItem={editItem} />
    </div>
  );
}
