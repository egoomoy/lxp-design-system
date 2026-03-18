export function CategoryNav({ categories = ['전체', '개발', '디자인', '비즈니스'], activeIndex = 0 }: { categories?: string[]; activeIndex?: number }) {
  return (
    <nav className="flex gap-2 overflow-x-auto border-b border-gray-200 pb-2">
      {categories.map((cat, i) => (
        <button key={cat} className={`whitespace-nowrap rounded-full px-4 py-1.5 text-sm ${i === activeIndex ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-500 hover:text-gray-900'}`}>{cat}</button>
      ))}
    </nav>
  );
}
