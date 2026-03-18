export function VideoPlayer({ title = '강의 영상', thumbnail = '', duration = '00:00' }: { title?: string; thumbnail?: string; duration?: string }) {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-700 bg-black">
      <div className="relative flex aspect-video items-center justify-center bg-gray-900">
        {thumbnail ? <img src={thumbnail} alt={title} className="h-full w-full object-cover opacity-60" /> : null}
        <div className="absolute flex h-16 w-16 items-center justify-center rounded-full bg-white/20 text-3xl text-white backdrop-blur">▶</div>
      </div>
      <div className="flex items-center justify-between bg-gray-900 px-4 py-2">
        <span className="text-sm text-white">{title}</span>
        <span className="text-xs text-gray-400">{duration}</span>
      </div>
    </div>
  );
}
