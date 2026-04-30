import { DashboardStats } from '@/components/DashboardStats';
import { Leaderboard } from '@/components/Leaderboard';

export default function DashboardPage() {
  return (
    <section className="space-y-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600">Dashboard overview</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-900">Welcome back, educator.</h1>
          </div>
          <div className="rounded-3xl bg-slate-100 px-4 py-3 text-sm font-medium text-slate-700">Role: Admin / Teacher</div>
        </div>
      </div>

      <DashboardStats />

      <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">Recent activity</h2>
              <p className="mt-1 text-sm text-slate-500">Updates from students, batches, and new material.</p>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <div className="rounded-3xl bg-slate-50 px-5 py-4">
              <p className="text-sm font-semibold text-slate-900">New batch created</p>
              <p className="mt-1 text-sm text-slate-500">Batch 10A has been added for the JEE Foundation stream.</p>
            </div>
            <div className="rounded-3xl bg-slate-50 px-5 py-4">
              <p className="text-sm font-semibold text-slate-900">Attendance summary ready</p>
              <p className="mt-1 text-sm text-slate-500">January attendance report is available for 18 batches.</p>
            </div>
            <div className="rounded-3xl bg-slate-50 px-5 py-4">
              <p className="text-sm font-semibold text-slate-900">Performance insight</p>
              <p className="mt-1 text-sm text-slate-500">Six students need targeted support in Mathematics.</p>
            </div>
          </div>
        </div>

        <Leaderboard />
      </div>
    </section>
  );
}
