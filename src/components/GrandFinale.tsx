import React, { useRef, useEffect, useState } from 'react';

interface P {
  sx: number; sy: number; // start (random)
  tx: number; ty: number; // target (heart)
  x: number; y: number;
  size: number;
}

const GrandFinale: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [assembled, setAssembled] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (e) => { if (e[0].isIntersecting) setRevealed(true); },
      { threshold: 0.4 }
    );
    if (wrapRef.current) obs.observe(wrapRef.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!revealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = (canvas.width = canvas.offsetWidth);
    let h = (canvas.height = canvas.offsetHeight);
    const cx = w / 2;
    const cy = h / 2;
    const scale = Math.min(w, h) / 36;

    const pts: P[] = [];
    for (let a = 0; a < Math.PI * 2; a += 0.07) {
      const hx = 16 * Math.pow(Math.sin(a), 3);
      const hy = 13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a);
      pts.push({
        sx: Math.random() * w,
        sy: Math.random() * h,
        tx: cx + hx * scale,
        ty: cy - hy * scale,
        x: Math.random() * w,
        y: Math.random() * h,
        size: Math.random() * 1.5 + 1,
      });
    }

    let t = 0;
    let raf = 0;
    const draw = () => {
      t += 0.012;
      const prog = Math.min(1, t);
      const ease = 1 - Math.pow(1 - prog, 3);
      ctx.clearRect(0, 0, w, h);
      pts.forEach((p, i) => {
        p.x = p.sx + (p.tx - p.sx) * ease;
        p.y = p.sy + (p.ty - p.sy) * ease;
        const pulse = 0.7 + 0.3 * Math.sin(t * 2 + i);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,215,0,${0.5 + 0.5 * pulse})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = 'rgba(255,80,140,0.8)';
        ctx.fill();
      });
      if (prog >= 1 && !assembled) setAssembled(true);
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    const onResize = () => {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', onResize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); };
  }, [revealed, assembled]);

  return (
    <section id="finale" ref={wrapRef} className="relative py-28 px-4 text-center overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" aria-hidden="true" />
      <div className={`relative z-10 max-w-2xl mx-auto transition-all duration-1000 ${assembled ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
        <h2 className="text-4xl sm:text-6xl font-bold bg-gradient-to-r from-[#FFD700] via-pink-300 to-purple-300 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(255,215,0,0.4)]">
          Forever Written In The Stars
        </h2>
        <p className="mt-8 text-lg sm:text-xl text-white/80 font-light italic leading-relaxed">
          "No matter how vast the universe becomes, my favorite place will always be beside you."
        </p>
      </div>
    </section>
  );
};

export default GrandFinale;
