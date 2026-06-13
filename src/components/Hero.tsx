import React from 'react';
import { heroImage } from '@/data/storyData';
import { useStory } from '@/contexts/StoryContext';
import { useRelationshipTime } from '@/hooks/useRelationshipTime';
import { ChevronDown, Heart } from 'lucide-react';
import SecretStar from './SecretStar';

const Stat: React.FC<{ value: number; label: string }> = ({ value, label }) => (
  <div className="flex flex-col items-center">
    <span className="text-2xl sm:text-3xl font-semibold text-[#FFD700] tabular-nums">{value}</span>
    <span className="text-[10px] sm:text-xs uppercase tracking-widest text-white/60">{label}</span>
  </div>
);

const Hero: React.FC<{ onExplore: () => void }> = ({ onExplore }) => {
  const { couple } = useStory();
  const t = useRelationshipTime(couple.anniversaryDate);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img src={heroImage} alt="Couple beneath the stars" className="h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050816]/60 via-[#050816]/40 to-[#050816]" />
      </div>

      <SecretStar index={0} style={{ top: '18%', left: '12%' }} />
      <SecretStar index={1} style={{ top: '30%', right: '14%' }} />

      <div className="relative z-10 max-w-3xl mx-auto animate-[fadeUp_1s_ease]">
        <p className="text-[#FFD700] tracking-[0.3em] text-xs sm:text-sm uppercase mb-6">
          {couple.nameOne} &nbsp;<Heart className="inline w-4 h-4 -mt-1 fill-[#FFD700]" />&nbsp; {couple.nameTwo}
        </p>
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold leading-tight bg-gradient-to-r from-white via-purple-200 to-[#FFD700] bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(109,40,217,0.5)]">
          LOVE WRITTEN<br />IN THE STARS
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-white/75 font-light italic">
          "Among billions of stars, I found my home in you."
        </p>
        <p className="mt-4 text-sm text-white/50 tracking-wide">Since {couple.displayDate}</p>

        <div className="mt-8 mx-auto max-w-xl grid grid-cols-4 gap-2 sm:gap-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md py-5 px-4">
          <Stat value={t.years} label="Years" />
          <Stat value={t.months} label="Months" />
          <Stat value={t.days} label="Days" />
          <Stat value={t.hours} label="Hours" />
        </div>

        <button
          onClick={onExplore}
          className="group mt-10 inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-semibold text-[#050816] bg-gradient-to-r from-[#FFD700] to-amber-300 shadow-[0_0_40px_rgba(255,215,0,0.4)] hover:shadow-[0_0_60px_rgba(255,215,0,0.6)] hover:scale-105 transition-all duration-300"
        >
          Explore Our Constellation
          <ChevronDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
        </button>
      </div>

      <div className="absolute bottom-8 z-10 animate-bounce text-white/40">
        <ChevronDown className="w-6 h-6" />
      </div>
    </section>
  );
};

export default Hero;
