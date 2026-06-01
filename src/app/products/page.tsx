import type { Metadata } from 'next';
import Link from 'next/link';
import { products } from '@/lib/data/products';
import ProductGrid from '../components/products/ProductGrid';

export const metadata: Metadata = {
  title: 'Our Collection',
  description: 'Browse our complete collection of 27 premium Eau de Parfum fragrances for men and women. Find your signature scent.',
};

export default function ProductsPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="container-main">
        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center gap-2 text-[11px] tracking-wide text-zinc-600">
          <Link href="/" className="transition-colors hover:text-[#C5A059]">Home</Link>
          <span>/</span>
          <span className="text-zinc-400">Products</span>
        </nav>

        {/* Heading */}
        <div className="mb-4">
          <h1 className="font-display text-4xl tracking-wide text-white md:text-5xl">
            Our Collection
          </h1>
          <p className="mt-3 text-sm text-zinc-500">
            {products.length} premium fragrances. Find your signature scent.
          </p>
          <div className="mt-4 h-px w-16 bg-gradient-to-r from-[#C5A059] to-transparent" />
        </div>

        {/* Product Grid */}
        <div className="mt-10">
          <ProductGrid initialProducts={products} />
        </div>
      </div>
    </div>
  );
}
