export function Breadcrumb({ items = ['홈', '개발', 'React'] }: { items?: string[] }) {
  return (
    <nav className="flex items-center gap-2 text-sm text-gray-500">
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-2">
          {i > 0 && <span>/</span>}
          <span className={i === items.length - 1 ? 'text-gray-900' : 'hover:text-gray-900 cursor-pointer'}>{item}</span>
        </span>
      ))}
    </nav>
  );
}
