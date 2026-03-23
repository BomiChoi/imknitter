import { createClient } from '@/lib/supabase/server'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold text-stone-800">대시보드</h2>
      <p className="mt-1 text-stone-500">
        안녕하세요, {user?.email?.split('@')[0]}님!
      </p>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {[
          { label: '바늘', emoji: '🪡', href: '/supplies/needles' },
          { label: '실', emoji: '🧶', href: '/supplies/yarn' },
          { label: '부자재', emoji: '📦', href: '/supplies/accessories' },
          { label: '도안', emoji: '📋', href: '/patterns' },
          { label: '진행중 프로젝트', emoji: '✂️', href: '/projects' },
        ].map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="flex flex-col items-center gap-2 rounded-xl border border-stone-200 bg-white p-6 text-center hover:border-rose-200 hover:bg-rose-50 transition-colors"
          >
            <span className="text-3xl">{item.emoji}</span>
            <span className="text-sm font-medium text-stone-700">{item.label}</span>
          </a>
        ))}
      </div>
    </div>
  )
}
