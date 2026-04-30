'use client';

import { useEffect, useState } from 'react';

type BatchRow = {
  id: string;
  name: string;
  grade: string;
  targetExam: string;
  studentCount: number;
};

export default function BatchesPage() {
  const [batches, setBatches] = useState<BatchRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const response = await fetch('/api/batches');
      const data = await response.json();
      setBatches(data || []);
      setLoading(false);
    }

    load();
  }, []);

  return (
    <section className="space-y-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
        <h1 className="text-3xl font-semibold text-slate-900">Batch management</h1>
        <p className="mt-2 text-sm text-slate-500">Create and organize batches for courses and exam streams.</p>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft">
        <div className="border-b border-slate-200 px-6 py-5">
          <h2 className="text-lg font-semibold text-slate-900">Current batches</h2>
        </div>
        <div className="p-6">
          {loading ? (
            <p className="text-slate-500">Loading batches…</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full text-left text-sm text-slate-700">
                <thead>
                  <tr>
                    <th className="px-4 py-3 font-medium text-slate-900">Batch</th>
                    <th className="px-4 py-3 font-medium text-slate-900">Grade</th>
                    <th className="px-4 py-3 font-medium text-slate-900">Target exam</th>
                    <th className="px-4 py-3 font-medium text-slate-900">Students</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {batches.map((batch) => (
                    <tr key={batch.id} className="hover:bg-slate-50">
                      <td className="px-4 py-4">{batch.name}</td>
                      <td className="px-4 py-4">{batch.grade}</td>
                      <td className="px-4 py-4">{batch.targetExam}</td>
                      <td className="px-4 py-4">{batch.studentCount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
