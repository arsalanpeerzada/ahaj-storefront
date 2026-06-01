'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Product, formatPrice } from '@/lib/data/products';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const handleWhatsAppOrder = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const message = `Hello AHAJ! 👋\n\nI'd like to order:\n\n🧴 *${product.name}*\n💰 ${formatPrice(product.price)}\n\nIs this available?`;
    window.open(
      `https://wa.me/923210355524?text=${encodeURIComponent(message)}`,
      '_blank'
    );
  };

  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="card-hover flex flex-col overflow-hidden rounded-sm border border-[#1a1a1a] bg-[#0a0a0a]">
        {/* Image */}
        <div className="relative aspect-[3/4] overflow-hidden bg-[#080808]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
          {/* Category Badge */}
          <span className="absolute top-3 left-3 rounded-full bg-[#C5A059]/10 px-3 py-1 text-[9px] font-semibold tracking-[0.15em] text-[#C5A059] uppercase backdrop-blur-sm border border-[#C5A059]/20">
            {product.category === 'men' ? 'Men' : 'Women'}
          </span>
          {/* New Badge */}
          {product.isNew && (
            <span className="absolute top-3 right-3 rounded-full bg-white px-3 py-1 text-[9px] font-bold tracking-wider text-black uppercase">
              New
            </span>
          )}
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col p-5">
          {/* Scent family */}
          <span className="text-[10px] font-medium tracking-[0.2em] text-[#C5A059]/50 uppercase">
            {product.family}
          </span>
          {/* Name */}
          <h3 className="mt-1.5 font-display text-lg tracking-wide text-[#F5F5F5]">
            {product.name}
          </h3>
          {/* Inspired by */}
          <p className="mt-0.5 font-accent text-xs italic text-zinc-500">
            Inspired by {product.inspiredBy}
          </p>
          {/* Top notes */}
          <p className="mt-2 line-clamp-1 text-[11px] text-zinc-500">
            {product.topNotes.join(' · ')}
          </p>
          {/* Price + CTA */}
          <div className="mt-auto flex items-center justify-between pt-4">
            <span className="text-base font-medium text-white">
              {formatPrice(product.price)}
            </span>
            <button
              onClick={handleWhatsAppOrder}
              className="rounded-sm bg-[#C5A059] px-4 py-2 text-[10px] font-semibold tracking-[0.1em] text-black uppercase transition-all duration-300 hover:bg-[#D4B87A] hover:shadow-[0_0_15px_rgba(197,160,89,0.3)]"
            >
              Order Now
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
