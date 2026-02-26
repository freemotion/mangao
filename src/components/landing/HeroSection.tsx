'use client';

import Link from 'next/link';
import { MangaPreview } from './MangaPreview';

export function HeroSection() {
  const scrollToFeatures = (e: React.MouseEvent) => {
    e.preventDefault();
    document.querySelector('#features')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Background gradient */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: 'linear-gradient(135deg, #eef2ff 0%, #e0e7ff 30%, #f8f9fa 70%)',
        }}
      />

      <div className="max-w-6xl mx-auto px-6 py-20 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div className="hero-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              <span
                style={{
                  backgroundImage: 'linear-gradient(135deg, #4f46e5, #7c3aed, #6366f1)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                絵が描けなくても、
              </span>
              <br />
              <span
                style={{
                  backgroundImage: 'linear-gradient(135deg, #6366f1, #4f46e5, #7c3aed)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                漫画家になれる
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed max-w-lg">
              AIの力で4コマ漫画を簡単に作成。公開して世界にシェアしよう。出版であなたの夢を叶える場所。
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/editor"
                className="px-8 py-3.5 rounded-full text-white font-semibold text-lg transition-all duration-200 hover:shadow-lg hover:scale-105"
                style={{ background: 'linear-gradient(135deg, #6366f1, #4f46e5)' }}
              >
                無料で作成する
              </Link>
              <a
                href="#features"
                onClick={scrollToFeatures}
                className="px-8 py-3.5 rounded-full font-semibold text-lg border-2 transition-all duration-200 hover:shadow-md"
                style={{ borderColor: '#6366f1', color: '#4f46e5' }}
              >
                もっと詳しく
              </a>
            </div>
          </div>

          {/* Right: 4-panel Preview */}
          <div className="hero-fade-in-delay hidden md:block">
            <MangaPreview />
          </div>
        </div>
      </div>
    </section>
  );
}
