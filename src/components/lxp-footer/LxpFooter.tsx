export function LxpFooter({
  companyName = 'Company Name',
  copyright = '© 2026 All rights reserved.',
  links = ['이용약관', '개인정보처리방침', '고객센터'],
}: { companyName?: string; copyright?: string; links?: string[] }) {
  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-[1320px] px-4 py-8">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-semibold text-gray-700">{companyName}</div>
            <div className="mt-1 text-xs text-gray-400">{copyright}</div>
          </div>
          <div className="flex gap-4">
            {links.map((link) => (
              <span key={link} className="cursor-pointer text-xs text-gray-400 hover:text-gray-600">{link}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
