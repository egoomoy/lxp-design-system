interface Session {
  round: string;
  title: string;
  period: string;
  remaining: number;
  total: number;
  location: string;
}

const defaultSessions: Session[] = [
  { round: '1차', title: '스마트공장 구축 실무', period: '2026-01-01 ~ 2026-01-31', remaining: 7, total: 500, location: '온라인 비대면' },
  { round: '2차', title: '스마트공장 구축 심화', period: '2026-02-01 ~ 2026-02-28', remaining: 15, total: 500, location: '온라인 비대면' },
];

export function LxpEnrollmentSidebar({ title = '수강신청', sessions = defaultSessions }: { title?: string; sessions?: Session[] }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <h3 className="text-lg font-bold text-gray-900">{title}</h3>
      <div className="mt-4 space-y-3">
        {sessions.map((s, i) => (
          <div key={i} className="rounded-lg border border-gray-200 p-4">
            <div className="flex items-center gap-2">
              <span className="rounded bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-600">{s.round}</span>
              <span className="text-sm font-medium text-gray-900">{s.title}</span>
            </div>
            <div className="mt-2 space-y-1 text-xs text-gray-500">
              <div>{s.period}</div>
              <div>장소: {s.location}</div>
              <div>잔여 {s.remaining} / {s.total}명</div>
            </div>
          </div>
        ))}
      </div>
      <button className="mt-4 w-full rounded-lg bg-blue-600 py-2.5 text-sm font-medium text-white hover:bg-blue-500">
        수강신청
      </button>
    </div>
  );
}
