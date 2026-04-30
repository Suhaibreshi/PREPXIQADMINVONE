import { Sidebar } from '@/components/Sidebar';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto flex min-h-screen max-w-[1600px] overflow-hidden">
        <Sidebar />
        <main className="flex-1 bg-slate-50 p-6 lg:p-10">{children}</main>
      </div>
    </div>
  );
}
