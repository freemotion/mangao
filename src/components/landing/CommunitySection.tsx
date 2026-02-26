'use client';

import { useScrollReveal } from '@/lib/useScrollReveal';
import { AnimatedCounter } from './AnimatedCounter';

const stats = [
  { label: '作品', target: 10000, suffix: '+' },
  { label: 'クリエイター', target: 5000, suffix: '+' },
  { label: 'いいね', target: 50000, suffix: '+' },
];

const communityFeatures = [
  { icon: '📚', title: '閲覧', description: '多彩な4コマ漫画をいつでも楽しめる' },
  { icon: '🔍', title: '発見', description: 'ジャンル・タグで好みの作品を見つける' },
  { icon: '💬', title: '交流', description: 'いいね・コメントでクリエイターとつながる' },
];

export function CommunitySection() {
  const { ref, isVisible } = useScrollReveal(0.15);

  return (
    <section id="community" className="py-24 px-6 text-white relative overflow-hidden">
      <div
        className="absolute inset-0 -z-10"
        style={{ background: 'linear-gradient(135deg, #4338ca, #4f46e5, #6366f1)' }}
      />

      <div className="max-w-6xl mx-auto" ref={ref}>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            活発なコミュニティ
          </h2>
          <p className="text-indigo-200 text-lg max-w-2xl mx-auto">
            たくさんのクリエイターが集まる4コマ広場で、あなたの作品を届けよう
          </p>
        </div>

        {/* Stats bar */}
        <div
          className="grid grid-cols-3 gap-4 mb-16 p-6 rounded-2xl max-w-3xl mx-auto"
          style={{
            background: 'rgba(255,255,255,0.1)',
            backdropFilter: 'blur(8px)',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 0.6s ease, transform 0.6s ease',
          }}
        >
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-3xl md:text-4xl font-extrabold mb-1">
                <AnimatedCounter target={s.target} suffix={s.suffix} />
              </div>
              <div className="text-sm text-indigo-200">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Community features */}
        <div className="grid md:grid-cols-3 gap-8">
          {communityFeatures.map((f, i) => (
            <div
              key={f.title}
              className="text-center p-6 rounded-2xl"
              style={{
                background: 'rgba(255,255,255,0.08)',
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: `opacity 0.6s ease ${200 + i * 150}ms, transform 0.6s ease ${200 + i * 150}ms`,
              }}
            >
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="text-xl font-bold mb-2">{f.title}</h3>
              <p className="text-indigo-200">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
