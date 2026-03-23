export default function AccessoriesPage() {
  return (
    <div className="p-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-stone-800">부자재</h2>
        <button className="rounded-lg bg-rose-400 px-4 py-2 text-sm font-medium text-white hover:bg-rose-500">
          + 추가
        </button>
      </div>
      <p className="mt-1 text-stone-500">보유중인 부자재를 관리하세요</p>

      <div className="mt-6 rounded-xl border border-stone-200 bg-white p-8 text-center text-stone-400">
        아직 등록된 부자재가 없습니다
      </div>
    </div>
  )
}
