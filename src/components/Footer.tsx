import { BRAND_CONTACT } from '../data/treatments';
import type { LegalTab } from './LegalModal';

interface FooterProps {
  onOpenAdmin: () => void;
  onOpenLegal: (tab: LegalTab) => void;
}

export function Footer({ onOpenAdmin, onOpenLegal }: FooterProps) {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 pt-12 pb-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-slate-800 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-lg font-bold tracking-tight text-white">
              {BRAND_CONTACT.brandName}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-400">
              {BRAND_CONTACT.tagline}. Independent international patient facilitation connecting
              families worldwide with accredited hospitals in India.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Medical Hubs
            </p>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>Delhi NCR (Gurugram &amp; Noida)</li>
              <li>Mumbai</li>
              <li>Chennai</li>
              <li>Bengaluru &amp; Hyderabad</li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              International Patient Desk
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href={`tel:${BRAND_CONTACT.phoneDisplay.replace(/\s+/g, '')}`}
                  className="font-mono text-slate-200 hover:text-white tabular-nums"
                  dir="ltr"
                >
                  Phone / WhatsApp: {BRAND_CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND_CONTACT.email}`}
                  className="text-slate-200 hover:text-white underline decoration-slate-600 underline-offset-4"
                >
                  {BRAND_CONTACT.email}
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={BRAND_CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-lg border border-[#25D366]/60 bg-[#25D366]/15 px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#25D366]/25 transition-colors"
                >
                  Chat on WhatsApp ({BRAND_CONTACT.phoneDisplay})
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} {BRAND_CONTACT.brandName}. Cost estimates are
            indicative and subject to clinical evaluation.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="text-xs font-medium text-slate-400 hover:text-white underline decoration-slate-600 underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="text-xs font-medium text-slate-400 hover:text-white underline decoration-slate-600 underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Terms of Service
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('disclaimer')}
              className="text-xs font-medium text-slate-400 hover:text-white underline decoration-slate-600 underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Medical Disclaimer
            </button>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="text-xs font-medium text-slate-400 hover:text-white underline decoration-slate-600 underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Admin
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
