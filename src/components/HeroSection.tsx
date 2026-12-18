import { ArrowRight, Building2, MessageCircle, Phone } from 'lucide-react';
import { useState } from 'react';
import heroHospitalImg from '../assets/images/hero_hospital_architecture_1797522287255.jpg';
import { BRAND_CONTACT } from '../data/treatments';
import type { LanguageCode, TranslationBundle } from '../data/translations';

interface HeroSectionProps {
  t: TranslationBundle['hero'];
  tagline: string;
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
}

const LANGUAGES: Array<{ code: LanguageCode; label: string }> = [
  { code: 'en', label: 'EN' },
  { code: 'hi', label: 'हिंदी' },
  { code: 'ar', label: 'العربية' },
];

export function HeroSection({ t, tagline, language, onLanguageChange }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="top" className="border-b border-slate-200 bg-[#F8FAFC]">
      <div className="mx-auto max-w-6xl px-4 pt-6 pb-12 sm:px-6 sm:pt-8 sm:pb-16 lg:px-8">
        {/* Utility bar: tagline + language switcher */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 pb-4">
          <p className="text-sm font-medium text-[#0F766E]">{tagline}</p>

          <div
            role="group"
            aria-label="Language selector"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1"
          >
            {LANGUAGES.map((item) => {
              const active = language === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => onLanguageChange(item.code)}
                  aria-pressed={active}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[32px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                    active
                      ? 'bg-[#0F766E] text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric 2-column Hero split with stretched media balance */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="mb-3 text-sm font-medium text-slate-600">{t.regionsLine}</p>

            <h1
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.35rem)', textWrap: 'balance' }}
              className="font-bold leading-[1.12] tracking-tight text-slate-900"
            >
              {t.headline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {t.subheadline}
            </p>

            {/* Primary & WhatsApp CTA pair */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#inquiry-form"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#0D645E] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
              >
                <span>{t.primaryCta}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </a>

              <a
                href={BRAND_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-[#25D366] bg-[#25D366]/12 px-5 py-3.5 text-sm font-semibold text-slate-900 hover:bg-[#25D366]/22 transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
              >
                <MessageCircle className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
                <span>{t.whatsappCta}</span>
              </a>
            </div>

            {/* Direct contact info line */}
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-600">
              <a
                href={`tel:${BRAND_CONTACT.phoneDisplay.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-[#0F766E] tabular-nums"
              >
                <Phone className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
                <span dir="ltr">{BRAND_CONTACT.phoneDisplay}</span>
              </a>
              <span aria-hidden="true" className="text-slate-400">
                ·
              </span>
              <a
                href={`mailto:${BRAND_CONTACT.email}`}
                className="text-xs font-medium text-slate-700 hover:text-[#0F766E] underline decoration-slate-300 underline-offset-4"
              >
                {BRAND_CONTACT.email}
              </a>
            </div>
          </div>

          {/* Dominant visual anchor */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              {!imageError ? (
                <img
                  src={heroHospitalImg}
                  alt="Modern accredited multi-specialty hospital atrium in India welcoming international patients"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[300px] flex-col items-center justify-center bg-gradient-to-br from-[#0F766E]/10 via-slate-100 to-slate-200 p-8 text-center">
                  <Building2 className="h-10 w-10 text-[#0F766E]" aria-hidden="true" />
                  <p className="mt-3 text-base font-semibold text-slate-900">
                    JCI & NABH Accredited Partner Hospitals
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    Delhi NCR · Mumbai · Chennai · Bengaluru · Hyderabad
                  </p>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 via-slate-950/30 to-transparent px-5 py-4 text-white">
                <p className="text-xs font-medium text-white/90">
                  JCI & NABH Accredited Medical Centers · Delhi NCR · Mumbai · Chennai · Bengaluru · Hyderabad
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column proof strip below hero split */}
        <div className="mt-10 grid grid-cols-2 gap-4 border-t border-slate-200 pt-8 md:grid-cols-4">
          <div className="rounded-lg border border-slate-200 bg-white px-4 py-4">
            <p className="font-mono text-xl font-semibold text-[#0F766E] tabular-nums" dir="ltr">
              60–80%
            </p>
            <p className="mt-1 text-sm font-medium text-slate-700">{t.proofSavings}</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white px-4 py-4">
            <p className="font-mono text-xl font-semibold text-[#0F766E] tabular-nums" dir="ltr">
              45+
            </p>
            <p className="mt-1 text-sm font-medium text-slate-700">{t.proofHospitals}</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white px-4 py-4">
            <p className="font-mono text-xl font-semibold text-[#0F766E] tabular-nums" dir="ltr">
              24–48h
            </p>
            <p className="mt-1 text-sm font-medium text-slate-700">{t.proofTurnaround}</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white px-4 py-4">
            <p className="font-mono text-xl font-semibold text-[#0F766E] tabular-nums">
              {t.proofHubsValue}
            </p>
            <p className="mt-1 text-sm font-medium text-slate-700">{t.proofDesk}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
