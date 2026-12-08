'use client';

import { useState } from 'react';
import { Mail, CheckCircle2 } from 'lucide-react';
import { trackLead } from '@/lib/meta-pixel';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      const sourcePath =
        typeof window !== 'undefined' ? window.location.pathname : '/';
      const res = await fetch('/api/subscribers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, sourcePath }),
      });

      if (res.ok) {
        trackLead({ source: 'newsletter' });
        setStatus('success');
        setEmail('');
      } else {
        const data = await res.json().catch(() => ({}));
        setStatus('error');
        setErrorMessage(data.message || 'Something went wrong. Please try again.');
      }
    } catch {
      setStatus('error');
      setErrorMessage('Could not connect. Please check your connection.');
    }
  };

  return (
    <section className="py-16 ns-container">
      {/* Outlined --ns-green-50 panel (§5.1) */}
      <div className="rounded-[30px] border-[1.5px] border-[var(--ns-green-100)] bg-[var(--ns-green-50)] p-8 sm:p-14 text-center max-w-[960px] mx-auto shadow-xs">
        <h2 className="text-[clamp(28px,2.6vw,38px)] font-black text-[var(--ns-ink)]">
          Sign up for up to 20% off
        </h2>

        <p className="text-[17px] text-[var(--ns-muted-2)] mt-2 max-w-[500px] mx-auto">
          New launches, skincare routines and members-only offers. No spam.
        </p>

        {status === 'success' ? (
          <div className="mt-8 flex items-center justify-center gap-2 text-[var(--ns-green)] font-semibold text-[16px] bg-white py-4 px-6 rounded-full border border-[var(--ns-green-100)] max-w-[480px] mx-auto">
            <CheckCircle2 className="w-5 h-5" />
            <span>Thank you for subscribing! Check your inbox soon.</span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-[480px] mx-auto"
          >
            <div className="relative w-full">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--ns-muted)]" />
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full h-[52px] pl-12 pr-4 rounded-full bg-white border-[1.5px] border-[var(--ns-green-200)] text-[15px] outline-none focus:border-[var(--ns-green)] text-[var(--ns-ink)]"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full sm:w-auto btn-primary !min-h-[52px] !px-8 text-[16px] whitespace-nowrap shrink-0"
            >
              {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
            </button>
          </form>
        )}

        {status === 'error' && (
          <p className="mt-3 text-[14px] text-red-600 font-medium">
            {errorMessage}
          </p>
        )}
      </div>
    </section>
  );
}
