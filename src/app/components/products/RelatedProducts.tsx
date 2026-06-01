import { getRelatedProducts } from '@/lib/data/products';
import ProductCard from '../ProductCard';

export default function RelatedProducts({ currentSlug }: { currentSlug: string }) {
  const related = getRelatedProducts(currentSlug, 4);

  if (related.length === 0) return null;

  return (
    <section className="mt-20 border-t border-zinc-900 pt-16">
      <div className="mb-10 text-center">
        <h2 className="font-display text-2xl tracking-wide text-white">
          You May Also Like
        </h2>
        <div className="mx-auto mt-3 h-px w-12 bg-gradient-to-r from-transparent via-[#C5A059] to-transparent" />
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {related.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
