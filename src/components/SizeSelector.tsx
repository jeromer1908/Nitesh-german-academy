interface SizeSelectorProps {
  sizes: string[];
  selected: string | null;
  onSelect: (size: string) => void;
}

export default function SizeSelector({
  sizes,
  selected,
  onSelect,
}: SizeSelectorProps) {
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <span className="font-body text-xs font-medium uppercase tracking-widest text-white/60">
          Select size
        </span>
        {selected && (
          <span className="font-body text-xs font-medium text-acid">
            Selected: {selected}
          </span>
        )}
      </div>
      <div className="flex flex-wrap gap-3">
        {sizes.map((size) => {
          const isSelected = selected === size;
          return (
            <button
              key={size}
              onClick={() => onSelect(size)}
              className={
                'h-14 w-16 border-[3px] font-display text-base uppercase tracking-tight transition-all ' +
                (isSelected
                  ? 'border-acid bg-acid text-black shadow-[4px_4px_0_0_#9d00ff] translate-x-[2px] translate-y-[2px]'
                  : 'border-white/25 bg-transparent text-white shadow-[4px_4px_0_0_#ff2e63] hover:border-acid hover:text-acid active:translate-x-[2px] active:translate-y-[2px] active:shadow-none')
              }
            >
              {size}
            </button>
          );
        })}
      </div>
    </div>
  );
}
