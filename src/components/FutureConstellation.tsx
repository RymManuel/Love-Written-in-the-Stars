import React, { useState } from 'react';
import { Dream } from '@/data/storyData';
import { useStory } from '@/contexts/StoryContext';
import { X, Sparkles } from 'lucide-react';
import SecretStar from './SecretStar';

const FutureConstellation: React.FC = () => {
  const { dreams } = useStory();
  const [active, setActive] = useState<Dream | null>(null);
  const [discovered, setDiscovered] = useState<Set<string>>(new Set());

  const open = (d: Dream) => {
    setDiscovered((p) => new Set(p).add(d.id));
    setActive(d);
  };

  return (
    <section id="future" className="relative py-24 px-4 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <p className="text-[#FFD700] tracking-[0.25em] text-xs uppercase mb-3">Yet to Be Written</p>
        <h2 className="text-3xl sm:text-5xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
          Our Future Constellation
        </h2>
        <p className="mt-4 text-white/60 max-w-xl mx-auto font-light">
          Undiscovered stars waiting for us. Tap one to light up a dream we'll chase together.
        </p>
      </div>

      <SecretStar index={8} style={{ top: '8%', left: '6%' }} />
      <SecretStar index={9} style={{ bottom: '6%', right: '8%' }} />

      <div className="relative w-full rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-sm" style={{ aspectRatio: '16 / 9' }}>
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {dreams.slice(0, -1).map((d, i) => {
            const n = dreams[i + 1];
            const lit = discovered.has(d.id) && discovered.has(n.id);
            return (
              <line
                key={d.id}
                x1={d.x} y1={d.y} x2={n.x} y2={n.y}
                stroke={lit ? 'rgba(255,215,0,0.5)' : 'rgba(168,85,247,0.15)'}
                strokeWidth="0.2"
                strokeDasharray="1 1"
              />
            );
          })}
        </svg>

        {dreams.map((d) => {
          const found = discovered.has(d.id);
          return (
            <button
              key={d.id}
              onClick={() => open(d)}
              aria-label={d.title}
              className="absolute -translate-x-1/2 -translate-y-1/2 group"
              style={{ left: `${d.x}%`, top: `${d.y}%` }}
            >
              <span
                className={`block rounded-full transition-all duration-500 ${
                  found
                    ? 'w-3.5 h-3.5 bg-[#FFD700] shadow-[0_0_18px_6px_rgba(255,215,0,0.7)]'
                    : 'w-2.5 h-2.5 bg-white/30 group-hover:bg-white/60 group-hover:scale-125 shadow-[0_0_6px_2px_rgba(255,255,255,0.2)]'
                }`}
              />
              <span className="absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap text-[10px] sm:text-xs text-white/60 opacity-0 group-hover:opacity-100 transition">
                {found ? d.title : '???'}
              </span>
            </button>
          );
        })}
      </div>

      {active && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-[fadeIn_0.3s_ease]" onClick={() => setActive(null)}>
          <div
            className="relative max-w-md w-full rounded-3xl p-8 text-center border border-yellow-300/30 bg-gradient-to-br from-[#160f33]/95 to-[#050816]/95 backdrop-blur-xl shadow-[0_0_60px_rgba(255,215,0,0.25)] animate-[scaleIn_0.35s_ease]"
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={() => setActive(null)} aria-label="Close" className="absolute top-4 right-4 text-white/60 hover:text-white">
              <X className="w-5 h-5" />
            </button>
            <Sparkles className="w-10 h-10 mx-auto text-[#FFD700] mb-4" />
            <h3 className="text-2xl font-semibold text-[#F8FAFC] mb-3">{active.title}</h3>
            <p className="text-white/75 leading-relaxed font-light">{active.description}</p>
          </div>
        </div>
      )}
    </section>
  );
};

export default FutureConstellation;
