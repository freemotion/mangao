'use client';

const panels = [
  { label: '起', color: '#eef2ff', borderColor: '#c7d2fe' },
  { label: '承', color: '#e0e7ff', borderColor: '#a5b4fc' },
  { label: '転', color: '#c7d2fe', borderColor: '#818cf8' },
  { label: '結', color: '#a5b4fc', borderColor: '#6366f1' },
];

export function MangaPreview() {
  return (
    <div className="relative w-full max-w-[320px] mx-auto">
      <div className="bg-white rounded-2xl shadow-xl p-4 space-y-3 border border-gray-100">
        {panels.map((panel, i) => (
          <div
            key={panel.label}
            className="rounded-lg flex items-center justify-center aspect-[4/3] manga-panel-reveal"
            style={{
              backgroundColor: panel.color,
              border: `2px solid ${panel.borderColor}`,
              animationDelay: `${0.3 + i * 0.2}s`,
            }}
          >
            <span className="text-2xl font-bold" style={{ color: '#4338ca' }}>
              {panel.label}
            </span>
          </div>
        ))}
      </div>
      {/* Decorative elements */}
      <div
        className="absolute -top-4 -right-4 w-20 h-20 rounded-full opacity-20"
        style={{ background: 'linear-gradient(135deg, #6366f1, #a78bfa)' }}
      />
      <div
        className="absolute -bottom-6 -left-6 w-28 h-28 rounded-full opacity-10"
        style={{ background: 'linear-gradient(135deg, #6366f1, #a78bfa)' }}
      />
    </div>
  );
}
