import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  couple as defaultCouple,
  memories as defaultMemories,
  planets as defaultPlanets,
  dreams as defaultDreams,
  Memory,
  Planet,
  Dream,
} from '@/data/storyData';

interface CoupleInfo {
  nameOne: string;
  nameTwo: string;
  anniversaryDate: string; // ISO datetime
  displayDate: string;
}

interface StoryState {
  couple: CoupleInfo;
  memories: Memory[];
  planets: Planet[];
  dreams: Dream[];
}

interface StoryCtx extends StoryState {
  editMode: boolean;
  setEditMode: (v: boolean) => void;
  updateCouple: (patch: Partial<CoupleInfo>) => void;
  updateMemory: (id: string, patch: Partial<Memory>) => void;
  updatePlanet: (id: string, patch: Partial<Planet>) => void;
  updateDream: (id: string, patch: Partial<Dream>) => void;
  resetAll: () => void;
}

const STORAGE_KEY = 'love-stars-story-v1';

const Ctx = createContext<StoryCtx | null>(null);

export const useStory = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error('useStory must be used within StoryProvider');
  return c;
};

const fmtDisplay = (iso: string): string => {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
};

const initialState = (): StoryState => ({
  couple: { ...defaultCouple },
  memories: defaultMemories.map((m) => ({ ...m })),
  planets: defaultPlanets.map((p) => ({ ...p })),
  dreams: defaultDreams.map((d) => ({ ...d })),
});

const loadState = (): StoryState => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialState();
    const parsed = JSON.parse(raw) as Partial<StoryState>;
    const base = initialState();
    // merge so new fields/positions from defaults are preserved
    return {
      couple: { ...base.couple, ...parsed.couple },
      memories: base.memories.map((m) => {
        const saved = parsed.memories?.find((x) => x.id === m.id);
        return saved ? { ...m, ...saved } : m;
      }),
      planets: base.planets.map((p) => {
        const saved = parsed.planets?.find((x) => x.id === p.id);
        return saved ? { ...p, ...saved } : p;
      }),
      dreams: base.dreams.map((d) => {
        const saved = parsed.dreams?.find((x) => x.id === d.id);
        return saved ? { ...d, ...saved } : d;
      }),
    };
  } catch {
    return initialState();
  }
};

export const StoryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<StoryState>(loadState);
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // localStorage may be full (large base64 images); fail silently
    }
  }, [state]);

  const updateCouple = useCallback((patch: Partial<CoupleInfo>) => {
    setState((s) => {
      const couple = { ...s.couple, ...patch };
      if (patch.anniversaryDate) couple.displayDate = fmtDisplay(patch.anniversaryDate);
      return { ...s, couple };
    });
  }, []);

  const updateMemory = useCallback((id: string, patch: Partial<Memory>) => {
    setState((s) => ({ ...s, memories: s.memories.map((m) => (m.id === id ? { ...m, ...patch } : m)) }));
  }, []);

  const updatePlanet = useCallback((id: string, patch: Partial<Planet>) => {
    setState((s) => ({ ...s, planets: s.planets.map((p) => (p.id === id ? { ...p, ...patch } : p)) }));
  }, []);

  const updateDream = useCallback((id: string, patch: Partial<Dream>) => {
    setState((s) => ({ ...s, dreams: s.dreams.map((d) => (d.id === id ? { ...d, ...patch } : d)) }));
  }, []);

  const resetAll = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState(initialState());
  }, []);

  return (
    <Ctx.Provider
      value={{
        ...state,
        editMode,
        setEditMode,
        updateCouple,
        updateMemory,
        updatePlanet,
        updateDream,
        resetAll,
      }}
    >
      {children}
    </Ctx.Provider>
  );
};
