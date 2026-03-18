export function ReviewList({ reviews = [{ author: '김수강', rating: 5, text: '정말 좋은 강의입니다!' }, { author: '이학생', rating: 4, text: '체계적인 커리큘럼이 좋았어요.' }] }: { reviews?: { author: string; rating: number; text: string }[] }) {
  return (
    <div className="space-y-3">
      {reviews.map((r, i) => (
        <div key={i} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="font-medium text-gray-900">{r.author}</span>
            <span className="text-sm text-yellow-400">{'⭐'.repeat(r.rating)}</span>
          </div>
          <p className="mt-2 text-sm text-gray-500">{r.text}</p>
        </div>
      ))}
    </div>
  );
}
