import React, { useState } from 'react';
import { Planet } from '@/data/storyData';
import { useStory } from '@/contexts/StoryContext';
import MemoryModal from './MemoryModal';
import SecretStar from './SecretStar';

const MemoryGalaxy: React.FC = () => {
  const { planets } = useStory();
  const [active, setActive] = useState<Planet | null>(null);
  return (
    <section id="galaxy" className="relative py-24 px-4 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <p className="text-[#FFD700] tracking-[0.25em] text-xs uppercase mb-3">Memory Galaxy</p>
        <h2 className="text-3xl sm:text-5xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
          Planets of Our Universe
        </h2>
        <p className="mt-4 text-white/60 max-w-xl mx-auto font-light">
          Worlds we built together, each orbiting a memory. Tap a planet to land on the story.
        </p>
      </div>

      <SecretStar index={4} style={{ top: '8%', left: '8%' }} />
      <SecretStar index={5} style={{ bottom: '12%', right: '10%' }} />

      <div className="flex flex-wrap items-center justify-center gap-10 sm:gap-16">
        {planets.map((p, i) => (
          <button
            key={p.id}
            onClick={() => setActive(p)}
            aria-label={`${p.title} — ${p.date}`}
            className="group relative flex flex-col items-center"
            style={{ animation: `float ${5 + i}s ease-in-out infinite` }}
          >
            {/* orbit ring */}
            <span
              className="absolute rounded-full border border-dashed border-white/15 group-hover:border-[#FFD700]/40 transition-colors"
              style={{ width: p.size + 36, height: p.size + 36 }}
            />
            <span
              className="relative rounded-full overflow-hidden shadow-[0_0_50px_rgba(109,40,217,0.5)] group-hover:scale-105 transition-transform duration-500"
              style={{
                width: p.size,
                height: p.size,
                boxShadow: `0 0 50px ${p.color}88`,
              }}
            >
              <img
                src={p.image}
                alt={p.title}
                className="h-full w-full object-cover animate-[spinSlow_24s_linear_infinite]"
                style={{ animationDuration: `${20 + i * 4}s` }}
              />
              <span
                className="absolute inset-0 rounded-full"
                style={{ background: `radial-gradient(circle at 30% 30%, transparent 40%, ${p.color}66 100%)` }}
              />
            </span>
            <span className="mt-4 text-sm font-medium text-white/85 group-hover:text-[#FFD700] transition-colors">
              {p.title}
            </span>
          </button>
        ))}
      </div>

      <MemoryModal
        open={!!active}
        onClose={() => setActive(null)}
        title={active?.title || ''}
        date={active?.date || ''}
        description={active?.description || ''}
        image={active?.image}
        accent={active?.color}
      />
    </section>
  );
};

export default MemoryGalaxy;
