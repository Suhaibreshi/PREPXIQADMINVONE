'use client';

import { useEffect, useState } from 'react';

type AttendanceRow = {
  id: string;
  studentName: string;
  batchName: string;
  date: string;
  status: string;
};

export default function AttendancePage() {
  const [records, setRecords] = useState<AttendanceRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const response = await fetch('/api/attendance');
      const data = await response.json();
      setRecords(data || []);
      setLoading(false);
    }

    load();
  }, []);

  return (
    <section className="space-y-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
        <h1 className="text-3xl font-semibold text-slate-900">Attendance reports</h1>
        <p className="mt-2 text-sm text-slate-500">Track daily attendance per student and batch.</p>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft">
        <div className="border-b border-slate-200 px-6 py-5">
          <h2 className="text-lg font-semibold text-slate-900">Recent attendance</h2>
        </div>
        <div className="p-6">
          {loading ? (
            <p className="text-slate-500">Loading attendance…</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full text-left text-sm text-slate-700">
                <thead>
                  <tr>
                    <th className="px-4 py-3 font-medium text-slate-900">Student</th>
                    <th className="px-4 py-3 font-medium text-slate-900">Batch</th>
                    <th className="px-4 py-3 font-medium text-slate-900">Date</th>
                    <th className="px-4 py-3 font-medium text-slate-900">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {records.map((record) => (
                    <tr key={record.id} className="hover:bg-slate-50">
                      <td className="px-4 py-4">{record.studentName}</td>
                      <td className="px-4 py-4">{record.batchName}</td>
                      <td className="px-4 py-4">{new Date(record.date).toDateString()}</td>
                      <td className="px-4 py-4">{record.status}</td>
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
