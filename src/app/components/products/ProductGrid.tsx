'use client';

import { useState, useMemo } from 'react';
import { Product } from '@/lib/data/products';
import ProductCard from '../ProductCard';

interface ProductGridProps {
  initialProducts: Product[];
}

type SortOption = 'popular' | 'price-low' | 'price-high' | 'name';

export default function ProductGrid({ initialProducts }: ProductGridProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'men' | 'women'>('all');
  const [sortBy, setSortBy] = useState<SortOption>('popular');

  const filtered = useMemo(() => {
    let result = activeFilter === 'all'
      ? initialProducts
      : initialProducts.filter((p) => p.category === activeFilter);

    switch (sortBy) {
      case 'price-low':
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case 'name':
        result = [...result].sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        result = [...result].sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0));
    }
    return result;
  }, [initialProducts, activeFilter, sortBy]);

  const filters: { key: 'all' | 'men' | 'women'; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'men', label: "Men's" },
    { key: 'women', label: "Women's" },
  ];

  return (
    <div>
      {/* Filter + Sort bar */}
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setActiveFilter(f.key)}
              className={`rounded-full px-5 py-2 text-[11px] font-medium tracking-[0.1em] uppercase transition-all duration-300 ${
                activeFilter === f.key
                  ? 'bg-[#C5A059] text-black'
                  : 'border border-zinc-700 text-zinc-400 hover:border-[#C5A059]/50 hover:text-zinc-200'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="text-[11px] tracking-wide text-zinc-300">
            {filtered.length} fragrance{filtered.length !== 1 ? 's' : ''}
          </span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="rounded-sm border border-zinc-800 bg-[#0a0a0a] px-4 py-2 text-[11px] tracking-wide text-zinc-400 outline-none transition-colors focus:border-[#C5A059]/50"
          >
            <option value="popular">Popular</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name">Name: A-Z</option>
          </select>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="py-20 text-center">
          <p className="text-zinc-300">No fragrances found in this category.</p>
        </div>
      )}
    </div>
  );
}
