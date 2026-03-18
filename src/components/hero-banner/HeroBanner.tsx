interface HeroBannerProps {
  title?: string;
  subtitle?: string;
  ctaText?: string;
  bgStyle?: string;
}

export function HeroBanner({ title = '강의 제목', subtitle = '', ctaText = '수강 신청', bgStyle = 'gradient' }: HeroBannerProps) {
  const bgClass = bgStyle === 'gradient' ? 'bg-gradient-to-r from-indigo-900 to-purple-900' : bgStyle === 'solid' ? 'bg-indigo-900' : 'bg-gray-800';
  return (
    <div className={`${bgClass} rounded-xl px-8 py-16 text-center`}>
      <h1 className="text-3xl font-bold text-white">{title}</h1>
      {subtitle && <p className="mt-3 text-gray-300">{subtitle}</p>}
      <button className="mt-6 rounded-lg bg-blue-600 px-6 py-2.5 font-medium text-white hover:bg-blue-500">{ctaText}</button>
    </div>
  );
}
