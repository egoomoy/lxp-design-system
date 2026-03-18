export function LxpToastPopup({
  message = '토스트팝업 안내 문구가 노출됩니다.',
  variant = 'info',
}: { message?: string; variant?: string }) {
  const colors: Record<string, string> = {
    info: 'border-gray-200 bg-white',
    success: 'border-green-200 bg-green-50',
    error: 'border-red-200 bg-red-50',
  };
  const textColors: Record<string, string> = {
    info: 'text-gray-700',
    success: 'text-green-700',
    error: 'text-red-700',
  };
  return (
    <div className={`rounded-lg border px-5 py-3 shadow-lg ${colors[variant] ?? colors.info}`}>
      <p className={`text-sm ${textColors[variant] ?? textColors.info}`}>{message}</p>
    </div>
  );
}
