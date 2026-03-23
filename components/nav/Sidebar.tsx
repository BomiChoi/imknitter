'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

const navItems = [
  { href: '/dashboard', label: '대시보드', emoji: '🏠' },
  { href: '/supplies/needles', label: '바늘', emoji: '🪡' },
  { href: '/supplies/yarn', label: '실', emoji: '🧶' },
  { href: '/supplies/accessories', label: '부자재', emoji: '📦' },
  { href: '/patterns', label: '도안', emoji: '📋' },
  { href: '/projects', label: '프로젝트', emoji: '✂️' },
  { href: '/links', label: '사이트 바로가기', emoji: '🔗' },
]

export default function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  return (
    <aside className="flex w-56 flex-col border-r border-stone-200 bg-white">
      <div className="border-b border-stone-200 px-4 py-5">
        <h1 className="text-xl font-bold text-rose-500">아임니터</h1>
        <p className="text-xs text-stone-400">나만의 뜨개 기록</p>
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {navItems.map((item) => {
          const isActive =
            item.href === '/dashboard'
              ? pathname === '/dashboard'
              : pathname.startsWith(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                isActive
                  ? 'bg-rose-50 font-medium text-rose-600'
                  : 'text-stone-600 hover:bg-stone-100'
              }`}
            >
              <span>{item.emoji}</span>
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="border-t border-stone-200 p-3">
        <button
          onClick={handleLogout}
          className="w-full rounded-lg px-3 py-2 text-left text-sm text-stone-500 hover:bg-stone-100"
        >
          로그아웃
        </button>
      </div>
    </aside>
  )
}
