import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProductById, WHATSAPP_NUMBER } from '@/data/products';
import SizeSelector from '@/components/SizeSelector';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const product = id ? getProductById(id) : undefined;

  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [showError, setShowError] = useState(false);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-32 text-center">
        <h1 className="font-display text-4xl uppercase text-white">
          Piece not found
        </h1>
        <p className="mt-4 font-body text-white/60">
          This design may have sold out or never existed.
        </p>
        <Link
          to="/"
          className="mt-8 inline-block border-2 border-acid bg-acid px-6 py-3 font-display text-sm uppercase tracking-tight text-black shadow-[4px_4px_0_0_#9d00ff]"
        >
          ← Back to the drop
        </Link>
      </div>
    );
  }

  const handleWhatsApp = () => {
    if (!selectedSize) {
      setShowError(true);
      return;
    }
    setShowError(false);
    const msg = `Hi, I'm interested in ${product.name} in size ${selectedSize}. Price: ₹${product.price}.`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="relative bg-[#0a0a0a]">
      {/* Background texture */}
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-[0.05]" />

      {/* Breadcrumb / back */}
      <div className="relative mx-auto max-w-7xl px-5 pt-8 sm:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-body text-sm font-medium uppercase tracking-wider text-white/60 transition-colors hover:text-acid"
        >
          ← Back to gallery
        </Link>
      </div>

      <div className="relative mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Image column */}
          <div>
            <div className="relative overflow-hidden border-2 border-white/15 bg-white/5 shadow-[8px_8px_0_0_#9d00ff]">
              <img
                src={product.images[activeImage]}
                alt={product.name}
                className="aspect-[3/4] w-full object-cover"
              />
            </div>

            {/* Thumbnails */}
            <div className="mt-4 grid grid-cols-3 gap-3 sm:gap-4">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={
                    'overflow-hidden border-[3px] transition-all ' +
                    (activeImage === i
                      ? 'border-acid shadow-[3px_3px_0_0_#ff2e63]'
                      : 'border-white/10 hover:border-white/40')
                  }
                >
                  <img
                    src={img}
                    alt={`${product.name} view ${i + 1}`}
                    className="aspect-[3/4] w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Info column */}
          <div className="flex flex-col">
            <h1 className="font-display text-4xl uppercase leading-[0.88] tracking-tighter text-white sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-4 font-display text-3xl text-acid sm:text-4xl">
              ₹{product.price}
            </p>

            <p className="mt-6 max-w-md font-body text-base leading-relaxed text-white/70">
              {product.description}
            </p>

            <div className="mt-10">
              <SizeSelector
                sizes={product.sizes}
                selected={selectedSize}
                onSelect={(s) => {
                  setSelectedSize(s);
                  setShowError(false);
                }}
              />
            </div>

            {/* Inline error */}
            {showError && (
              <div className="mt-4 border-2 border-hotpink bg-hotpink/10 px-4 py-3 font-body text-sm font-medium text-hotpink shadow-[3px_3px_0_0_#ff2e63]">
                Pick a size first — then we'll fire up the chat.
              </div>
            )}

            {/* WhatsApp button */}
            <button
              onClick={handleWhatsApp}
              className="mt-6 inline-flex items-center justify-center gap-3 border-2 border-acid bg-acid px-8 py-4 font-display text-base uppercase tracking-tight text-black shadow-[6px_6px_0_0_#9d00ff] transition-all hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none sm:text-lg"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Enquire on WhatsApp
            </button>

            {/* Meta details */}
            <div className="mt-10 space-y-3 border-t-2 border-white/10 pt-8">
              {[
                ['Fit', 'Oversized box fit'],
                ['Fabric', '240 GSM combed cotton'],
                ['Print', 'Hand screen-printed'],
                ['Care', 'Cold wash, inside out'],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-center justify-between font-body text-sm"
                >
                  <span className="uppercase tracking-wider text-white/50">
                    {label}
                  </span>
                  <span className="text-white/90">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}
