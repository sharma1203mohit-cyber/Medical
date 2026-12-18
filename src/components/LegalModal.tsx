import { useEffect, useState } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { BRAND_CONTACT } from '../data/treatments';

export type LegalTab = 'privacy' | 'terms' | 'disclaimer';

interface LegalModalProps {
  initialTab: LegalTab | null;
  onClose: () => void;
}

const TABS: Array<{ id: LegalTab; label: string }> = [
  { id: 'privacy', label: 'Privacy Policy' },
  { id: 'terms', label: 'Terms of Service' },
  { id: 'disclaimer', label: 'Medical Disclaimer' },
];

export function LegalModal({ initialTab, onClose }: LegalModalProps) {
  const [activeTab, setActiveTab] = useState<LegalTab>(initialTab || 'privacy');

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  useEffect(() => {
    if (!initialTab) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [initialTab, onClose]);

  if (!initialTab) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-xs"
    >
      <div className="max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-[#0F766E]" aria-hidden="true" />
            <h2 id="legal-modal-title" className="text-lg font-bold text-slate-900">
              {BRAND_CONTACT.brandName} — Compliance &amp; Legal Information
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal dialog"
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 min-h-[40px] min-w-[40px]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="border-b border-slate-200 bg-slate-50 px-6 py-3">
          <div role="tablist" aria-label="Legal documents" className="flex flex-wrap gap-2">
            {TABS.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors min-h-[36px] ${
                    selected
                      ? 'bg-[#0F766E] text-white'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-4 p-6 text-sm leading-relaxed text-slate-700">
          {activeTab === 'privacy' && (
            <div className="space-y-4">
              <h3 className="text-base font-bold text-slate-900">Privacy Policy</h3>
              <p>
                <strong>{BRAND_CONTACT.brandName}</strong> respects the confidentiality of every
                international patient inquiry. We collect only the contact and treatment details
                you voluntarily submit through our International Patient Inquiry Form (such as full
                name, country, phone/WhatsApp number, email address, treatment specialty, preferred
                city, and optional medical notes), along with campaign attribution parameters (
                <code className="font-mono text-xs">utm_source</code>,{' '}
                <code className="font-mono text-xs">utm_campaign</code>) if you arrived from an
                advertisement.
              </p>
              <p>
                <strong>Consent &amp; Use of Information:</strong> We contact you via WhatsApp or
                email solely after you check the explicit consent box on our form. Your inquiry
                details are used exclusively to coordinate specialist evaluations, approximate cost
                estimates, and medical visa invitation letters with accredited Indian hospitals.
              </p>
              <p>
                <strong>Storage &amp; Data Rights:</strong> Inquiries are stored in your browser
                session and, when configured by the site coordinator, forwarded securely to a
                designated coordination spreadsheet. We never sell or rent personal contact details
                to third-party marketers. To request access, correction, or deletion of your
                inquiry data, email{' '}
                <a
                  href={`mailto:${BRAND_CONTACT.email}`}
                  className="font-semibold text-[#0F766E] underline"
                >
                  {BRAND_CONTACT.email}
                </a>{' '}
                or contact <span dir="ltr">{BRAND_CONTACT.phoneDisplay}</span>.
              </p>
            </div>
          )}

          {activeTab === 'terms' && (
            <div className="space-y-4">
              <h3 className="text-base font-bold text-slate-900">Terms of Service</h3>
              <p>
                <strong>Role of {BRAND_CONTACT.brandName}:</strong> {BRAND_CONTACT.brandName}{' '}
                operates strictly as an independent international medical travel and patient
                coordination facilitator. We are not a hospital, clinic, or licensed medical
                practitioner.
              </p>
              <p>
                <strong>Hospital &amp; Clinical Agreements:</strong> All medical consultations,
                diagnostic procedures, surgeries, admissions, and payments occur directly between
                the patient and the selected JCI/NABH accredited hospital in India. Hospital stay
                durations and cost ranges listed on this website are indicative estimates for
                standard cases and may vary following formal clinical review.
              </p>
              <p>
                <strong>User Responsibilities:</strong> Patients and families are responsible for
                providing accurate medical histories, maintaining valid travel passports, and
                complying with Indian e-Medical Visa regulations.
              </p>
            </div>
          )}

          {activeTab === 'disclaimer' && (
            <div className="space-y-4">
              <h3 className="text-base font-bold text-slate-900">Medical Disclaimer</h3>
              <p>
                <strong>Informational Purpose Only:</strong> All content published on{' '}
                {BRAND_CONTACT.brandName}—including specialty descriptions, approximate USD cost
                comparisons, typical stay estimates, and responses from the MedBridge AI Guide—is
                provided for general educational and travel-planning purposes only. Nothing on this
                site constitutes medical advice, clinical diagnosis, or a treatment prescription.
              </p>
              <p>
                <strong>No Guaranteed Outcomes:</strong> Medical procedures carry individual clinical
                risks. {BRAND_CONTACT.brandName} makes no guarantees regarding clinical outcomes,
                recovery timelines, or surgical eligibility. A formal diagnosis and final itemized
                treatment plan can only be provided by an accredited specialist physician after
                reviewing your medical reports and examining the patient.
              </p>
              <p>
                <strong>Medical Emergencies:</strong> Do not use this website or WhatsApp desk for
                life-threatening medical emergencies. Seek immediate care from your nearest local
                emergency medical service.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
