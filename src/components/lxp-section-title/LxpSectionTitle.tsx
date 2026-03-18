export function LxpSectionTitle({
  number = '',
  title = '섹션 제목',
  showExpand = false,
}: { number?: string; title?: string; showExpand?: boolean }) {
  return (
    <div className="flex items-center justify-between border-b border-gray-200 pb-3">
      <h3 className="text-lg font-bold text-gray-900">
        {number && <span className="mr-2 text-blue-600">{number}</span>}
        {title}
      </h3>
      {showExpand && (
        <button className="text-sm text-gray-400 hover:text-gray-600">더보기</button>
      )}
    </div>
  );
}
