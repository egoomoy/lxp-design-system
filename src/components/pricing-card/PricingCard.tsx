export function PricingCard({ title = '기본', price = 0, features = ['무제한 수강', '수료증 발급', '질문 답변'], highlighted = false }: { title?: string; price?: number; features?: string[]; highlighted?: boolean }) {
  return (
    <div className={`rounded-xl border p-6 ${highlighted ? 'border-blue-500 bg-blue-50' : 'border-gray-200 bg-white shadow-sm'}`}>
      <h3 className="text-lg font-bold text-gray-900">{title}</h3>
      <div className="mt-2 text-3xl font-bold text-blue-600">₩{price.toLocaleString()}</div>
      <ul className="mt-4 space-y-2">
        {features.map((f, i) => <li key={i} className="flex items-center gap-2 text-sm text-gray-500"><span className="text-green-400">✓</span>{f}</li>)}
      </ul>
      <button className={`mt-6 w-full rounded-lg py-2 text-sm font-medium ${highlighted ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'}`}>선택하기</button>
    </div>
  );
}
