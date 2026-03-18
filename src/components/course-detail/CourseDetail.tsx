export function CourseDetail({ title = '강의 제목', description = '강의 소개가 들어갑니다.', level = 'beginner', duration = '12시간', students = 0 }: { title?: string; description?: string; level?: string; duration?: string; students?: number }) {
  const levelLabel = { beginner: '입문', intermediate: '중급', advanced: '고급' }[level] ?? level;
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold text-gray-900">{title}</h2>
      <p className="mt-3 text-sm leading-relaxed text-gray-500">{description}</p>
      <div className="mt-4 flex gap-4 text-sm text-gray-500">
        <span className="rounded bg-gray-100 px-2 py-1">{levelLabel}</span>
        <span className="rounded bg-gray-100 px-2 py-1">{duration}</span>
        {students > 0 && <span className="rounded bg-gray-100 px-2 py-1">수강생 {students.toLocaleString()}명</span>}
      </div>
    </div>
  );
}
