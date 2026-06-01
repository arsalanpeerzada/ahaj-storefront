import Image from 'next/image';
import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Background Image */}
      <Image
        src="/images/hero-bg.png"
        alt="AHAJ Fragrances"
        fill
        className="object-cover"
        priority
        quality={90}
      />

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80 z-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30 z-10" />

      {/* Golden Particles */}
      <div className="golden-particles z-10" />

      {/* Content */}
      <div className="relative z-20 mx-auto max-w-3xl px-6 text-center">
        {/* Tagline */}
        <p className="animate-fade-in-up font-accent text-sm tracking-[0.35em] text-[#C5A059]/80 uppercase md:text-base">
          Luxury in Every Note
        </p>

        {/* Main Heading */}
        <h1 className="animate-fade-in-up stagger-2 mt-6 font-display text-5xl leading-[1.1] tracking-wide text-white md:text-7xl lg:text-8xl">
          Discover Your
          <br />
          <span className="text-gradient-gold">Signature Scent</span>
        </h1>

        {/* Subtitle */}
        <p className="animate-fade-in-up stagger-3 mx-auto mt-6 max-w-lg text-sm leading-relaxed text-zinc-400 md:text-base">
          Premium 50ML Eau de Parfum collection. Inspired by the world&apos;s finest
          fragrances, crafted for the discerning individual.
        </p>

        {/* CTAs */}
        <div className="animate-fade-in-up stagger-4 mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/collections/men" className="btn-gold min-w-[180px]">
            <span>Shop Men&apos;s</span>
          </Link>
          <Link href="/collections/women" className="btn-outline-gold min-w-[180px]">
            Shop Women&apos;s
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2">
        <div className="animate-scroll-down flex flex-col items-center gap-2">
          <span className="text-[9px] tracking-[0.3em] text-zinc-600 uppercase">Scroll</span>
          <svg className="h-4 w-4 text-[#C5A059]/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
          </svg>
        </div>
      </div>
    </section>
  );
}
