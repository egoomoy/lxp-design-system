export function LxpInstructorCard({
  name = '강사명',
  avatar = '',
  bio = '강사 소개',
  careers = ['전) OO기업 CTO', '현) OO대학교 겸임교수'],
}: { name?: string; avatar?: string; bio?: string; careers?: string[] }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6">
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gray-100 text-xl text-gray-400">
          {avatar ? <img src={avatar} alt={name} className="h-full w-full rounded-full object-cover" /> : name[0]}
        </div>
        <div>
          <h4 className="font-bold text-gray-900">{name}</h4>
          <p className="mt-1 text-sm text-gray-500">{bio}</p>
        </div>
      </div>
      {careers.length > 0 && (
        <ul className="mt-4 space-y-1 border-t border-gray-100 pt-3">
          {careers.map((c, i) => (
            <li key={i} className="flex items-center gap-2 text-sm text-gray-500">
              <span className="h-1 w-1 rounded-full bg-gray-300" />
              {c}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
