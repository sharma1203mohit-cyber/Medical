import { useMemo, useState } from 'react';
import { ArrowRight, Building2, Info, Stethoscope } from 'lucide-react';
import cardiacCareImg from '../assets/images/cardiac_care_team_1797522284780.jpg';
import surgicalSuiteImg from '../assets/images/surgical_precision_suite_1797522286786.jpg';
import recoveryRoomImg from '../assets/images/recovery_care_concierge_1797522288096.jpg';
import { MEDICAL_HUBS, TREATMENTS, type MedicalHub, type TreatmentOption } from '../data/treatments';
import type { TranslationBundle } from '../data/translations';
import { filterTreatments } from '../utils/inquiry';

interface TreatmentFinderProps {
  t: TranslationBundle['finder'];
  onSelectTreatment: (treatmentName: string, preferredHub?: MedicalHub) => void;
}

const CLINICAL_HIGHLIGHTS = [
  {
    src: cardiacCareImg,
    alt: 'Senior Indian specialist discussing digital scans with international patients',
    title: 'Direct Senior Specialist Review',
    caption: 'Apollo · Medanta · Fortis · Max · Manipal',
  },
  {
    src: surgicalSuiteImg,
    alt: 'Modern JCI-accredited robotic and cardiac surgical operating suite in India',
    title: 'Robotic & Minimally Invasive Suites',
    caption: 'JCI & NABH Accredited Clinical Infrastructure',
  },
  {
    src: recoveryRoomImg,
    alt: 'Bright private international patient recovery room in India',
    title: 'Hospitality-Grade Recovery',
    caption: 'Private Suites · Translator & Companion Support',
  },
];

