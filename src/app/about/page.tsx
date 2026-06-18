import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import AnimatedSection from '../components/ui/AnimatedSection';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about AHAJ Fragrances — our story, values, and passion for making luxury fragrance accessible to everyone.',
};

const values = [
  {
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
      </svg>
    ),
    title: 'Premium Quality',
    description: 'Every fragrance uses high-concentration Eau de Parfum formulation, delivering 6-10 hours of captivating longevity. Our scents are crafted with precision to rival the world\'s finest.',
  },
  {
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
    title: 'Affordable Luxury',
    description: 'We believe everyone deserves to smell amazing. Our fragrances deliver the essence of luxury brands at a fraction of the price — no compromises, no shortcuts.',
  },
  {
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    ),
    title: 'Customer First',
    description: 'Order directly via WhatsApp for a personal shopping experience. Fast delivery across Pakistan, hassle-free returns, and a team that genuinely cares about your satisfaction.',
  },
];

const stats = [
  { number: '27+', label: 'Fragrances' },
  { number: '1000+', label: 'Happy Customers' },
  { number: '50ML', label: 'Bottle Size' },
  { number: '6-10hrs', label: 'Longevity' },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative flex h-[50vh] items-center justify-center overflow-hidden">
        <Image
          src="/images/about-hero.png"
          alt="About AHAJ Fragrances"
          fill
          className="object-cover"
          priority
          quality={85}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30" />
        <div className="golden-particles z-10" />
        <div className="relative z-20 text-center px-6">
          <p className="text-[10px] font-medium tracking-[0.3em] text-[#C5A059]/70 uppercase">
            Our Journey
          </p>
          <h1 className="mt-3 font-display text-5xl tracking-wide text-white md:text-6xl">
            Our Story
          </h1>
          <div className="mx-auto mt-4 h-px w-12 bg-[#C5A059]/40" />
        </div>
      </section>

      {/* Brand Story */}
      <section className="section-padding">
        <div className="container-main">
          <div className="mx-auto max-w-3xl">
            <AnimatedSection>
              <span className="font-accent text-5xl leading-none text-[#C5A059]/20">&ldquo;</span>
              <h2 className="-mt-4 font-display text-3xl tracking-wide text-white md:text-4xl">
                Born from Passion
              </h2>
              <div className="mt-3 h-px w-12 bg-[#C5A059]/40" />
            </AnimatedSection>

            <AnimatedSection delay={100}>
              <p className="mt-8 text-lg leading-relaxed text-zinc-400">
                AHAJ Fragrances was born from a simple yet powerful idea: luxury fragrance
                should be accessible to everyone. We noticed how incredible scents were locked
                behind price tags that most people couldn&apos;t afford. That didn&apos;t sit right with us.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={200}>
              <p className="mt-6 leading-relaxed text-zinc-400">
                So we set out to change the game. We studied the world&apos;s most iconic fragrances —
                from the smoky birch of Creed Aventus to the seductive orchid of Tom Ford Black Orchid —
                and crafted our own interpretations using premium-grade ingredients and Eau de Parfum
                concentration for maximum longevity.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={300}>
              <p className="mt-6 leading-relaxed text-zinc-400">
                Today, AHAJ offers 27 carefully curated fragrances for men and women. Each 50ML
                bottle is a testament to our belief that you shouldn&apos;t have to choose between
                quality and affordability. From our homes to yours — with love, passion, and
                a whole lot of oud.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-[#050505]">
        <div className="container-main">
          <AnimatedSection>
            <div className="mb-14 text-center">
              <span className="text-[10px] font-medium tracking-[0.3em] text-[#C5A059]/60 uppercase">
                What Drives Us
              </span>
              <h2 className="mt-3 font-display text-3xl tracking-wide text-white">
                Our Values
              </h2>
              <div className="mx-auto mt-4 h-px w-12 bg-gradient-to-r from-transparent via-[#C5A059] to-transparent" />
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {values.map((value, i) => (
              <AnimatedSection key={value.title} delay={i * 120}>
                <div className="glass-card rounded-sm p-8 text-center transition-all duration-300 hover:border-[#C5A059]/20">
                  <div className="mx-auto w-fit text-[#C5A059]">{value.icon}</div>
                  <h3 className="mt-5 font-display text-lg tracking-widest text-white uppercase">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                    {value.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-[#C5A059]/10 bg-[#0a0a0a] py-16">
        <div className="container-main">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, i) => (
              <AnimatedSection key={stat.label} delay={i * 100}>
                <div className="text-center">
                  <p className="font-display text-4xl text-[#C5A059] md:text-5xl">
                    {stat.number}
                  </p>
                  <p className="mt-2 text-xs tracking-[0.15em] text-zinc-300 uppercase">
                    {stat.label}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-main text-center">
          <AnimatedSection>
            <h2 className="font-display text-3xl tracking-wide text-white md:text-4xl">
              Find Your Signature Scent
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm text-zinc-300">
              Browse our collection of 27 premium fragrances and discover the one that speaks to you.
            </p>
            <div className="mt-8">
              <Link href="/products" className="btn-gold">
                <span>Explore Collection</span>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
