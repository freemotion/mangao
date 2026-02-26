'use client';

import Link from 'next/link';
import { useScrollReveal } from '@/lib/useScrollReveal';

export function CTASection() {
  const { ref, isVisible } = useScrollReveal(0.2);

  return (
    <section className="py-24 px-6" style={{ background: '#f8f9fa' }}>
      <div
        ref={ref}
        className="max-w-3xl mx-auto text-center"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.6s ease, transform 0.6s ease',
        }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          あなたも今日から漫画家デビュー
        </h2>
        <p className="text-gray-600 text-lg mb-8">
          無料・登録不要・ブラウザだけで完結。絵が描けなくても大丈夫。
        </p>
        <Link
          href="/editor"
          className="inline-block px-10 py-4 rounded-full text-white font-bold text-lg transition-all duration-200 hover:shadow-xl hover:scale-105"
          style={{ background: 'linear-gradient(135deg, #6366f1, #4f46e5)' }}
        >
          無料で作成する
        </Link>
      </div>
    </section>
  );
}
