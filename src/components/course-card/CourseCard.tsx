export function CourseCard({ title = '강의 제목', instructor = '강사', price = 0, thumbnail = '/placeholder.png', rating = 0 }: { title?: string; instructor?: string; price?: number; thumbnail?: string; rating?: number }) {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="flex h-40 items-center justify-center bg-gray-100 text-gray-500">
        {thumbnail === '/placeholder.png' ? '썸네일' : <img src={thumbnail} alt={title} className="h-full w-full object-cover" />}
      </div>
      <div className="p-4">
        <h3 className="font-bold text-gray-900">{title}</h3>
        <p className="mt-1 text-sm text-gray-500">{instructor}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="font-bold text-blue-600">₩{price.toLocaleString()}</span>
          {rating > 0 && <span className="text-sm text-yellow-400">⭐ {rating}</span>}
        </div>
      </div>
    </div>
  );
}
