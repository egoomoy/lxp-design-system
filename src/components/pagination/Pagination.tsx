export function Pagination({ totalPages = 10, currentPage = 1 }: { totalPages?: number; currentPage?: number }) {
  const pages = Array.from({ length: Math.min(totalPages, 7) }, (_, i) => i + 1);
  return (
    <div className="flex items-center justify-center gap-1">
      <button className="rounded px-3 py-1 text-sm text-gray-500 hover:text-gray-900">◀</button>
      {pages.map((p) => (
        <button key={p} className={`rounded px-3 py-1 text-sm ${p === currentPage ? 'bg-blue-600 text-white' : 'text-gray-500 hover:text-gray-900'}`}>{p}</button>
      ))}
      <button className="rounded px-3 py-1 text-sm text-gray-500 hover:text-gray-900">▶</button>
    </div>
  );
}
