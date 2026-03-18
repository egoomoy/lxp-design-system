export function ImageGallery({ images = [], columns = 3, title = '갤러리' }: { images?: string[]; columns?: number; title?: string }) {
  const placeholders = images.length > 0 ? images : Array(6).fill('');
  return (
    <div>
      {title && <h3 className="mb-3 font-bold text-gray-900">{title}</h3>}
      <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
        {placeholders.map((img, i) => (
          <div key={i} className="flex aspect-square items-center justify-center overflow-hidden rounded-lg bg-gray-100 text-gray-500">
            {img ? <img src={img} alt="" className="h-full w-full object-cover" /> : `이미지 ${i + 1}`}
          </div>
        ))}
      </div>
    </div>
  );
}
