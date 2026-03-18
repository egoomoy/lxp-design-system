interface LxpTabProps {
  tabs?: string[];
  activeIndex?: number;
}

export function LxpTab({ tabs = ['학습현황', '진행중', '완료', '관심목록'], activeIndex = 0 }: LxpTabProps) {
  return (
    <div className="flex flex-row items-center gap-8 border-b border-[#D1D1D1]" style={{ height: 48 }}>
      {tabs.map((tab, i) => (
        <button
          key={tab}
          className={`relative h-full px-1 text-sm font-medium transition-colors ${
            i === activeIndex
              ? 'text-gray-900 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-gray-900'
              : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
