export function CurriculumList({ sections = [{ title: '섹션 1', lessons: ['강의 1-1', '강의 1-2'] }, { title: '섹션 2', lessons: ['강의 2-1'] }] }: { sections?: { title: string; lessons: string[] }[] }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
      {sections.map((section, i) => (
        <div key={i} className="border-b border-gray-200 last:border-b-0">
          <div className="flex items-center justify-between bg-gray-50 px-4 py-3">
            <span className="font-medium text-gray-900">{section.title}</span>
            <span className="text-xs text-gray-500">{section.lessons.length}개 강의</span>
          </div>
          <div className="px-4">
            {section.lessons.map((lesson, j) => (
              <div key={j} className="flex items-center gap-2 border-b border-gray-100 py-2.5 text-sm text-gray-500 last:border-b-0">
                <span className="text-gray-400">▶</span> {lesson}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
