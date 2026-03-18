interface Badge {
  label: string;
  color: 'blue' | 'red' | 'purple';
}

interface LxpCourseHeaderProps {
  title?: string;
  learningType?: string;
  duration?: string;
  rating?: number;
  views?: number;
  likes?: number;
  badges?: Badge[];
  channelName?: string;
  thumbnail?: string;
}

const badgeColors: Record<string, { border: string; text: string }> = {
  blue: { border: 'border-[#1967FF]', text: 'text-[#1967FF]' },
  red: { border: 'border-[#ED635E]', text: 'text-[#ED635E]' },
  purple: { border: 'border-[#8333E6]', text: 'text-[#8333E6]' },
};

export function LxpCourseHeader({
  title = '스마트제조를 위한 스마트공장 구축 및 추진실무',
  learningType = '온라인',
  duration = '12시간',
  rating = 4.2,
  views = 78800,
  likes = 26300,
  badges = [
    { label: '집합', color: 'blue' },
    { label: 'Hot', color: 'red' },
    { label: '한국어 외 16', color: 'purple' },
  ],
  channelName = '현대오토에버',
  thumbnail = '',
}: LxpCourseHeaderProps) {
  return (
    <div className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen bg-[#F5F5F5] py-10">
      <div className="mx-auto flex max-w-[1320px] items-center gap-10 px-4">
        {/* heading */}
        <div className="flex flex-1 flex-col justify-center gap-8">
          {/* 유형 + 제목 + 뱃지 */}
          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-2">
              {/* 유형별 기본정보 */}
              <div className="flex items-center gap-4 text-base text-[#111]">
                <span>{learningType}</span>
                <span className="text-gray-300">|</span>
                <span>{duration}</span>
              </div>
              {/* 제목 */}
              <h1 className="text-[28px] font-bold leading-[42px] text-[#111]">{title}</h1>
            </div>
            {/* 뱃지 */}
            <div className="flex flex-wrap gap-2">
              {badges.map((badge, i) => {
                const c = badgeColors[badge.color] ?? badgeColors.blue;
                return (
                  <span
                    key={i}
                    className={`rounded border px-2 py-0.5 text-xs ${c.border} ${c.text}`}
                  >
                    {badge.label}
                  </span>
                );
              })}
            </div>
          </div>

          {/* divider + 통계/채널 */}
          <div className="flex flex-col gap-6">
            <div className="h-px bg-[#DDD]" />
            <div className="flex items-center justify-between">
              {/* 별점, 뷰, 좋아요, 공유 */}
              <div className="flex items-center gap-3 text-base text-[#111]">
                <span className="flex items-center gap-2">
                  <span className="text-[#5A8FF6]">★</span>
                  {rating}
                </span>
                {views > 0 && (
                  <span className="flex items-center gap-2">
                    <span className="text-[#A369EC]">👁</span>
                    {views.toLocaleString()}
                  </span>
                )}
                {likes > 0 && (
                  <span className="flex items-center gap-2">
                    <span className="text-[#ED635E]">♥</span>
                    <span className="underline">{likes.toLocaleString()}</span>
                  </span>
                )}
                <span className="flex items-center gap-2">
                  <span className="text-[#545454]">↗</span>
                  <span className="underline">공유</span>
                </span>
              </div>
              {/* 채널/운영자 */}
              <div className="flex items-center gap-4">
                <span className="text-base text-[#111]">{channelName}</span>
                <button className="rounded bg-[#111] px-2 py-1 text-xs font-bold text-white">
                  팔로우
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* thumbnail */}
        <div className="relative h-[240px] w-[424px] shrink-0 overflow-hidden rounded-[10px] bg-gray-200">
          {thumbnail ? (
            <img src={thumbnail} alt={title} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-gray-400">썸네일</div>
          )}
          {/* gradient overlay */}
          <div className="absolute bottom-0 left-0 right-0 h-[140px] bg-gradient-to-t from-black/60 to-transparent" />
          {/* 학습하기 버튼 */}
          <button className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-[#8333E6] px-6 py-2 text-base font-bold text-white">
            학습하기
          </button>
        </div>
      </div>
    </div>
  );
}
