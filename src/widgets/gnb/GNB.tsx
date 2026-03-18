import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/shared/lib/utils';

export function GNB() {
  const { pathname } = useLocation();

  return (
    <header className="flex items-center justify-between border-b border-gray-800 bg-gray-950 px-6 py-3">
      <div className="flex items-center gap-6">
        <Link to="/" className="text-lg font-bold text-white">
          DesignSystem
        </Link>
        <nav className="flex gap-4">
          <Link
            to="/combinator"
            className={cn(
              'text-sm transition-colors',
              pathname === '/combinator' ? 'text-white underline underline-offset-4' : 'text-gray-400 hover:text-white',
            )}
          >
            조합기
          </Link>
          <Link
            to="/catalog"
            className={cn(
              'text-sm transition-colors',
              pathname === '/catalog' ? 'text-white underline underline-offset-4' : 'text-gray-400 hover:text-white',
            )}
          >
            카탈로그
          </Link>
        </nav>
      </div>
      <div className="text-sm text-gray-400">프로필</div>
    </header>
  );
}
