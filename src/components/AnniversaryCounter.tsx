import React from 'react';
import { useStory } from '@/contexts/StoryContext';
import { useRelationshipTime } from '@/hooks/useRelationshipTime';
import { Clock } from 'lucide-react';

const totalHours = (totalDays: number, hours: number) => totalDays * 24 + hours;

const Card: React.FC<{ value: number; label: string }> = ({ value, label }) => (
  <div className="flex flex-col items-center rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-md px-4 py-8 shadow-[0_0_30px_rgba(109,40,217,0.2)] hover:border-[#FFD700]/40 transition-colors">
    <span className="text-3xl sm:text-5xl font-bold text-[#FFD700] tabular-nums">{value.toLocaleString()}</span>
    <span className="mt-2 text-xs sm:text-sm uppercase tracking-widest text-white/60">{label}</span>
  </div>
);

const AnniversaryCounter: React.FC = () => {
  const { couple } = useStory();
  const t = useRelationshipTime(couple.anniversaryDate);

  return (
    <section id="counter" className="relative py-24 px-4 max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <Clock className="w-8 h-8 mx-auto text-[#FFD700] mb-4" />
        <p className="text-[#FFD700] tracking-[0.25em] text-xs uppercase mb-3">Time Together</p>
        <h2 className="text-3xl sm:text-5xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
          Every Second Counts
        </h2>
        <p className="mt-4 text-white/60 font-light">Loving you in real time, and forever beyond it.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <Card value={t.years} label="Years Together" />
        <Card value={t.years * 12 + t.months} label="Months Together" />
        <Card value={t.totalDays} label="Days Together" />
        <Card value={totalHours(t.totalDays, t.hours)} label="Hours Together" />
      </div>

      <p className="text-center text-white/40 text-sm mt-8 tabular-nums">
        And counting · {String(t.minutes).padStart(2, '0')}m {String(t.seconds).padStart(2, '0')}s
      </p>
    </section>
  );
};

export default AnniversaryCounter;
