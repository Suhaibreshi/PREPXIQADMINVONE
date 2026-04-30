'use client';

import { useEffect, useState } from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

type PerfPoint = {
  name: string;
  score: number;
};

const sampleData: PerfPoint[] = [
  { name: 'Student A', score: 94 },
  { name: 'Student B', score: 88 },
  { name: 'Student C', score: 81 },
  { name: 'Student D', score: 76 },
  { name: 'Student E', score: 70 },
];

export default function PerformancePage() {
  const [data, setData] = useState<PerfPoint[]>(sampleData);

  useEffect(() => {
    async function fetchPerformance() {
      const response = await fetch('/api/tests');
      const tests = await response.json();
      if (Array.isArray(tests)) {
        setData(sampleData);
      }
    }
    fetchPerformance();
  }, []);

  return (
    <section className="space-y-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
        <h1 className="text-3xl font-semibold text-slate-900">Performance analytics</h1>
        <p className="mt-2 text-sm text-slate-500">Monitor student achievement, batch ranking, and weak topic signals.</p>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Batch performance</h2>
            <p className="mt-1 text-sm text-slate-500">Score charts for recent tests.</p>
          </div>
        </div>

        <div className="mt-8 h-[420px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 20, right: 20, left: 0, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" tick={{ fill: '#475569' }} />
              <YAxis tick={{ fill: '#475569' }} />
              <Tooltip />
              <Bar dataKey="score" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
