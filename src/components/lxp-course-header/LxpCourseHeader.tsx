interface LxpCourseHeaderProps {
  title?: string;
  category?: string;
  learningType?: string;
  duration?: string;
  rating?: number;
  views?: number;
  likes?: number;
  badges?: string[];
}

export function LxpCourseHeader({
  title = '과정 제목',
  category = '개발',
  learningType = '온라인',
  duration = '12시간',
  rating = 4.2,
  views = 0,
  likes = 0,
  badges = ['신규', '추천'],
}: LxpCourseHeaderProps) {
  return (
    <div className="rounded-xl bg-gray-50 px-8 py-10">
      <div className="flex items-center gap-3">
        <div className="flex gap-2">
          {badges.map((badge, i) => (
            <span key={i} className="rounded-full bg-blue-100 px-3 py-0.5 text-xs font-medium text-blue-600">{badge}</span>
          ))}
        </div>
        <span className="text-sm text-gray-400">{category}</span>
      </div>
      <h1 className="mt-4 text-2xl font-bold text-gray-900">{title}</h1>
      <div className="mt-3 flex items-center gap-4 text-sm text-gray-500">
        <span>{learningType}</span>
        <span className="text-gray-300">|</span>
        <span>{duration}</span>
      </div>
      <div className="mt-4 flex items-center gap-6 text-sm text-gray-500">
        <span className="flex items-center gap-1">
          <span className="text-yellow-400">⭐</span> {rating}
        </span>
        {views > 0 && <span>조회 {views.toLocaleString()}</span>}
        {likes > 0 && <span>좋아요 {likes.toLocaleString()}</span>}
        <button className="text-gray-400 hover:text-gray-600">공유</button>
      </div>
    </div>
  );
}
