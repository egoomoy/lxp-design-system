interface CurriculumSection {
  title: string;
  duration: string;
  lessons: { title: string; type: string; duration: string }[];
}

const defaultSections: CurriculumSection[] = [
  {
    title: '업무자동화에 파이썬이 필요한 이유',
    duration: '33시간 30분',
    lessons: [
      { title: '1. 현업사례로 보는 업무자동화', type: '동영상', duration: '10:05' },
      { title: '2. 파이썬 설치 및 환경설정', type: '동영상', duration: '01:55' },
      { title: '3. 기본 문법 이해하기', type: '동영상', duration: '09:30' },
    ],
  },
];

export function LxpCurriculumAccordion({ sections = defaultSections }: { sections?: CurriculumSection[] }) {
  return (
    <div className="space-y-2">
      {sections.map((section, i) => (
        <details key={i} className="group rounded-lg border border-gray-200 bg-white">
          <summary className="flex cursor-pointer items-center justify-between px-5 py-4">
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-gray-900">{section.title}</span>
              <span className="text-xs text-gray-400">({section.duration})</span>
            </div>
            <span className="text-xs text-gray-400">{section.lessons.length}개 강의</span>
          </summary>
          <div className="border-t border-gray-100">
            {section.lessons.map((lesson, j) => (
              <div key={j} className="flex items-center justify-between border-b border-gray-50 px-5 py-3 last:border-b-0">
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-400">▶</span>
                  <span className="text-sm text-gray-700">{lesson.title}</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <span>{lesson.type}</span>
                  <span>{lesson.duration}</span>
                </div>
              </div>
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}
