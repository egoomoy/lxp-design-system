export function CategoryHero({ title = '카테고리', description = '', icon = '📚' }: { title?: string; description?: string; icon?: string }) {
  return (
    <div className="rounded-xl bg-gray-100 px-8 py-12">
      <span className="text-4xl">{icon}</span>
      <h2 className="mt-4 text-2xl font-bold text-gray-900">{title}</h2>
      {description && <p className="mt-2 text-gray-500">{description}</p>}
    </div>
  );
}
