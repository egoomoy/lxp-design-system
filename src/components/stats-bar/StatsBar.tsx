export function StatsBar({ stats = [{ label: '수강생', value: '12,000+' }, { label: '강의 수', value: '350+' }, { label: '만족도', value: '98%' }] }: { stats?: { label: string; value: string }[] }) {
  return (
    <div className="grid rounded-xl border border-gray-200 bg-white shadow-sm" style={{ gridTemplateColumns: `repeat(${stats.length}, 1fr)` }}>
      {stats.map((s, i) => (
        <div key={i} className="border-r border-gray-200 px-6 py-6 text-center last:border-r-0">
          <div className="text-2xl font-bold text-blue-600">{s.value}</div>
          <div className="mt-1 text-sm text-gray-500">{s.label}</div>
        </div>
      ))}
    </div>
  );
}
