export function FAQ({ items = [{ question: '수강 기간은 어떻게 되나요?', answer: '무제한으로 수강하실 수 있습니다.' }, { question: '환불 가능한가요?', answer: '수강 후 7일 이내 환불 가능합니다.' }] }: { items?: { question: string; answer: string }[] }) {
  return (
    <div className="space-y-2">
      {items.map((item, i) => (
        <details key={i} className="group rounded-xl border border-gray-200 bg-white shadow-sm">
          <summary className="cursor-pointer px-4 py-3 font-medium text-gray-900">{item.question}</summary>
          <p className="px-4 pb-3 text-sm text-gray-500">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
