'use client';

import { useEffect, useState } from 'react';

type MaterialRow = {
  id: string;
  title: string;
  subjectName: string;
  url: string;
  createdAt: string;
};

export default function MaterialsPage() {
  const [materials, setMaterials] = useState<MaterialRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const response = await fetch('/api/materials');
      const data = await response.json();
      setMaterials(data || []);
      setLoading(false);
    }

    load();
  }, []);

  return (
    <section className="space-y-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
        <h1 className="text-3xl font-semibold text-slate-900">Study materials</h1>
        <p className="mt-2 text-sm text-slate-500">Upload and organize lessons, notes, and resources by subject.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {loading ? (
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">Loading materials…</div>
        ) : (
          materials.map((material) => (
            <div key={material.id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
              <h2 className="text-lg font-semibold text-slate-900">{material.title}</h2>
              <p className="mt-2 text-sm text-slate-500">Subject: {material.subjectName}</p>
              <a className="mt-4 inline-flex text-sky-600 hover:underline" href={material.url} target="_blank" rel="noreferrer">
                Open material
              </a>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
