export function InstructorProfile({ name = '강사명', bio = '강사 소개', avatar = '', courseCount = 0, studentCount = 0 }: { name?: string; bio?: string; avatar?: string; courseCount?: number; studentCount?: number }) {
  return (
    <div className="rounded-xl border border-gray-700 bg-gray-900 p-6">
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-700 text-2xl text-gray-400">
          {avatar ? <img src={avatar} alt={name} className="h-full w-full rounded-full object-cover" /> : name[0]}
        </div>
        <div>
          <h3 className="font-bold text-white">{name}</h3>
          <p className="text-sm text-gray-400">{bio}</p>
        </div>
      </div>
      <div className="mt-4 flex gap-6 text-sm text-gray-400">
        {courseCount > 0 && <span>강의 {courseCount}개</span>}
        {studentCount > 0 && <span>수강생 {studentCount.toLocaleString()}명</span>}
      </div>
    </div>
  );
}
