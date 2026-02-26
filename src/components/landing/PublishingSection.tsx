'use client';

import { useScrollReveal } from '@/lib/useScrollReveal';

const options = [
  {
    title: '非公開',
    icon: '🔒',
    description: '自分だけの作品として保存',
    features: ['自分だけ閲覧可能', '下書きとして保存', 'URL限定で共有'],
    accent: '#6b7280',
    bg: '#f9fafb',
    border: '#e5e7eb',
  },
  {
    title: '公開',
    icon: '🌐',
    badge: 'おすすめ',
    description: 'コミュニティに作品を公開',
    features: ['コミュニティに公開', '検索で発見される', 'いいね・コメント', 'ランキング参加'],
    accent: '#4f46e5',
    bg: '#eef2ff',
    border: '#c7d2fe',
  },
];

export function PublishingSection() {
  const { ref, isVisible } = useScrollReveal(0.15);

  return (
    <section id="publishing" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            公開設定を選べる
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            作品の公開範囲をコントロール。あなたのスタイルに合わせて選びましょう
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {options.map((opt, i) => (
            <div
              key={opt.title}
              className="rounded-2xl p-8 relative transition-shadow duration-300 hover:shadow-lg"
              style={{
                backgroundColor: opt.bg,
                border: `2px solid ${opt.border}`,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: `opacity 0.6s ease ${i * 200}ms, transform 0.6s ease ${i * 200}ms, box-shadow 0.3s ease`,
              }}
            >
              {opt.badge && (
                <span
                  className="absolute -top-3 right-6 px-3 py-1 rounded-full text-xs font-bold text-white"
                  style={{ background: 'linear-gradient(135deg, #6366f1, #4f46e5)' }}
                >
                  {opt.badge}
                </span>
              )}
              <div className="text-3xl mb-3">{opt.icon}</div>
              <h3 className="text-2xl font-bold mb-2" style={{ color: opt.accent }}>
                {opt.title}
              </h3>
              <p className="text-gray-600 mb-6">{opt.description}</p>
              <ul className="space-y-3">
                {opt.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-gray-700">
                    <span
                      className="w-5 h-5 rounded-full flex items-center justify-center text-white text-xs flex-shrink-0"
                      style={{ backgroundColor: opt.accent }}
                    >
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
