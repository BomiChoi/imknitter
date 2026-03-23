export default function ProjectsPage() {
  return (
    <div className="p-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-stone-800">프로젝트</h2>
        <button className="rounded-lg bg-rose-400 px-4 py-2 text-sm font-medium text-white hover:bg-rose-500">
          + 새 프로젝트
        </button>
      </div>
      <p className="mt-1 text-stone-500">뜨개 프로젝트 진행상황을 기록하세요</p>

      <div className="mt-4 flex gap-2">
        {['전체', '계획중', '진행중', '완성', '보류'].map((status) => (
          <button
            key={status}
            className="rounded-full border border-stone-200 bg-white px-3 py-1 text-sm text-stone-600 hover:border-rose-300 hover:text-rose-500"
          >
            {status}
          </button>
        ))}
      </div>

      <div className="mt-6 rounded-xl border border-stone-200 bg-white p-8 text-center text-stone-400">
        아직 등록된 프로젝트가 없습니다
      </div>
    </div>
  )
}
