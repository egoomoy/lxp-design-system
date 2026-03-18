export function LxpBadgeGroup({
  badges = ['한국어', '개발', 'AI/머신러닝'],
  variant = 'filled',
}: { badges?: string[]; variant?: string }) {
  const cls = variant === 'filled'
    ? 'bg-gray-100 text-gray-600'
    : 'border border-gray-200 text-gray-500';
  return (
    <div className="flex flex-wrap items-center gap-2">
      {badges.map((badge, i) => (
        <span key={i} className={`rounded-full px-3 py-1 text-xs font-medium ${cls}`}>{badge}</span>
      ))}
    </div>
  );
}
