import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProductsByCategory } from '@/lib/data/products';
import ProductGrid from '../../components/products/ProductGrid';

const categoryConfig = {
  men: {
    title: "Men's Collection",
    description: 'Bold, refined, and unforgettable. Discover our curated collection of 17 premium men\'s fragrances.',
    image: '/images/mens-collection.png',
  },
  women: {
    title: "Women's Collection",
    description: 'Elegant, captivating, and timeless. Explore our collection of 10 exquisite women\'s fragrances.',
    image: '/images/womens-collection.png',
  },
} as const;

export async function generateStaticParams() {
  return [{ category: 'men' }, { category: 'women' }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const config = categoryConfig[category as keyof typeof categoryConfig];
  if (!config) return { title: 'Collection Not Found' };
  return {
    title: config.title,
    description: config.description,
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;

  if (category !== 'men' && category !== 'women') {
    notFound();
  }

  const config = categoryConfig[category];
  const products = getProductsByCategory(category);

  return (
    <div>
      {/* Hero */}
      <section className="relative flex h-[45vh] items-center justify-center overflow-hidden md:h-[50vh]">
        <Image
          src={config.image}
          alt={config.title}
          fill
          className="object-cover"
          priority
          quality={85}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/30" />
        <div className="relative z-10 text-center px-6">
          <h1 className="font-display text-4xl tracking-wide text-white md:text-6xl">
            {config.title}
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm text-zinc-400">
            {config.description}
          </p>
          <p className="mt-3 text-xs tracking-[0.2em] text-[#C5A059] uppercase">
            {products.length} Fragrances
          </p>
        </div>
      </section>

      {/* Products */}
      <div className="container-main py-16">
        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center gap-2 text-[11px] tracking-wide text-zinc-600">
          <Link href="/" className="transition-colors hover:text-[#C5A059]">Home</Link>
          <span>/</span>
          <Link href="/products" className="transition-colors hover:text-[#C5A059]">Products</Link>
          <span>/</span>
          <span className="text-zinc-400">{config.title}</span>
        </nav>

        <ProductGrid initialProducts={products} />
      </div>
    </div>
  );
}
