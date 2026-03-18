interface Schedule {
  round: string;
  title: string;
  period: string;
  enrollPeriod: string;
  remaining: number;
  total: number;
  location: string;
  duration: string;
}

const defaultSchedules: Schedule[] = [
  { round: '1차수', title: '스마트공장 구축 및 추진실무', period: '2026-01-01 ~ 2026-01-31', enrollPeriod: '26-01-15 10:00 ~ 26-01-14 23:59', remaining: 7, total: 500, location: '온라인 비대면', duration: '2시간 33분' },
  { round: '2차수', title: '스마트공장 구축 심화 과정', period: '2026-02-01 ~ 2026-02-28', enrollPeriod: '26-01-15 10:00 ~ 26-01-14 23:59', remaining: 15, total: 500, location: '온라인 비대면', duration: '2시간 33분' },
];

export function LxpScheduleList({ schedules = defaultSchedules }: { schedules?: Schedule[] }) {
  return (
    <div className="space-y-4">
      {schedules.map((s, i) => (
        <div key={i} className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <span className="rounded bg-blue-600 px-2 py-0.5 text-xs font-medium text-white">{s.round}</span>
            <span className="font-medium text-gray-900">{s.title}</span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 text-sm text-gray-500">
            <div>교육기간: {s.period}</div>
            <div>학습시간: {s.duration}</div>
            <div>수강신청: {s.enrollPeriod}</div>
            <div>장소: {s.location}</div>
            <div>정원: {s.total}명 (잔여 {s.remaining}명)</div>
          </div>
          <button className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500">
            수강신청
          </button>
        </div>
      ))}
    </div>
  );
}
