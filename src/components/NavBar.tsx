import React, { useState, useEffect } from 'react';
import { Star } from 'lucide-react';

const links = [
  { id: 'constellation', label: 'Timeline' },
  { id: 'galaxy', label: 'Galaxy' },
  { id: 'letter', label: 'Letter' },
  { id: 'counter', label: 'Counter' },
  { id: 'future', label: 'Future' },
  { id: 'wish', label: 'Wish' },
];

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
};

const NavBar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-[#050816]/70 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-2 text-white font-semibold">
          <Star className="w-5 h-5 text-[#FFD700] fill-[#FFD700]" />
          <span className="hidden sm:inline tracking-wide">Written in the Stars</span>
        </button>
        <div className="flex items-center gap-1 sm:gap-3">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => scrollTo(l.id)}
              className="text-xs sm:text-sm text-white/65 hover:text-[#FFD700] transition px-2 py-1"
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
