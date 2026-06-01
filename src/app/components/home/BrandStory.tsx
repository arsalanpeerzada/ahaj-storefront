import Image from 'next/image';
import Link from 'next/link';
import AnimatedSection from '../ui/AnimatedSection';

export default function BrandStory() {
  return (
    <section className="section-padding">
      <div className="container-main">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-16">
          {/* Image */}
          <AnimatedSection animation="slideLeft">
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-[#1a1a1a]">
              <Image
                src="/images/about-hero.png"
                alt="The art of fragrance craftsmanship"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
          </AnimatedSection>

          {/* Text */}
          <AnimatedSection animation="slideRight">
            <div>
              <span className="font-accent text-5xl leading-none text-[#C5A059]/20">&ldquo;</span>
              <h2 className="-mt-4 font-display text-3xl tracking-wide text-white md:text-4xl">
                The Art of Fragrance
              </h2>
              <div className="mt-2 h-px w-12 bg-[#C5A059]/40" />
              <p className="mt-6 leading-relaxed text-zinc-400">
                At AHAJ, we believe luxury fragrance shouldn&apos;t be a privilege reserved for
                the few. Each of our 27 fragrances is meticulously crafted to capture the
                essence of the world&apos;s most iconic scents, reimagined in premium 50ML
                Eau de Parfum bottles.
              </p>
              <p className="mt-4 leading-relaxed text-zinc-500">
                From the smoky allure of King&apos;s Legacy to the floral elegance of Crystal
                Bloom, every bottle tells a story. Our mission is simple: deliver uncompromising
                quality at a price that makes luxury accessible to everyone.
              </p>
              <Link
                href="/about"
                className="mt-8 inline-flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-[#C5A059] uppercase transition-all duration-300 hover:gap-3"
              >
                <span>Read Our Story</span>
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
