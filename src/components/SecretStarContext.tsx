import React, { createContext, useContext, useState, useCallback } from 'react';
import { secretMessages } from '@/data/storyData';
import { X, Sparkles } from 'lucide-react';

interface SecretCtx {
  found: number;
  total: number;
  reveal: (index: number) => void;
  isFound: (index: number) => boolean;
}

const Ctx = createContext<SecretCtx | null>(null);

export const useSecretStars = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error('useSecretStars must be used within SecretStarProvider');
  return c;
};

export const SecretStarProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [foundSet, setFoundSet] = useState<Set<number>>(new Set());
  const [active, setActive] = useState<number | null>(null);

  const reveal = useCallback((index: number) => {
    setFoundSet((prev) => {
      const next = new Set(prev);
      next.add(index);
      return next;
    });
    setActive(index);
  }, []);

  const isFound = useCallback((index: number) => foundSet.has(index), [foundSet]);

  return (
    <Ctx.Provider value={{ found: foundSet.size, total: secretMessages.length, reveal, isFound }}>
      {children}

      {/* Discovery tracker */}
      <div className="fixed top-4 left-4 z-40 flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-md border border-yellow-300/30 text-[#FFD700] text-sm shadow-lg">
        <Sparkles className="w-4 h-4" />
        <span className="font-medium">{foundSet.size}/{secretMessages.length} Secret Stars</span>
      </div>

      {/* Reveal modal */}
      {active !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-[fadeIn_0.3s_ease]"
          onClick={() => setActive(null)}
        >
          <div
            className="relative max-w-md w-full rounded-3xl p-8 text-center border border-yellow-300/30 bg-gradient-to-br from-[#1a103a]/90 to-[#050816]/95 backdrop-blur-xl shadow-[0_0_60px_rgba(255,215,0,0.2)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActive(null)}
              aria-label="Close"
              className="absolute top-4 right-4 text-white/60 hover:text-white transition"
            >
              <X className="w-5 h-5" />
            </button>
            <Sparkles className="w-10 h-10 mx-auto text-[#FFD700] mb-4 animate-pulse" />
            <h3 className="text-[#FFD700] tracking-widest text-xs uppercase mb-3">A Secret Star</h3>
            <p className="text-[#F8FAFC] text-xl leading-relaxed font-light italic">
              "{secretMessages[active]}"
            </p>
          </div>
        </div>
      )}
    </Ctx.Provider>
  );
};
