import {
  Briefcase,
  CheckSquare,
  FileText,
  FolderPlus,
  Plus,
  Receipt,
  UserPlus,
} from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { MetricCard } from '../components/MetricCard';
import { OverviewChart } from '../components/OverviewChart';
import { StatusBadge, invoiceStatusVariant, projectStatusVariant, taskStatusVariant } from '../components/StatusBadge';
import { useApp } from '../context/AppContext';
import { ProjectFormModal } from './ProjectFormModal';
import { ClientFormModal } from './ClientFormModal';
import { TaskFormModal } from './TaskFormModal';
import { InvoiceFormModal } from './InvoiceFormModal';

export function Dashboard() {
  const { projects, tasks, invoices, activities, profile } = useApp();
  const navigate = useNavigate();
  const [modal, setModal] = useState<'project' | 'client' | 'task' | 'invoice' | null>(null);

  const activeProjects = projects.filter((p) => p.status === 'active').length;
  const pendingTasks = tasks.filter((t) => t.status === 'TODO').length;
  const unpaidInvoices = invoices.filter((i) => i.status === 'unpaid').length;
  const totalRevenue = invoices.filter((i) => i.status === 'paid').reduce((s, i) => s + i.amount, 0);

  const chartData = [
    { name: 'Projects', count: projects.length },
    { name: 'Tasks', count: tasks.length },
    { name: 'Invoices', count: invoices.length },
  ];

  const quickActions = [
    { label: 'Add Project', icon: FolderPlus, action: () => setModal('project'), color: 'hover:border-accent/40 hover:text-accent' },
    { label: 'Add Client', icon: UserPlus, action: () => setModal('client'), color: 'hover:border-accent/40 hover:text-accent' },
    { label: 'Add Task', icon: Plus, action: () => setModal('task'), color: 'hover:border-accent/40 hover:text-accent' },
    { label: 'Create Invoice', icon: Receipt, action: () => setModal('invoice'), color: 'hover:border-accent/40 hover:text-accent' },
  ];

  const activityIcon = (type: string) => {
    switch (type) {
      case 'project': return <Briefcase size={14} className="text-accent" />;
      case 'task': return <CheckSquare size={14} className="text-warning" />;
      case 'invoice': return <FileText size={14} className="text-success" />;
      default: return <UserPlus size={14} className="text-text-secondary" />;
    }
  };

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });

  return (
    <div className="animate-fade-in space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-text">
          Welcome back, {profile.displayName.split(' ')[0]}
        </h1>
        <p className="mt-1 text-text-secondary">Overview of your freelance work</p>
      </div>

      {/* Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard title="Total Projects" value={projects.length} icon={Briefcase} trend={`${activeProjects} active`} accent />
        <MetricCard title="Total Tasks" value={tasks.length} icon={CheckSquare} trend={`${pendingTasks} pending`} />
        <MetricCard title="Total Invoices" value={invoices.length} icon={FileText} trend={`${unpaidInvoices} unpaid`} />
        <MetricCard title="Revenue (Paid)" value={`$${totalRevenue.toLocaleString()}`} icon={Receipt} accent />
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-text-secondary">Quick Actions</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {quickActions.map(({ label, icon: Icon, action, color }) => (
            <button
              key={label}
              onClick={action}
              className={`flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3.5 text-sm font-medium text-text transition-all duration-200 ${color}`}
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              <Icon size={18} />
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Chart */}
        <div
          className="rounded-xl border border-border bg-card p-5 lg:col-span-2"
          style={{ boxShadow: 'var(--shadow-card)' }}
        >
          <h2 className="mb-4 text-base font-semibold text-text">Overview</h2>
          <OverviewChart data={chartData} />
        </div>

        {/* Recent Activity */}
        <div
          className="rounded-xl border border-border bg-card p-5 lg:col-span-3"
          style={{ boxShadow: 'var(--shadow-card)' }}
        >
          <h2 className="mb-4 text-base font-semibold text-text">Recent Activity</h2>
          <div className="space-y-3">
            {activities.slice(0, 8).map((activity) => (
              <div
                key={activity.id}
                className="flex items-start gap-3 rounded-lg border border-border/50 bg-bg/40 px-4 py-3 transition-colors hover:border-accent/20"
              >
                <div className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-border/40">
                  {activityIcon(activity.type)}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-text">{activity.message}</p>
                  <p className="mt-0.5 text-xs text-text-secondary">{formatDate(activity.timestamp)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent items tables */}
      <div className="grid gap-6 lg:grid-cols-3">
        <RecentSection title="Latest Projects" onViewAll={() => navigate('/dashboard/projects')}>
          {projects.slice(0, 4).map((p) => (
            <div key={p.id} className="flex items-center justify-between py-2">
              <span className="truncate text-sm text-text">{p.name}</span>
              <StatusBadge status={p.status} variant={projectStatusVariant(p.status)} />
            </div>
          ))}
        </RecentSection>

        <RecentSection title="Latest Tasks" onViewAll={() => navigate('/dashboard/tasks')}>
          {tasks.slice(0, 4).map((t) => (
            <div key={t.id} className="flex items-center justify-between py-2">
              <span className="truncate text-sm text-text">{t.title}</span>
              <StatusBadge status={t.status} variant={taskStatusVariant(t.status)} />
            </div>
          ))}
        </RecentSection>

        <RecentSection title="Latest Invoices" onViewAll={() => navigate('/dashboard/invoices')}>
          {invoices.slice(0, 4).map((i) => (
            <div key={i.id} className="flex items-center justify-between py-2">
              <span className="truncate text-sm text-text">${i.amount.toLocaleString()}</span>
              <StatusBadge status={i.status} variant={invoiceStatusVariant(i.status)} />
            </div>
          ))}
        </RecentSection>
      </div>

      <ProjectFormModal open={modal === 'project'} onClose={() => setModal(null)} />
      <ClientFormModal open={modal === 'client'} onClose={() => setModal(null)} />
      <TaskFormModal open={modal === 'task'} onClose={() => setModal(null)} />
      <InvoiceFormModal open={modal === 'invoice'} onClose={() => setModal(null)} />
    </div>
  );
}

function RecentSection({
  title,
  onViewAll,
  children,
}: {
  title: string;
  onViewAll: () => void;
  children: ReactNode;
}) {
  return (
    <div
      className="rounded-xl border border-border bg-card p-5"
      style={{ boxShadow: 'var(--shadow-card)' }}
    >
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-text">{title}</h3>
        <button onClick={onViewAll} className="text-xs font-medium text-accent hover:underline">
          View all
        </button>
      </div>
      <div className="divide-y divide-border">{children}</div>
    </div>
  );
}