export function TreatmentFinder({ t, onSelectTreatment }: TreatmentFinderProps) {
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>('all');
  const [selectedHub, setSelectedHub] = useState<string>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleTreatments = useMemo(
    () => filterTreatments(TREATMENTS, selectedSpecialty, selectedHub),
    [selectedSpecialty, selectedHub]
  );

  const handleReset = () => {
    setSelectedSpecialty('all');
    setSelectedHub('all');
  };

  return (
    <section id="treatments" className="border-b border-slate-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-3xl">
          <h2
            style={{ textWrap: 'balance' }}
            className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
          >
            {t.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">{t.subtitle}</p>
        </div>

        {/* Filter controls: Specialty + Hub */}
        <div className="mt-8 space-y-4">
          {/* Specialty tabs */}
          <div
            role="group"
            aria-label="Filter by treatment specialty"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 p-1.5"
          >
            <button
              type="button"
              onClick={() => setSelectedSpecialty('all')}
              aria-pressed={selectedSpecialty === 'all'}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[38px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                selectedSpecialty === 'all'
                  ? 'bg-[#0F766E] text-white'
                  : 'text-slate-700 hover:bg-white hover:text-slate-900'
              }`}
            >
              {t.allTreatments}
            </button>
            {TREATMENTS.map((item) => {
              const active = selectedSpecialty === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedSpecialty(item.id)}
                  aria-pressed={active}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[38px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                    active
                      ? 'bg-[#0F766E] text-white'
                      : 'text-slate-700 hover:bg-white hover:text-slate-900'
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>

          {/* Hub filter bar */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-500">{t.hubLabel}:</span>
            <div
              role="group"
              aria-label="Filter by Indian medical hub"
              className="flex flex-wrap items-center gap-1.5"
            >
              <button
                type="button"
                onClick={() => setSelectedHub('all')}
                aria-pressed={selectedHub === 'all'}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[36px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                  selectedHub === 'all'
                    ? 'border-[#0F766E] bg-[#0F766E]/10 text-[#0F766E]'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                {t.allHubs}
              </button>
              {MEDICAL_HUBS.map((hub) => {
                const active = selectedHub === hub;
                return (
                  <button
                    key={hub}
                    type="button"
                    onClick={() => setSelectedHub(hub)}
                    aria-pressed={active}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[36px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                      active
                        ? 'border-[#0F766E] bg-[#0F766E]/10 text-[#0F766E]'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
                    }`}
                  >
                    {hub}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Treatment Cards Grid */}
        {visibleTreatments.length === 0 ? (
          <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-10 text-center">
            <p className="text-base font-semibold text-slate-900">{t.emptyTitle}</p>
            <p className="mt-1 text-sm text-slate-600">{t.emptyBody}</p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-5 inline-flex items-center justify-center rounded-lg bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0D645E] transition-colors"
            >
              {t.resetFilters}
            </button>
          </div>
        ) : (
          <div
            data-testid="treatment-grid"
            className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {visibleTreatments.map((item: TreatmentOption) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 transition-colors duration-150 hover:border-[#0F766E]/50"
              >
                <div>
                  {/* Quiet 1-line unboxed metadata */}
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                    <span>{item.accreditation}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{item.typicalStayDays}</span>
                  </div>

                  <h3 className="mt-2.5 text-lg font-bold tracking-tight text-slate-900">
                    {item.name}
                  </h3>

                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {item.procedureExamples}
                  </p>

                  {/* Cost comparison block */}
                  <div className="mt-5 border-t border-slate-200 pt-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs font-medium text-slate-500">
                        {t.indiaEstimateLabel}
                      </span>
                      <span className="text-xs font-semibold text-[#0F766E] tabular-nums">
                        {item.savingsPercent}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-lg font-semibold text-slate-900 tabular-nums">
                      {item.indiaEstimateUsd}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
                      US / Europe typical: {item.westernCostUsd}
                    </p>
                  </div>

                  {/* Hubs & Partner Hospitals as clean typographic lines */}
                  <div className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-xs text-slate-600">
                    <p>
                      <span className="font-semibold text-slate-800">{t.hubLabel}: </span>
                      {item.hubs.join(' · ')}
                    </p>
                    <p>
                      <span className="font-semibold text-slate-800">{t.hospitalsLabel}: </span>
                      {item.hospitals.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectTreatment(
                        item.name,
                        selectedHub !== 'all' ? (selectedHub as MedicalHub) : item.hubs[0]
                      )
                    }
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#0F766E] bg-white px-4 py-2.5 text-sm font-semibold text-[#0F766E] hover:bg-[#0F766E] hover:text-white transition-colors duration-150 min-h-[42px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
                  >
                    <span>
                      {t.requestEstimateBtn}: {item.name.split(' ')[0]}
                    </span>
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Required Estimate Disclaimer */}
        <div className="mt-8 flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 px-5 py-4">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" aria-hidden="true" />
          <p className="text-sm leading-relaxed text-slate-600">{t.disclaimer}</p>
        </div>

        {/* Partner Hospital Hubs & Clinical Standards Showcase */}
        <div id="hospitals" className="mt-16 border-t border-slate-200 pt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                Accredited Hospital Network Across India
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
                Direct international desk coordination with Apollo Hospitals, Fortis Healthcare, Max
                Super Speciality, Medanta — The Medicity, and Manipal Hospitals across five major
                medical hubs.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <Building2 className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
              <span>Delhi NCR · Mumbai · Chennai · Bengaluru · Hyderabad</span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CLINICAL_HIGHLIGHTS.map((card) => (
              <div
                key={card.title}
                className="overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  {!failedImages[card.src] ? (
                    <img
                      src={card.src}
                      alt={card.alt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [card.src]: true }))
                      }
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-slate-100 p-6 text-center">
                      <Stethoscope className="h-8 w-8 text-[#0F766E]" aria-hidden="true" />
                      <p className="mt-2 text-sm font-semibold text-slate-800">{card.title}</p>
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <p className="text-base font-bold text-slate-900">{card.title}</p>
                  <p className="mt-1 text-xs font-medium text-slate-500">{card.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
