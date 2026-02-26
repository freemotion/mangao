import Link from 'next/link';

const columns = [
  {
    title: 'プロダクト',
    links: [
      { label: 'エディタ', href: '/editor' },
      { label: '機能紹介', href: '#features' },
      { label: '公開設定', href: '#publishing' },
    ],
  },
  {
    title: 'コミュニティ',
    links: [
      { label: '作品一覧', href: '#' },
      { label: 'ランキング', href: '#' },
      { label: 'クリエイター', href: '#' },
    ],
  },
  {
    title: '法的情報',
    links: [
      { label: '利用規約', href: '#' },
      { label: 'プライバシー', href: '#' },
      { label: '特定商取引法', href: '#' },
    ],
  },
];

export function Footer() {
  return (
    <footer style={{ background: '#1f2937' }} className="text-gray-400 py-16 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-12">
        {/* Brand */}
        <div>
          <div className="text-xl font-bold text-white mb-3">4コマ広場</div>
          <p className="text-sm leading-relaxed">
            AIの力で誰でも簡単に4コマ漫画を作成・公開できるプラットフォーム
          </p>
        </div>

        {/* Link columns */}
        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="text-sm font-semibold text-gray-300 mb-4">{col.title}</h4>
            <ul className="space-y-2">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-gray-700 text-center text-sm">
        &copy; 2026 4コマ広場. All rights reserved.
      </div>
    </footer>
  );
}
