import React, { useState } from 'react';
import { Memory } from '@/data/storyData';
import { useStory } from '@/contexts/StoryContext';
import MemoryModal from './MemoryModal';
import SecretStar from './SecretStar';

const SectionTitle: React.FC<{ kicker: string; title: string; sub?: string }> = ({ kicker, title, sub }) => (
  <div className="text-center mb-12">
    <p className="text-[#FFD700] tracking-[0.25em] text-xs uppercase mb-3">{kicker}</p>
    <h2 className="text-3xl sm:text-5xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">{title}</h2>
    {sub && <p className="mt-4 text-white/60 max-w-xl mx-auto font-light">{sub}</p>}
  </div>
);

const ConstellationTimeline: React.FC = () => {
  const { memories } = useStory();
  const [active, setActive] = useState<Memory | null>(null);

  return (
    <section id="constellation" className="relative py-24 px-4 max-w-6xl mx-auto">
      <SectionTitle
        kicker="Our Star Map"
        title="The Constellation of Us"
        sub="Each star is a memory we carved into the night sky. Tap one to relive the moment."
      />

      <div className="relative w-full rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-sm overflow-hidden" style={{ aspectRatio: '16 / 9' }}>
        {/* constellation connecting lines */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {memories.slice(0, -1).map((m, i) => {
            const n = memories[i + 1];
            return (
              <line
                key={m.id}
                x1={m.x} y1={m.y} x2={n.x} y2={n.y}
                stroke="rgba(168,85,247,0.45)"
                strokeWidth="0.25"
                strokeDasharray="1 1"
                className="animate-pulse"
              />
            );
          })}
        </svg>

        {memories.map((m, i) => (
          <button
            key={m.id}
            onClick={() => setActive(m)}
            aria-label={`${m.title} — ${m.date}`}
            className="absolute -translate-x-1/2 -translate-y-1/2 group"
            style={{ left: `${m.x}%`, top: `${m.y}%` }}
          >
            <span className="relative flex items-center justify-center">
              <span className="absolute w-8 h-8 rounded-full bg-purple-500/20 group-hover:bg-purple-500/40 transition-all duration-300 group-hover:scale-150" />
              <span className="relative w-3 h-3 rounded-full bg-[#FFD700] shadow-[0_0_14px_5px_rgba(255,215,0,0.6)] group-hover:scale-125 transition-transform duration-300" />
            </span>
            <span className="absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap text-[10px] sm:text-xs text-white/70 opacity-0 group-hover:opacity-100 transition-opacity">
              {m.title}
            </span>
          </button>
        ))}

        <SecretStar index={2} style={{ top: '12%', left: '50%' }} />
        <SecretStar index={3} style={{ bottom: '10%', right: '20%' }} />
      </div>

      <p className="text-center text-white/40 text-sm mt-6">Hover to glimpse the title · Click to open the memory</p>

      <MemoryModal
        open={!!active}
        onClose={() => setActive(null)}
        title={active?.title || ''}
        date={active?.date || ''}
        description={active?.description || ''}
        image={active?.image}
      />
    </section>
  );
};

export default ConstellationTimeline;
