import Image from 'next/image';
import Link from 'next/link';
import AnimatedSection from '../ui/AnimatedSection';

const categories = [
  {
    title: "Men's Collection",
    subtitle: '17 Fragrances',
    href: '/collections/men',
    image: '/images/mens-collection.png',
  },
  {
    title: "Women's Collection",
    subtitle: '10 Fragrances',
    href: '/collections/women',
    image: '/images/womens-collection.png',
  },
];

export default function CategoryShowcase() {
  return (
    <section>
      <div className="grid grid-cols-1 md:grid-cols-2">
        {categories.map((cat, i) => (
          <AnimatedSection key={cat.href} delay={i * 150} animation={i === 0 ? 'slideLeft' : 'slideRight'}>
            <Link href={cat.href} className="img-zoom group relative block h-[400px] overflow-hidden md:h-[550px]">
              <Image
                src={cat.image}
                alt={cat.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10 transition-all duration-500 group-hover:from-black/70" />
              {/* Content */}
              <div className="absolute bottom-0 left-0 z-10 p-8 md:p-12">
                <p className="text-[10px] font-medium tracking-[0.25em] text-[#C5A059] uppercase">
                  {cat.subtitle}
                </p>
                <h3 className="mt-2 font-display text-3xl text-white md:text-4xl">
                  {cat.title}
                </h3>
                <div className="mt-4 flex items-center gap-2 text-xs tracking-[0.2em] text-[#C5A059] uppercase transition-all duration-300 group-hover:gap-3">
                  <span>Explore Collection</span>
                  <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </div>
              </div>
            </Link>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}
