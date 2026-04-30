'use client';

import { useEffect, useState } from 'react';

type TestRow = {
  id: string;
  title: string;
  date: string;
  maxMarks: number;
  batchName: string;
  subjectName: string;
};

export default function TestsPage() {
  const [tests, setTests] = useState<TestRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const response = await fetch('/api/tests');
      const data = await response.json();
      setTests(data || []);
      setLoading(false);
    }

    load();
  }, []);

  return (
    <section className="space-y-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
        <h1 className="text-3xl font-semibold text-slate-900">Tests & results</h1>
        <p className="mt-2 text-sm text-slate-500">Manage assessments and enter student marks.</p>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft">
        <div className="border-b border-slate-200 px-6 py-5">
          <h2 className="text-lg font-semibold text-slate-900">Upcoming tests</h2>
        </div>
        <div className="p-6">
          {loading ? (
            <p className="text-slate-500">Loading tests…</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full text-left text-sm text-slate-700">
                <thead>
                  <tr>
                    <th className="px-4 py-3 font-medium text-slate-900">Title</th>
                    <th className="px-4 py-3 font-medium text-slate-900">Date</th>
                    <th className="px-4 py-3 font-medium text-slate-900">Batch</th>
                    <th className="px-4 py-3 font-medium text-slate-900">Subject</th>
                    <th className="px-4 py-3 font-medium text-slate-900">Max marks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {tests.map((test) => (
                    <tr key={test.id} className="hover:bg-slate-50">
                      <td className="px-4 py-4">{test.title}</td>
                      <td className="px-4 py-4">{new Date(test.date).toDateString()}</td>
                      <td className="px-4 py-4">{test.batchName}</td>
                      <td className="px-4 py-4">{test.subjectName}</td>
                      <td className="px-4 py-4">{test.maxMarks}</td>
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
