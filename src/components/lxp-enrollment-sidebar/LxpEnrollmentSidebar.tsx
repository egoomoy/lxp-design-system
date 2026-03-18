interface Session {
  round: string;
  title: string;
  period: string;
  remaining: number;
  total: number;
  location: string;
}

interface LxpEnrollmentSidebarProps {
  sessions?: Session[];
  selectedIndex?: number;
  buttonText?: string;
}

const defaultSessions: Session[] = [
  { round: '1차', title: '스마트공장 구축 실무', period: '2026-01-01 ~ 2026-01-31', remaining: 7, total: 500, location: '온라인 비대면' },
  { round: '2차', title: '스마트공장 구축 및 추진실무 - MES 구축', period: '2026-02-01 ~ 2026-02-28', remaining: 15, total: 500, location: '온라인 비대면' },
  { round: '3차', title: '스마트공장 구축 심화', period: '2026-03-01 ~ 2026-03-31', remaining: 999, total: 500, location: '온라인 비대면' },
  { round: '4차', title: '스마트공장 구축 및 추진실무 - MES 구축', period: '2026-04-01 ~ 2026-04-30', remaining: 999, total: 500, location: '온라인 비대면' },
];

export function LxpEnrollmentSidebar({
  sessions = defaultSessions,
  selectedIndex = 1,
  buttonText = '수강신청',
}: LxpEnrollmentSidebarProps) {
  return (
    <div className="relative rounded-[10px] border border-[#EBEBEB] p-6" style={{ width: '100%', maxWidth: 424 }}>
      {/* 차수 카드 리스트 */}
      <div className="flex flex-col gap-4 pb-24">
        {sessions.map((s, i) => {
          const isSelected = i === selectedIndex;
          return (
            <div
              key={i}
              className={`cursor-pointer rounded-lg border p-6 ${
                isSelected ? 'border-[#8333E6]' : 'border-[#EBEBEB]'
              }`}
            >
              {/* 차수기간 | 차수 */}
              <div className="flex items-center gap-2 text-sm text-[#545454]">
                <span>{s.period}</span>
                <span className="inline-block h-[10px] w-px bg-[#D1D1D1]" />
                <span>{s.round}</span>
              </div>
              {/* 타이틀 */}
              <h4 className={`mt-2 text-lg font-bold leading-[26px] ${isSelected ? 'text-[#8333E6]' : 'text-[#111]'}`}>
                {s.title}
              </h4>
              {/* 잔여석, 장소 */}
              <div className="mt-4 flex items-center gap-3 text-sm text-[#545454]">
                <span className="flex items-center gap-1">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="7" cy="7" r="3" stroke="#242424" strokeWidth="1.2"/><path d="M1 17c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="#242424" strokeWidth="1.2"/><circle cx="13" cy="7" r="3" stroke="#242424" strokeWidth="1.2"/><path d="M13 11c3.3 0 6 2.7 6 6" stroke="#242424" strokeWidth="1.2"/></svg>
                  {s.remaining}
                </span>
                <span className="flex items-center gap-1">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 2c-2.8 0-5 2.5-5 5.5C5 12 10 18 10 18s5-6 5-10.5C15 4.5 12.8 2 10 2zm0 7.5a2 2 0 110-4 2 2 0 010 4z" stroke="#242424" strokeWidth="1.2"/></svg>
                  {s.location}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* 하단 고정 버튼 */}
      <div className="absolute bottom-0 left-6 right-6">
        <div className="h-4 bg-gradient-to-t from-white to-transparent" />
        <div className="bg-white pb-6">
          <button className="w-full rounded-md bg-[#111] py-2.5 text-[15px] font-bold text-white">
            {buttonText}
          </button>
        </div>
      </div>
    </div>
  );
}
