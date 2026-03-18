export function Newsletter({ title = '뉴스레터 구독', description = '최신 강의 소식을 받아보세요', buttonText = '구독' }: { title?: string; description?: string; buttonText?: string }) {
  return (
    <div className="rounded-xl border border-gray-700 bg-gray-900 p-6">
      <h3 className="font-bold text-white">{title}</h3>
      {description && <p className="mt-1 text-sm text-gray-400">{description}</p>}
      <div className="mt-4 flex gap-2">
        <input type="email" placeholder="이메일 주소" className="flex-1 rounded-lg border border-gray-700 bg-gray-800 px-4 py-2 text-sm text-white" />
        <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500">{buttonText}</button>
      </div>
    </div>
  );
}
