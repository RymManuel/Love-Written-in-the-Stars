import React, { useEffect } from 'react';
import { X, Calendar } from 'lucide-react';

interface Props {
  open: boolean;
  onClose: () => void;
  title: string;
  date: string;
  description: string;
  image?: string;
  accent?: string;
}

const MemoryModal: React.FC<Props> = ({ open, onClose, title, date, description, image, accent = '#6D28D9' }) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-[fadeIn_0.3s_ease]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#160f33]/95 to-[#050816]/95 backdrop-blur-xl shadow-[0_0_70px_rgba(109,40,217,0.35)] animate-[scaleIn_0.35s_cubic-bezier(0.4,0,0.2,1)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 z-10 rounded-full bg-black/40 p-2 text-white/80 hover:text-white hover:bg-black/60 transition"
        >
          <X className="w-5 h-5" />
        </button>
        {image && (
          <div className="relative h-60 w-full overflow-hidden">
            <img src={image} alt={title} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-transparent to-transparent" />
          </div>
        )}
        <div className="p-7">
          <div
            className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium mb-3"
            style={{ background: `${accent}33`, color: '#FFD700' }}
          >
            <Calendar className="w-3.5 h-3.5" />
            {date}
          </div>
          <h3 className="text-2xl font-semibold text-[#F8FAFC] mb-3">{title}</h3>
          <p className="text-white/75 leading-relaxed font-light">{description}</p>
        </div>
      </div>
    </div>
  );
};

export default MemoryModal;
