import React from 'react';
import { StoryProvider, useStory } from '@/contexts/StoryContext';
import { SecretStarProvider } from './SecretStarContext';
import StarfieldCanvas from './StarfieldCanvas';
import NavBar from './NavBar';
import Hero from './Hero';
import ConstellationTimeline from './ConstellationTimeline';
import MemoryGalaxy from './MemoryGalaxy';
import LoveLetter from './LoveLetter';
import AnniversaryCounter from './AnniversaryCounter';
import FutureConstellation from './FutureConstellation';
import WishForm from './WishForm';
import GrandFinale from './GrandFinale';
import MusicPlayer from './MusicPlayer';
import AdminPanel from './AdminPanel';
import { Heart, Settings } from 'lucide-react';

const Footer: React.FC = () => {
  const { couple } = useStory();
  return (
    <footer className="relative py-12 px-4 text-center border-t border-white/10">
      <p className="flex items-center justify-center gap-2 text-white/70">
        {couple.nameOne} <Heart className="w-4 h-4 text-[#FFD700] fill-[#FFD700]" /> {couple.nameTwo}
      </p>
      <p className="mt-2 text-sm text-white/40">Love Written in the Stars · Since {couple.displayDate}</p>
      <p className="mt-1 text-xs text-white/25">Find all 12 secret stars hidden among the sections.</p>
    </footer>
  );
};

const EditButton: React.FC = () => {
  const { setEditMode } = useStory();
  return (
    <button
      onClick={() => setEditMode(true)}
      aria-label="Edit your story"
      className="fixed bottom-5 left-5 z-50 flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] backdrop-blur-xl px-4 py-3 text-sm text-white/80 shadow-[0_0_30px_rgba(109,40,217,0.4)] hover:text-[#FFD700] hover:scale-105 transition"
    >
      <Settings className="w-4 h-4" />
      <span className="hidden sm:inline">Customize</span>
    </button>
  );
};

const Content: React.FC = () => {
  const scrollToTimeline = () => {
    document.getElementById('constellation')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <SecretStarProvider>
      <main className="relative min-h-screen bg-[#050816] text-[#F8FAFC] overflow-x-hidden selection:bg-[#6D28D9]/40">
        <StarfieldCanvas />
        <div className="relative" style={{ zIndex: 1 }}>
          <NavBar />
          <Hero onExplore={scrollToTimeline} />
          <ConstellationTimeline />
          <MemoryGalaxy />
          <LoveLetter />
          <AnniversaryCounter />
          <FutureConstellation />
          <WishForm />
          <GrandFinale />
          <Footer />
        </div>
        <MusicPlayer />
        <EditButton />
        <AdminPanel />
      </main>
    </SecretStarProvider>
  );
};

const AppLayout: React.FC = () => (
  <StoryProvider>
    <Content />
  </StoryProvider>
);

export default AppLayout;
