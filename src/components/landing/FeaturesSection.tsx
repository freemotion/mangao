'use client';

import { FeatureCard } from './FeatureCard';

const features = [
  {
    icon: '🎨',
    title: 'かんたん作成',
    description: 'AIプロンプトで4コマ漫画を自動生成。アイデアを入力するだけで、起承転結のストーリーが完成します。',
  },
  {
    icon: '📖',
    title: '自由に公開',
    description: '公開・非公開を選んで出版。下書き保存やURL限定共有など、あなたのペースで作品を管理できます。',
  },
  {
    icon: '🌍',
    title: 'みんなと共有',
    description: 'コミュニティで作品を発見・交流。いいねやコメントで、クリエイター同士つながりましょう。',
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 px-6" style={{ background: '#f8f9fa' }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            3ステップで4コマ漫画を公開
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            誰でも簡単に4コマ漫画を作成し、コミュニティに公開できます
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <FeatureCard key={f.title} {...f} delay={i * 150} />
          ))}
        </div>
      </div>
    </section>
  );
}
