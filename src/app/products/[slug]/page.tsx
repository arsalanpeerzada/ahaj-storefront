import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { products, getProductBySlug, formatPrice } from '@/lib/data/products';
import NotesPyramid from '../../components/products/NotesPyramid';
import RelatedProducts from '../../components/products/RelatedProducts';
import WhatsAppOrderButton from '../../components/products/WhatsAppOrderButton';

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: 'Product Not Found' };
  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) notFound();

  return (
    <div className="pt-28 pb-20">
      <div className="container-main">
        {/* Breadcrumb */}
        <nav className="mb-10 flex items-center gap-2 text-[11px] tracking-wide text-zinc-600">
          <Link href="/" className="transition-colors hover:text-[#C5A059]">Home</Link>
          <span>/</span>
          <Link href="/products" className="transition-colors hover:text-[#C5A059]">Products</Link>
          <span>/</span>
          <span className="text-zinc-400">{product.name}</span>
        </nav>

        {/* Product Layout */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
          {/* Image */}
          <div className="relative aspect-[3/4] overflow-hidden rounded-sm border border-[#1a1a1a] bg-[#080808]">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
            {/* Badges */}
            {product.isNew && (
              <span className="absolute top-4 right-4 rounded-full bg-white px-4 py-1.5 text-[10px] font-bold tracking-wider text-black uppercase">
                New
              </span>
            )}
            {product.isBestSeller && (
              <span className="absolute top-4 left-4 rounded-full bg-[#C5A059]/10 px-4 py-1.5 text-[10px] font-semibold tracking-wider text-[#C5A059] uppercase backdrop-blur-sm border border-[#C5A059]/20">
                Best Seller
              </span>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col">
            {/* Category badge */}
            <span className="w-fit rounded-full bg-[#C5A059]/10 px-4 py-1 text-[9px] font-semibold tracking-[0.15em] text-[#C5A059] uppercase border border-[#C5A059]/20">
              {product.category === 'men' ? "Men's Collection" : "Women's Collection"}
            </span>

            {/* Name */}
            <h1 className="mt-4 font-display text-3xl tracking-wide text-white md:text-4xl lg:text-5xl">
              {product.name}
            </h1>

            {/* Inspired by */}
            <p className="mt-2 font-accent text-lg italic text-zinc-400">
              Inspired by {product.inspiredBy}
            </p>

            {/* Price */}
            <p className="mt-6 text-2xl font-medium text-white">
              {formatPrice(product.price)}
            </p>

            {/* Size & Family */}
            <div className="mt-3 flex items-center gap-4">
              <span className="text-sm text-zinc-500">50ML · Eau de Parfum</span>
              <span className="text-sm text-[#C5A059]">{product.family}</span>
            </div>

            {/* Divider */}
            <div className="my-6 h-px bg-zinc-800/50" />

            {/* Description */}
            <p className="leading-relaxed text-zinc-400">
              {product.description}
            </p>

            {/* Notes */}
            <div className="mt-8">
              <h3 className="mb-2 text-[11px] font-semibold tracking-[0.2em] text-zinc-500 uppercase">
                Fragrance Notes
              </h3>
              <NotesPyramid
                topNotes={product.topNotes}
                heartNotes={product.heartNotes}
                baseNotes={product.baseNotes}
              />
            </div>

            {/* Order Button */}
            <div className="mt-8">
              <WhatsAppOrderButton productName={product.name} price={product.price} />
            </div>

            {/* Delivery info */}
            <div className="mt-6 flex items-center gap-6 text-[11px] text-zinc-500">
              <div className="flex items-center gap-2">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H18.75M8.25 18.75h6" />
                </svg>
                <span>Free delivery over PKR 5,000</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                </svg>
                <span>Authentic quality</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <RelatedProducts currentSlug={product.slug} />
      </div>
    </div>
  );
}
