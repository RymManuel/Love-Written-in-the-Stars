import React, { useState } from 'react';
import { Send, Star, Check } from 'lucide-react';
import SecretStar from './SecretStar';

const WishForm: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [sms, setSms] = useState(false);
  const [wish, setWish] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setStatus('loading');
    try {
      const res = await fetch('/api/crm/6a2d558a189610c7c78ef630/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          name: name || undefined,
          phone: phone || undefined,
          sms_opt_in: phone ? sms : undefined,
          metadata: { wish },
        }),
      });
      if (!res.ok) throw new Error('failed');
      setStatus('done');
    } catch {
      setStatus('error');
      setError('Something went wrong. Please try again.');
    }
  };

  return (
    <section id="wish" className="relative py-24 px-4 max-w-2xl mx-auto">
      <SecretStar index={10} style={{ top: '6%', left: '8%' }} />
      <SecretStar index={11} style={{ bottom: '8%', right: '8%' }} />

      <div className="text-center mb-10">
        <Star className="w-8 h-8 mx-auto text-[#FFD700] mb-4 fill-[#FFD700]" />
        <p className="text-[#FFD700] tracking-[0.25em] text-xs uppercase mb-3">Add Your Light</p>
        <h2 className="text-3xl sm:text-5xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
          Leave a Star Wish
        </h2>
        <p className="mt-4 text-white/60 font-light">
          Send us a blessing for the journey ahead and we'll add it to our sky.
        </p>
      </div>

      {status === 'done' ? (
        <div className="rounded-3xl border border-[#FFD700]/40 bg-white/[0.05] backdrop-blur-xl p-10 text-center shadow-[0_0_50px_rgba(255,215,0,0.2)]">
          <Check className="w-12 h-12 mx-auto text-[#FFD700] mb-4" />
          <h3 className="text-2xl font-semibold text-white mb-2">Your star is shining</h3>
          <p className="text-white/65 font-light">Thank you for adding your light to our constellation.</p>
        </div>
      ) : (
        <form onSubmit={submit} className="rounded-3xl border border-white/15 bg-white/[0.04] backdrop-blur-xl p-7 sm:p-9 shadow-[0_0_50px_rgba(109,40,217,0.25)] space-y-4">
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white placeholder-white/40 focus:border-[#FFD700]/50 focus:outline-none transition"
          />
          <input
            type="email"
            required
            placeholder="Your email *"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white placeholder-white/40 focus:border-[#FFD700]/50 focus:outline-none transition"
          />
          <input
            type="tel"
            placeholder="Phone (optional)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white placeholder-white/40 focus:border-[#FFD700]/50 focus:outline-none transition"
          />
          {phone && (
            <label className="flex items-center gap-2 text-sm text-white/60">
              <input type="checkbox" checked={sms} onChange={(e) => setSms(e.target.checked)} className="accent-[#6D28D9]" />
              It's okay to text me anniversary updates.
            </label>
          )}
          <textarea
            placeholder="Your wish for us (optional)"
            value={wish}
            onChange={(e) => setWish(e.target.value)}
            rows={3}
            className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white placeholder-white/40 focus:border-[#FFD700]/50 focus:outline-none transition resize-none"
          />
          {error && <p className="text-sm text-pink-400">{error}</p>}
          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-semibold text-[#050816] bg-gradient-to-r from-[#FFD700] to-amber-300 hover:scale-[1.02] transition disabled:opacity-60"
          >
            {status === 'loading' ? 'Sending to the stars...' : (<><Send className="w-4 h-4" /> Send My Wish</>)}
          </button>
        </form>
      )}
    </section>
  );
};

export default WishForm;
