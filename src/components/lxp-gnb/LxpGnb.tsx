export function LxpGnb({
  logo = 'LXP',
  menuItems = ['홈', '과정 카탈로그', '마이페이지', '학습현황'],
  userName = '김학습',
}: { logo?: string; menuItems?: string[]; userName?: string }) {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-14 max-w-[1320px] items-center justify-between px-4">
        <div className="flex items-center gap-8">
          <span className="text-lg font-bold text-gray-900">{logo}</span>
          <nav className="flex gap-6">
            {menuItems.map((item) => (
              <span key={item} className="cursor-pointer text-sm text-gray-500 hover:text-gray-900">{item}</span>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-xs text-gray-500">{userName[0]}</div>
          <span className="text-sm text-gray-600">{userName}</span>
        </div>
      </div>
    </header>
  );
}
