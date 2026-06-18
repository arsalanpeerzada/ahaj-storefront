'use client';

import { useState, useEffect, useCallback } from 'react';
import { testimonials } from '@/lib/data/testimonials';

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [fade, setFade] = useState(true);

  const next = useCallback(() => {
    setFade(false);
    setTimeout(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
      setFade(true);
    }, 300);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const t = testimonials[active];

  return (
    <section className="section-padding bg-[#050505]">
      <div className="mx-auto max-w-3xl px-6 text-center">
        {/* Heading */}
        <span className="text-[10px] font-medium tracking-[0.3em] text-[#C5A059]/60 uppercase">
          Testimonials
        </span>
        <h2 className="mt-3 font-display text-3xl tracking-wide text-white md:text-4xl">
          What Our Customers Say
        </h2>
        <div className="mx-auto mt-4 h-px w-16 bg-gradient-to-r from-transparent via-[#C5A059] to-transparent" />

        {/* Testimonial */}
        <div
          className="mt-12 transition-all duration-300"
          style={{ opacity: fade ? 1 : 0, transform: fade ? 'translateY(0)' : 'translateY(10px)' }}
        >
          {/* Stars */}
          <div className="flex items-center justify-center gap-1">
            {Array.from({ length: t.rating }).map((_, i) => (
              <svg key={i} className="h-4 w-4 text-[#C5A059]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            ))}
          </div>

          {/* Quote */}
          <blockquote className="mt-6 font-accent text-xl leading-relaxed text-zinc-300 italic md:text-2xl">
            &ldquo;{t.text}&rdquo;
          </blockquote>

          {/* Author */}
          <div className="mt-6">
            <p className="font-medium text-[#C5A059]">{t.name}</p>
            <p className="mt-1 text-xs text-zinc-300">{t.location}</p>
            <p className="mt-1 text-[10px] tracking-[0.2em] text-zinc-600 uppercase">
              {t.product}
            </p>
          </div>
        </div>

        {/* Dots */}
        <div className="mt-10 flex items-center justify-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setFade(false);
                setTimeout(() => {
                  setActive(i);
                  setFade(true);
                }, 300);
              }}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === active ? 'w-6 bg-[#C5A059]' : 'w-2 bg-zinc-700 hover:bg-zinc-500'
              }`}
              aria-label={`View testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
