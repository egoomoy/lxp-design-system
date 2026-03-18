export function VideoPlayer({ title = '강의 영상', thumbnail = '', duration = '00:00' }: { title?: string; thumbnail?: string; duration?: string }) {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-gray-100 shadow-sm">
      <div className="relative flex aspect-video items-center justify-center bg-gray-100">
        {thumbnail ? <img src={thumbnail} alt={title} className="h-full w-full object-cover opacity-60" /> : null}
        <div className="absolute flex h-16 w-16 items-center justify-center rounded-full bg-gray-900/20 text-3xl text-gray-900 backdrop-blur">▶</div>
      </div>
      <div className="flex items-center justify-between bg-white px-4 py-2">
        <span className="text-sm text-gray-900">{title}</span>
        <span className="text-xs text-gray-500">{duration}</span>
      </div>
    </div>
  );
}
