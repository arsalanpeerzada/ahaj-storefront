import Link from 'next/link';
import { getBestSellers } from '@/lib/data/products';
import ProductCard from '../ProductCard';
import AnimatedSection from '../ui/AnimatedSection';

export default function FeaturedProducts() {
  const bestSellers = getBestSellers().slice(0, 8);

  return (
    <section className="section-padding">
      <div className="container-main">
        {/* Heading */}
        <AnimatedSection>
          <div className="mb-14 flex flex-col items-center text-center">
            <span className="text-[10px] font-medium tracking-[0.3em] text-[#C5A059]/60 uppercase">
              Most Loved
            </span>
            <h2 className="mt-3 font-display text-3xl tracking-wide text-white md:text-4xl">
              Best Sellers
            </h2>
            <div className="mt-4 h-px w-16 bg-gradient-to-r from-transparent via-[#C5A059] to-transparent" />
          </div>
        </AnimatedSection>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {bestSellers.map((product, i) => (
            <AnimatedSection key={product.id} delay={i * 80}>
              <ProductCard product={product} />
            </AnimatedSection>
          ))}
        </div>

        {/* CTA */}
        <AnimatedSection>
          <div className="mt-14 text-center">
            <Link href="/products" className="btn-outline-gold">
              View All Products →
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
