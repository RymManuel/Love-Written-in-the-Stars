import React, { useState, useEffect, useRef } from 'react';
import { loveLetterText } from '@/data/storyData';
import { Feather } from 'lucide-react';
import SecretStar from './SecretStar';

const LoveLetter: React.FC = () => {
  const [typed, setTyped] = useState('');
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setStarted(true);
      },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setTyped(loveLetterText.slice(0, i));
      if (i >= loveLetterText.length) clearInterval(id);
    }, 22);
    return () => clearInterval(id);
  }, [started]);

  const done = typed.length >= loveLetterText.length;

  return (
    <section id="letter" ref={ref} className="relative py-24 px-4 max-w-3xl mx-auto">
      <SecretStar index={6} style={{ top: '6%', right: '6%' }} />
      <SecretStar index={7} style={{ bottom: '8%', left: '4%' }} />

      <div className="text-center mb-10">
        <p className="text-[#FFD700] tracking-[0.25em] text-xs uppercase mb-3">A Letter Among the Stars</p>
        <h2 className="text-3xl sm:text-5xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
          Words I'll Never Stop Writing
        </h2>
      </div>

      <div className="relative rounded-3xl border border-white/15 bg-white/[0.04] backdrop-blur-xl p-8 sm:p-12 shadow-[0_0_60px_rgba(109,40,217,0.25)]">
        <Feather className="w-8 h-8 text-[#FFD700] mb-6" />
        <p className="whitespace-pre-line text-[#F8FAFC] text-lg leading-relaxed font-light min-h-[280px]">
          {typed}
          {!done && <span className="inline-block w-[2px] h-5 bg-[#FFD700] ml-0.5 align-middle animate-pulse" />}
        </p>
        {done && (
          <div className="mt-2 flex gap-1 animate-[fadeIn_0.6s_ease]">
            {Array.from({ length: 14 }).map((_, i) => (
              <span
                key={i}
                className="w-1 h-1 rounded-full bg-[#FFD700]"
                style={{ animation: `twinkle ${1 + (i % 3) * 0.4}s ease-in-out infinite`, opacity: 0.6 }}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default LoveLetter;
