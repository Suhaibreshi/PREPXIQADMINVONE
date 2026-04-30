'use client';

import { useEffect, useState } from 'react';

type StudentRow = {
  id: string;
  name: string;
  email: string;
  className: string;
  targetExam: string;
  batchName: string | null;
};

export default function StudentsPage() {
  const [students, setStudents] = useState<StudentRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const response = await fetch('/api/students');
      const data = await response.json();
      setStudents(data || []);
      setLoading(false);
    }

    load();
  }, []);

  return (
    <section className="space-y-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
        <h1 className="text-3xl font-semibold text-slate-900">Student management</h1>
        <p className="mt-2 text-sm text-slate-500">Add, update, and monitor student profiles and batch assignments.</p>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft">
        <div className="border-b border-slate-200 px-6 py-5">
          <h2 className="text-lg font-semibold text-slate-900">Registered students</h2>
        </div>
        <div className="p-6">
          {loading ? (
            <p className="text-slate-500">Loading students…</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full text-left text-sm text-slate-700">
                <thead>
                  <tr>
                    <th className="px-4 py-3 font-medium text-slate-900">Name</th>
                    <th className="px-4 py-3 font-medium text-slate-900">Email</th>
                    <th className="px-4 py-3 font-medium text-slate-900">Class</th>
                    <th className="px-4 py-3 font-medium text-slate-900">Target exam</th>
                    <th className="px-4 py-3 font-medium text-slate-900">Batch</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {students.map((student) => (
                    <tr key={student.id} className="hover:bg-slate-50">
                      <td className="px-4 py-4">{student.name}</td>
                      <td className="px-4 py-4">{student.email}</td>
                      <td className="px-4 py-4">{student.className}</td>
                      <td className="px-4 py-4">{student.targetExam}</td>
                      <td className="px-4 py-4">{student.batchName ?? 'Unassigned'}</td>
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
