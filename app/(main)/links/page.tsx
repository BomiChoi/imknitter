const defaultLinks = [
  { name: '라베리', url: 'https://www.ravelry.com', description: '뜨개 패턴 & 커뮤니티' },
  { name: '위즈코바', url: 'https://wizknit.com', description: '뜨개용품 쇼핑몰' },
  { name: '실과바늘', url: 'https://www.silgwa.com', description: '뜨개용품 쇼핑몰' },
]

export default function LinksPage() {
  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold text-stone-800">사이트 바로가기</h2>
      <p className="mt-1 text-stone-500">자주 방문하는 뜨개 사이트 모음</p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {defaultLinks.map((link) => (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col gap-1 rounded-xl border border-stone-200 bg-white p-4 hover:border-rose-200 hover:bg-rose-50 transition-colors"
          >
            <span className="font-medium text-stone-800">{link.name}</span>
            <span className="text-sm text-stone-500">{link.description}</span>
            <span className="mt-1 text-xs text-rose-400">{link.url}</span>
          </a>
        ))}
      </div>
    </div>
  )
}
