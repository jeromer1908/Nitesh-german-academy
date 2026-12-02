import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b-2 border-acid bg-[#0a0a0a]/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <Link to="/" className="group flex items-center gap-2">
          <span className="font-display text-2xl uppercase tracking-tighter text-white sm:text-3xl">
            STEN<span className="text-acid">CIL</span>
          </span>
        </Link>

        <div className="flex items-center gap-3 sm:gap-6">
          <a
            href="/#gallery"
            className="font-body text-sm font-medium uppercase tracking-wider text-white/70 transition-colors hover:text-acid"
          >
            Shop
          </a>
          <a
            href="/#manifesto"
            className="hidden font-body text-sm font-medium uppercase tracking-wider text-white/70 transition-colors hover:text-hotpink sm:inline"
          >
            Manifesto
          </a>
          <span className="hidden h-5 w-px bg-white/20 sm:block" />
          <span className="border-2 border-electric bg-electric/20 px-2.5 py-1 font-display text-xs uppercase tracking-widest text-electric sm:text-sm">
            Drop 01
          </span>
        </div>
      </div>
    </nav>
  );
}
