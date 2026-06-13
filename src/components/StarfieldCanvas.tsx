import React, { useRef, useEffect } from 'react';

interface Star {
  x: number;
  y: number;
  z: number; // depth for parallax
  r: number;
  baseAlpha: number;
  twinkle: number;
}

interface Shooting {
  x: number;
  y: number;
  len: number;
  speed: number;
  angle: number;
  life: number;
}

// Full-screen animated galaxy: parallax stars, nebula glow, shooting stars,
// and mouse-responsive particles.
const StarfieldCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: 0, y: 0, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const stars: Star[] = [];
    const count = Math.min(420, Math.floor((w * h) / 4000));
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        z: Math.random() * 1 + 0.2,
        r: Math.random() * 1.6 + 0.3,
        baseAlpha: Math.random() * 0.6 + 0.3,
        twinkle: Math.random() * Math.PI * 2,
      });
    }

    const shooting: Shooting[] = [];
    const spawnShooting = () => {
      shooting.push({
        x: Math.random() * w * 0.8,
        y: Math.random() * h * 0.4,
        len: Math.random() * 150 + 80,
        speed: Math.random() * 6 + 6,
        angle: Math.PI / 5 + (Math.random() * 0.3 - 0.15),
        life: 1,
      });
    };

    const nebulae = [
      { x: 0.2, y: 0.3, color: 'rgba(109,40,217,0.18)', r: 0.5 },
      { x: 0.8, y: 0.6, color: 'rgba(168,85,247,0.14)', r: 0.45 },
      { x: 0.55, y: 0.15, color: 'rgba(255,215,0,0.05)', r: 0.35 },
    ];

    let raf = 0;
    let t = 0;
    let lastShoot = 0;

    const draw = (now: number) => {
      t += 0.015;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#050816';
      ctx.fillRect(0, 0, w, h);

      // nebula glows
      nebulae.forEach((n, i) => {
        const cx = n.x * w + Math.sin(t * 0.2 + i) * 30;
        const cy = n.y * h + Math.cos(t * 0.15 + i) * 30;
        const grd = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * n.r);
        grd.addColorStop(0, n.color);
        grd.addColorStop(1, 'rgba(5,8,22,0)');
        ctx.fillStyle = grd;
        ctx.fillRect(0, 0, w, h);
      });

      // stars
      stars.forEach((s) => {
        s.twinkle += 0.03;
        let px = s.x;
        let py = s.y;
        if (mouse.current.active) {
          px += (mouse.current.x - w / 2) * 0.01 * s.z;
          py += (mouse.current.y - h / 2) * 0.01 * s.z;
        }
        const alpha = s.baseAlpha * (0.6 + 0.4 * Math.sin(s.twinkle));
        ctx.beginPath();
        ctx.arc(px, py, s.r * s.z, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(248,250,252,${alpha})`;
        ctx.shadowBlur = 6;
        ctx.shadowColor = 'rgba(168,85,247,0.6)';
        ctx.fill();
      });
      ctx.shadowBlur = 0;

      // shooting stars
      if (now - lastShoot > 2200 && shooting.length < 3) {
        if (Math.random() > 0.4) spawnShooting();
        lastShoot = now;
      }
      for (let i = shooting.length - 1; i >= 0; i--) {
        const sh = shooting[i];
        sh.x += Math.cos(sh.angle) * sh.speed;
        sh.y += Math.sin(sh.angle) * sh.speed;
        sh.life -= 0.012;
        const tx = sh.x - Math.cos(sh.angle) * sh.len;
        const ty = sh.y - Math.sin(sh.angle) * sh.len;
        const grad = ctx.createLinearGradient(sh.x, sh.y, tx, ty);
        grad.addColorStop(0, `rgba(255,215,0,${Math.max(0, sh.life)})`);
        grad.addColorStop(1, 'rgba(255,215,0,0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(sh.x, sh.y);
        ctx.lineTo(tx, ty);
        ctx.stroke();
        if (sh.life <= 0 || sh.x > w || sh.y > h) shooting.splice(i, 1);
      }

      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    const onMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      mouse.current.active = true;
    };
    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
      aria-hidden="true"
    />
  );
};

export default StarfieldCanvas;
