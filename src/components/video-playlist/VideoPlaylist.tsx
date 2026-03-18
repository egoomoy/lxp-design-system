export function VideoPlaylist({ title = '재생목록', videos = [{ title: '1강 소개', duration: '05:30' }, { title: '2강 기초', duration: '12:00' }, { title: '3강 심화', duration: '18:45' }] }: { title?: string; videos?: { title: string; duration: string }[] }) {
  return (
    <div className="rounded-xl border border-gray-700 bg-gray-900">
      <div className="border-b border-gray-700 px-4 py-3">
        <h3 className="font-medium text-white">{title}</h3>
        <span className="text-xs text-gray-400">{videos.length}개 영상</span>
      </div>
      {videos.map((v, i) => (
        <div key={i} className="flex items-center justify-between border-b border-gray-800 px-4 py-2.5 last:border-b-0">
          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-500">{i + 1}</span>
            <span className="text-sm text-gray-300">{v.title}</span>
          </div>
          <span className="text-xs text-gray-500">{v.duration}</span>
        </div>
      ))}
    </div>
  );
}
