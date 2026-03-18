export function CourseCardGrid({ columns = 3, gap = 6, title = '인기 강의' }: { columns?: number; gap?: number; title?: string }) {
  return (
    <div>
      {title && <h2 className="mb-4 text-xl font-bold text-gray-900">{title}</h2>}
      <div className="grid gap-6" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)`, gap: `${gap * 4}px` }}>
        {Array.from({ length: columns }, (_, i) => (
          <div key={i} className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="flex h-32 items-center justify-center bg-gray-100 text-gray-500">썸네일</div>
            <div className="p-3"><div className="text-sm text-gray-900">샘플 강의 {i + 1}</div><div className="mt-1 text-xs text-gray-500">강사명</div></div>
          </div>
        ))}
      </div>
    </div>
  );
}
