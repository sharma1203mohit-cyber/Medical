import type { TranslationBundle } from '../data/translations';

interface HowItWorksProps {
  t: TranslationBundle['howItWorks'];
}

export function HowItWorks({ t }: HowItWorksProps) {
  return (
    <section id="how-it-works" className="border-b border-slate-200 bg-[#F8FAFC] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            style={{ textWrap: 'balance' }}
            className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
          >
            {t.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">{t.subtitle}</p>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.steps.map((step) => (
            <li
              key={step.number}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
            >
              <div>
                <span className="font-mono text-2xl font-semibold text-[#0F766E] tabular-nums">
                  {step.number}
                </span>
                <h3 className="mt-4 text-base font-bold tracking-tight text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
