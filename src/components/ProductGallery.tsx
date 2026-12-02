import { PRODUCTS } from '@/data/products';
import ProductCard from '@/components/ProductCard';

export default function ProductGallery() {
  return (
    <section id="gallery" className="relative border-b-2 border-white/10 bg-[#0a0a0a]">
      {/* Subtle dot texture */}
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-[0.05]" />

      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        {/* Section header */}
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-body text-xs font-medium uppercase tracking-widest text-cyan">
              The Collection
            </span>
            <h2 className="mt-2 font-display text-5xl uppercase leading-[0.88] tracking-tighter text-white sm:text-6xl">
              Pick your
              <br />
              <span className="text-hotpink">weapon</span>
              <span className="text-electric">.</span>
            </h2>
          </div>
          <p className="max-w-sm font-body text-sm text-white/60">
            Every piece is a one-run print. Tap to zoom, and lock in before the
            batch burns out. No restocks. No repeats.
          </p>
        </div>

        {/* Grid — no filters, just the goods */}
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 sm:gap-8 lg:grid-cols-4">
          {PRODUCTS.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
