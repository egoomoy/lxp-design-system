interface Criterion {
  label: string;
  score: number;
  total: number;
}

const defaultCriteria: Criterion[] = [
  { label: '진도율', score: 80, total: 100 },
  { label: '시험', score: 60, total: 100 },
  { label: '과제', score: 70, total: 100 },
  { label: '토론', score: 0, total: 0 },
];

export function LxpScoreCard({ criteria = defaultCriteria }: { criteria?: Criterion[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {criteria.map((c, i) => (
        <div key={i} className="rounded-lg border border-gray-200 bg-white p-4 text-center shadow-sm">
          <div className="text-sm font-medium text-gray-500">{c.label}</div>
          {c.total > 0 ? (
            <div className="mt-2 text-2xl font-bold text-blue-600">{c.score}<span className="text-sm font-normal text-gray-400">/{c.total}</span></div>
          ) : (
            <div className="mt-2 text-sm text-gray-300">해당 없음</div>
          )}
        </div>
      ))}
    </div>
  );
}
