'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/students', label: 'Students' },
  { href: '/batches', label: 'Batches' },
  { href: '/attendance', label: 'Attendance' },
  { href: '/tests', label: 'Tests' },
  { href: '/materials', label: 'Materials' },
  { href: '/performance', label: 'Performance' },
  { href: '/houses', label: 'Houses' },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex lg:w-72 lg:flex-col lg:border-r lg:border-slate-200 lg:bg-white lg:px-6 lg:py-8">
      <div className="mb-10">
        <div className="text-sky-600 text-sm font-semibold uppercase tracking-[0.25em]">
          PrepX IQ
        </div>
        <p className="mt-3 text-slate-600 text-sm">Coaching management dashboard for students and staff.</p>
      </div>

      <nav className="space-y-2">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`block rounded-2xl px-4 py-3 text-sm font-medium transition ${
                active ? 'bg-sky-100 text-sky-700' : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
