export function CTABanner({ title = '지금 시작하세요', description = '', buttonText = '시작하기' }: { title?: string; description?: string; buttonText?: string }) {
  return (
    <div className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-10 text-center">
      <h2 className="text-2xl font-bold text-white">{title}</h2>
      {description && <p className="mt-2 text-blue-100">{description}</p>}
      <button className="mt-6 rounded-lg bg-white px-6 py-2.5 font-medium text-blue-600 hover:bg-blue-50">{buttonText}</button>
    </div>
  );
}
