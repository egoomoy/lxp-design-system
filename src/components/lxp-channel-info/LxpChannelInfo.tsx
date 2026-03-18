export function LxpChannelInfo({
  name = '운영자명',
  organization = '',
  avatar = '',
  email = '',
  phone = '',
}: { name?: string; organization?: string; avatar?: string; email?: string; phone?: string }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-lg text-gray-400">
          {avatar ? <img src={avatar} alt={name} className="h-full w-full rounded-full object-cover" /> : name[0]}
        </div>
        <div>
          <div className="font-medium text-gray-900">{name}</div>
          {organization && <div className="text-sm text-gray-500">{organization}</div>}
        </div>
      </div>
      {(email || phone) && (
        <div className="mt-4 space-y-1 border-t border-gray-100 pt-3 text-sm text-gray-500">
          {email && <div>이메일: {email}</div>}
          {phone && <div>전화: {phone}</div>}
        </div>
      )}
    </div>
  );
}
