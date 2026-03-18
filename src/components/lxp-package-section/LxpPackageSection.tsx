interface Course {
  title: string;
  description: string;
  badge: string;
}

const defaultCourses: Course[] = [
  { title: '카피라이팅 공식', description: '마이크로 러닝 패키지', badge: 'HOT' },
  { title: 'Spring Framework', description: 'OpenAPI 서비스 필수요소', badge: '' },
  { title: '리더십 기르기', description: '마이크로 러닝 패키지', badge: 'NEW' },
  { title: '파이썬 업무자동화', description: '기본부터 실무까지', badge: '' },
];

export function LxpPackageSection({
  title = '패키지',
  count = 5,
  courses = defaultCourses,
}: { title?: string; count?: number; courses?: Course[] }) {
  return (
    <div>
      <div className="flex items-center gap-2">
        <h3 className="text-lg font-bold text-gray-900">{title}</h3>
        <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-600">{count}</span>
      </div>
      <div className="mt-4 flex gap-4 overflow-x-auto pb-2">
        {courses.map((c, i) => (
          <div key={i} className="flex w-52 shrink-0 flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="relative flex h-28 items-center justify-center bg-gray-100 text-gray-400">
              썸네일
              {c.badge && (
                <span className="absolute left-2 top-2 rounded bg-blue-600 px-2 py-0.5 text-xs font-medium text-white">{c.badge}</span>
              )}
            </div>
            <div className="p-3">
              <h4 className="text-sm font-medium text-gray-900 line-clamp-2">{c.title}</h4>
              <p className="mt-1 text-xs text-gray-500 line-clamp-1">{c.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
