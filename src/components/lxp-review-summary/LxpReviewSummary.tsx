interface Review {
  author: string;
  department: string;
  text: string;
  rating: number;
}

const defaultReviews: Review[] = [
  { author: '김현우', department: '전략사업본부', text: '바로 연습을 해볼 수 있다는 것이 가장 큰 장점! 효과 만점!', rating: 5 },
  { author: '황영찬', department: '전략사업본부', text: '강의를 들은 직후 바로 연습을 해볼 수 있어서 좋아요!', rating: 5 },
];

export function LxpReviewSummary({
  average = 4.2,
  totalReviews = 128,
  distribution = [89, 7.6, 1.8, 0.3, 0.3],
  reviews = defaultReviews,
}: { average?: number; totalReviews?: number; distribution?: number[]; reviews?: Review[] }) {
  return (
    <div>
      <div className="flex items-start gap-8 rounded-xl border border-gray-200 bg-white p-6">
        <div className="text-center">
          <div className="text-4xl font-bold text-gray-900">{average}</div>
          <div className="mt-1 text-yellow-400">{'⭐'.repeat(Math.round(average))}</div>
          <div className="mt-1 text-xs text-gray-400">{totalReviews}개 리뷰</div>
        </div>
        <div className="flex-1 space-y-1.5">
          {distribution.map((pct, i) => (
            <div key={i} className="flex items-center gap-2 text-xs">
              <span className="w-6 text-right text-gray-500">{5 - i}점</span>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-100">
                <div className="h-full rounded-full bg-yellow-400" style={{ width: `${pct}%` }} />
              </div>
              <span className="w-10 text-right text-gray-400">{pct}%</span>
            </div>
          ))}
        </div>
      </div>
      {reviews.length > 0 && (
        <div className="mt-4 space-y-3">
          {reviews.map((r, i) => (
            <div key={i} className="rounded-xl border border-gray-200 bg-white p-4">
              <p className="text-sm text-gray-700">"{r.text}"</p>
              <div className="mt-3 flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-xs text-gray-400">{r.author[0]}</div>
                <div>
                  <div className="text-sm font-medium text-gray-900">{r.author}님의 리뷰</div>
                  <div className="text-xs text-gray-400">{r.department}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
