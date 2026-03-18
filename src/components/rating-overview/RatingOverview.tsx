export function RatingOverview({ average = 4.5, totalReviews = 128, distribution = [5, 40, 30, 20, 5] }: { average?: number; totalReviews?: number; distribution?: number[] }) {
  const max = Math.max(...distribution);
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-6">
        <div className="text-center">
          <div className="text-4xl font-bold text-gray-900">{average}</div>
          <div className="mt-1 text-sm text-yellow-400">{'⭐'.repeat(Math.round(average))}</div>
          <div className="mt-1 text-xs text-gray-500">{totalReviews}개 리뷰</div>
        </div>
        <div className="flex-1 space-y-1">
          {distribution.map((count, i) => (
            <div key={i} className="flex items-center gap-2 text-xs">
              <span className="w-8 text-right text-gray-500">{5 - i}점</span>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-100">
                <div className="h-full rounded-full bg-yellow-400" style={{ width: `${max > 0 ? (count / max) * 100 : 0}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
