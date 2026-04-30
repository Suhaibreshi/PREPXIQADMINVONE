'use client';

export function Leaderboard() {
  const leaders = [
    { rank: 1, name: 'Aditi Rao', score: 98 },
    { rank: 2, name: 'Rahul Sharma', score: 95 },
    { rank: 3, name: 'Meera Singh', score: 91 },
  ];

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Leaderboard preview</h2>
          <p className="text-sm text-slate-500">Top performers across recent assessments.</p>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        {leaders.map((leader) => (
          <div key={leader.rank} className="flex items-center justify-between rounded-3xl bg-slate-50 px-4 py-4">
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-100 text-sky-700 font-semibold">
                {leader.rank}
              </div>
              <div>
                <div className="font-medium text-slate-900">{leader.name}</div>
                <div className="text-sm text-slate-500">Student</div>
              </div>
            </div>
            <div className="text-lg font-semibold text-slate-900">{leader.score}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
