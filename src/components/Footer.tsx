import { MessageCircle } from 'lucide-react';
import { NAV_ITEMS } from '@/lib/nav';
import { whatsappLink, DEFAULT_WHATSAPP_MESSAGE, WHATSAPP_NUMBER } from '@/lib/whatsapp';

export default function Footer() {
  return (
    <footer className="relative bg-ink-900 border-t border-german-gold/15">
      {/* Flag bar */}
      <div className="h-1 flag-bar" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex flex-col leading-none mb-4">
              <span className="text-xl font-extrabold tracking-tight text-cream">
                NITESH <span className="text-german-gold">SAXENA</span>
              </span>
              <span className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-cream/50 uppercase">
                German Language Trainer
              </span>
            </div>
            <p className="text-sm text-cream/55 leading-relaxed max-w-sm">
              Online German language training from A1 to B2, focused on practical communication, speaking confidence, and exam preparation.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-xs font-bold tracking-[0.2em] text-german-gold uppercase mb-5">
              Quick Links
            </h3>
            <nav className="grid grid-cols-2 gap-x-6 gap-y-3">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm text-cream/60 hover:text-german-gold transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-bold tracking-[0.2em] text-german-gold uppercase mb-5">
              Contact
            </h3>
            <a
              href={whatsappLink(DEFAULT_WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-xl border border-german-gold/25 bg-german-gold/5 px-5 py-3.5 text-sm font-bold text-cream hover:border-german-gold/50 hover:bg-german-gold/10 transition-all"
            >
              <MessageCircle size={18} className="text-german-gold" />
              WhatsApp: {WHATSAPP_NUMBER}
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-14 pt-8 border-t border-cream/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-cream/40">
            &copy; 2026 Nitesh Saxena. All rights reserved.
          </p>
          <p className="text-xs text-cream/40">
           Designed and Developed by <span className="text-german-gold">Jerome</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
