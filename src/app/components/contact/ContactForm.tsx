'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-2 block text-[11px] font-medium tracking-[0.15em] text-zinc-500 uppercase">
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            placeholder="Your name"
            required
            className="w-full rounded-sm border border-zinc-800 bg-[#0a0a0a] px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-[#C5A059]/50"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="mb-2 block text-[11px] font-medium tracking-[0.15em] text-zinc-500 uppercase">
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            placeholder="your@email.com"
            required
            className="w-full rounded-sm border border-zinc-800 bg-[#0a0a0a] px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-[#C5A059]/50"
          />
        </div>
      </div>
      <div>
        <label htmlFor="contact-message" className="mb-2 block text-[11px] font-medium tracking-[0.15em] text-zinc-500 uppercase">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          placeholder="How can we help you?"
          required
          className="w-full resize-none rounded-sm border border-zinc-800 bg-[#0a0a0a] px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-[#C5A059]/50"
        />
      </div>
      <button
        type="submit"
        className="btn-gold w-full"
      >
        <span>{submitted ? '✓ Message Sent!' : 'Send Message'}</span>
      </button>
    </form>
  );
}
