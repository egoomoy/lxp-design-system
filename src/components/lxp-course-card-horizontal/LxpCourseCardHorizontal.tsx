export function LxpCourseCardHorizontal({
  title = '강의 제목',
  description = '',
  thumbnail = '',
  badge = '',
}: { title?: string; description?: string; thumbnail?: string; badge?: string }) {
  return (
    <div className="flex w-56 shrink-0 flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="relative flex h-32 items-center justify-center bg-gray-100 text-gray-400">
        {thumbnail ? <img src={thumbnail} alt={title} className="h-full w-full object-cover" /> : '썸네일'}
        {badge && (
          <span className="absolute left-2 top-2 rounded bg-blue-600 px-2 py-0.5 text-xs font-medium text-white">{badge}</span>
        )}
      </div>
      <div className="flex-1 p-3">
        <h4 className="text-sm font-medium text-gray-900 line-clamp-2">{title}</h4>
        {description && <p className="mt-1 text-xs text-gray-500 line-clamp-1">{description}</p>}
      </div>
    </div>
  );
}
