export function Pagination({ totalPages = 10, currentPage = 1 }: { totalPages?: number; currentPage?: number }) {
  const pages = Array.from({ length: Math.min(totalPages, 7) }, (_, i) => i + 1);
  return (
    <div className="flex items-center justify-center gap-1">
      <button className="rounded px-3 py-1 text-sm text-gray-400 hover:text-white">◀</button>
      {pages.map((p) => (
        <button key={p} className={`rounded px-3 py-1 text-sm ${p === currentPage ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'}`}>{p}</button>
      ))}
      <button className="rounded px-3 py-1 text-sm text-gray-400 hover:text-white">▶</button>
    </div>
  );
}
