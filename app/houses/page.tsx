'use client';

export default function HousesPage() {
  const houses = [
    { name: 'Alpha', points: 1280 },
    { name: 'Beta', points: 1150 },
    { name: 'Gamma', points: 1030 },
  ];

  return (
    <section className="space-y-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
        <h1 className="text-3xl font-semibold text-slate-900">House system</h1>
        <p className="mt-2 text-sm text-slate-500">Organize students into houses, track house points, and reward performance.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {houses.map((house) => (
          <div key={house.name} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">House</p>
            <h2 className="mt-4 text-3xl font-semibold text-slate-900">{house.name}</h2>
            <p className="mt-3 text-sm text-slate-500">Total score</p>
            <p className="mt-1 text-4xl font-semibold text-sky-600">{house.points}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
