import React, { useState } from 'react';
import { useStory } from '@/contexts/StoryContext';
import { fileToResizedDataURL } from '@/lib/imageUtils';
import { X, Upload, RotateCcw, Heart, Star, Sparkles, User } from 'lucide-react';

const tabs = [
  { id: 'couple', label: 'Couple', icon: User },
  { id: 'memories', label: 'Memories', icon: Star },
  { id: 'planets', label: 'Planets', icon: Heart },
  { id: 'dreams', label: 'Dreams', icon: Sparkles },
] as const;

type Tab = (typeof tabs)[number]['id'];

const Field: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <label className="block mb-3">
    <span className="block text-xs uppercase tracking-wide text-white/50 mb-1">{label}</span>
    {children}
  </label>
);

const inputCls =
  'w-full rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-sm text-white placeholder-white/40 focus:border-[#FFD700]/50 focus:outline-none';

const ImageUpload: React.FC<{ value?: string; onChange: (url: string) => void; label?: string }> = ({
  value,
  onChange,
  label = 'Photo',
}) => {
  const [busy, setBusy] = useState(false);
  const handle = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setBusy(true);
    try {
      const url = await fileToResizedDataURL(f);
      onChange(url);
    } finally {
      setBusy(false);
    }
  };
  return (
    <Field label={label}>
      <div className="flex items-center gap-3">
        {value && <img src={value} alt="preview" className="w-14 h-14 rounded-lg object-cover border border-white/10" />}
        <label className="inline-flex items-center gap-2 cursor-pointer rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white/80 hover:border-[#FFD700]/50">
          <Upload className="w-3.5 h-3.5" />
          {busy ? 'Uploading...' : 'Upload'}
          <input type="file" accept="image/*" onChange={handle} className="hidden" />
        </label>
      </div>
    </Field>
  );
};

const AdminPanel: React.FC = () => {
  const story = useStory();
  const [tab, setTab] = useState<Tab>('couple');

  if (!story.editMode) return null;

  return (
    <div className="fixed inset-0 z-[80] flex justify-end bg-black/60 backdrop-blur-sm" onClick={() => story.setEditMode(false)}>
      <aside
        className="h-full w-full max-w-md bg-gradient-to-b from-[#160f33] to-[#050816] border-l border-white/10 shadow-2xl flex flex-col animate-[slideIn_0.3s_ease]"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <Star className="w-5 h-5 text-[#FFD700] fill-[#FFD700]" /> Edit Your Story
          </h2>
          <button onClick={() => story.setEditMode(false)} aria-label="Close editor" className="text-white/60 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </header>

        <div className="flex border-b border-white/10">
          {tabs.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex-1 flex flex-col items-center gap-1 py-3 text-[11px] transition ${
                  tab === t.id ? 'text-[#FFD700] border-b-2 border-[#FFD700]' : 'text-white/50 hover:text-white/80'
                }`}
              >
                <Icon className="w-4 h-4" />
                {t.label}
              </button>
            );
          })}
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          {tab === 'couple' && (
            <div>
              <Field label="First Name">
                <input className={inputCls} value={story.couple.nameOne} onChange={(e) => story.updateCouple({ nameOne: e.target.value })} />
              </Field>
              <Field label="Second Name">
                <input className={inputCls} value={story.couple.nameTwo} onChange={(e) => story.updateCouple({ nameTwo: e.target.value })} />
              </Field>
              <Field label="Anniversary Date & Time">
                <input
                  type="datetime-local"
                  className={inputCls}
                  value={story.couple.anniversaryDate.slice(0, 16)}
                  onChange={(e) => story.updateCouple({ anniversaryDate: e.target.value })}
                />
              </Field>
              <p className="text-xs text-white/40 mt-1">Shows as: {story.couple.displayDate}</p>
            </div>
          )}

          {tab === 'memories' &&
            story.memories.map((m) => (
              <div key={m.id} className="mb-5 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <Field label="Title">
                  <input className={inputCls} value={m.title} onChange={(e) => story.updateMemory(m.id, { title: e.target.value })} />
                </Field>
                <Field label="Date">
                  <input className={inputCls} value={m.date} onChange={(e) => story.updateMemory(m.id, { date: e.target.value })} />
                </Field>
                <Field label="Description">
                  <textarea className={inputCls} rows={3} value={m.description} onChange={(e) => story.updateMemory(m.id, { description: e.target.value })} />
                </Field>
                <ImageUpload value={m.image} onChange={(url) => story.updateMemory(m.id, { image: url })} />
              </div>
            ))}

          {tab === 'planets' &&
            story.planets.map((p) => (
              <div key={p.id} className="mb-5 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <Field label="Title">
                  <input className={inputCls} value={p.title} onChange={(e) => story.updatePlanet(p.id, { title: e.target.value })} />
                </Field>
                <Field label="Date">
                  <input className={inputCls} value={p.date} onChange={(e) => story.updatePlanet(p.id, { date: e.target.value })} />
                </Field>
                <Field label="Description">
                  <textarea className={inputCls} rows={3} value={p.description} onChange={(e) => story.updatePlanet(p.id, { description: e.target.value })} />
                </Field>
                <ImageUpload value={p.image} onChange={(url) => story.updatePlanet(p.id, { image: url })} />
              </div>
            ))}

          {tab === 'dreams' &&
            story.dreams.map((d) => (
              <div key={d.id} className="mb-5 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <Field label="Dream Title">
                  <input className={inputCls} value={d.title} onChange={(e) => story.updateDream(d.id, { title: e.target.value })} />
                </Field>
                <Field label="Description">
                  <textarea className={inputCls} rows={3} value={d.description} onChange={(e) => story.updateDream(d.id, { description: e.target.value })} />
                </Field>
              </div>
            ))}
        </div>

        <footer className="px-5 py-4 border-t border-white/10 flex items-center justify-between">
          <button
            onClick={() => {
              if (confirm('Reset everything to the original demo story?')) story.resetAll();
            }}
            className="inline-flex items-center gap-1.5 text-xs text-white/50 hover:text-pink-400"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
          <button
            onClick={() => story.setEditMode(false)}
            className="rounded-lg px-5 py-2 text-sm font-semibold text-[#050816] bg-gradient-to-r from-[#FFD700] to-amber-300 hover:scale-105 transition"
          >
            Done · Saved
          </button>
        </footer>
      </aside>
    </div>
  );
};

export default AdminPanel;
