import { Link } from 'react-router-dom';
import type { Product } from '@/data/products';

const ROTATIONS = ['-3deg', '2deg', '-1.5deg', '3deg', '-2.5deg', '1deg', '-1deg', '2.5deg'];
const ACCENT_COLORS = ['#c8ff00', '#ff2e63', '#9d00ff', '#00e5ff'];
const PRICE_COLORS = ['text-acid', 'text-hotpink', 'text-electric', 'text-cyan'];
const VIEW_BGS = ['bg-acid', 'bg-hotpink', 'bg-cyan', 'bg-electric'];

export default function ProductCard({
  product,
  index,
}: {
  product: Product;
  index: number;
}) {
  const rotation = ROTATIONS[index % ROTATIONS.length];
  const accent = ACCENT_COLORS[index % ACCENT_COLORS.length];
  const priceColor = PRICE_COLORS[index % PRICE_COLORS.length];
  const viewBg = VIEW_BGS[index % VIEW_BGS.length];

  return (
    <Link
      to={`/product/${product.id}`}
      className="group block animate-drop"
      style={{ transform: `rotate(${rotation})` }}
    >
      <div className="relative overflow-hidden border-2 border-white/15 bg-white/5 transition-all duration-300 group-hover:z-10 group-hover:-translate-y-2 group-hover:rotate-0">
        {/* Image */}
        <div className="aspect-[3/4] overflow-hidden">
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        {/* Hover "view" overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span
            className={`border-2 border-black px-5 py-2.5 font-display text-sm uppercase tracking-tight text-black shadow-[3px_3px_0_0_#0a0a0a] ${viewBg}`}
          >
            View →
          </span>
        </div>

        {/* Price tag sticker */}
        <span
          className="absolute right-3 top-3 border-2 border-black px-2.5 py-1 font-display text-xs uppercase tracking-tight text-black"
          style={{ backgroundColor: accent }}
        >
          ₹{product.price}
        </span>

        {/* Bottom accent bar */}
        <div
          className="absolute bottom-0 left-0 h-1.5 w-full transition-all duration-300 group-hover:h-3"
          style={{ backgroundColor: accent }}
        />
      </div>

      {/* Info */}
      <div className="mt-3 flex items-center justify-between">
        <h3 className="font-display text-lg uppercase leading-tight tracking-tight text-white">
          {product.name}
        </h3>
      </div>
      <p className={`mt-0.5 font-display text-sm ${priceColor}`}>
        ₹{product.price}
      </p>
    </Link>
  );
}
