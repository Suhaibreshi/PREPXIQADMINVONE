'use client';

type StatCard = {
  label: string;
  value: string;
  icon: string;
  accent: string;
};

const stats: StatCard[] = [
  {
    label: 'Students',
    value: '1,248',
    icon: '👩‍🎓',
    accent: 'bg-sky-500',
  },
  {
    label: 'Batches',
    value: '18',
    icon: '📚',
    accent: 'bg-emerald-500',
  },
  {
    label: 'Attendance',
    value: '92%',
    icon: '📅',
    accent: 'bg-violet-500',
  },
  {
    label: 'Tests',
    value: '26',
    icon: '✏️',
    accent: 'bg-orange-500',
  },
];

export function DashboardStats() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
          <div className="flex items-center justify-between">
            <div className="text-sm font-medium text-slate-500">{stat.label}</div>
            <div className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl text-white ${stat.accent}`}>
              <span className="text-xl">{stat.icon}</span>
            </div>
          </div>
          <div className="mt-6 text-3xl font-semibold text-slate-900">{stat.value}</div>
        </div>
      ))}
    </div>
  );
}
