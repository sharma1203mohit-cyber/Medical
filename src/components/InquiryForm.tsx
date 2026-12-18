import { useEffect, useState, type FormEvent } from 'react';
import { Check, CheckCircle2, Copy, MessageCircle, Send } from 'lucide-react';
import {
  BRAND_CONTACT,
  MEDICAL_HUBS,
  MEDICAL_TOURISM_COUNTRIES,
  TREATMENTS,
} from '../data/treatments';
import type { TranslationBundle } from '../data/translations';
import {
  buildWhatsAppInquiryUrl,
  buildWhatsAppSummaryText,
  validateInquiryInput,
  type PatientInquiryInput,
  type PatientInquiryRecord,
  type ValidationErrors,
} from '../utils/inquiry';

interface InquiryFormProps {
  t: TranslationBundle['form'];
  preselectedCondition: string;
  preselectedCity: string;
  preselectedCountry?: string;
  webhookConfigured?: boolean;
  autoOpenWhatsApp?: boolean;
  webhookStatus?: 'idle' | 'syncing' | 'synced' | 'failed';
  onSubmitInquiry: (input: PatientInquiryInput) => PatientInquiryRecord;
}

const INITIAL_FORM: PatientInquiryInput = {
  fullName: '',
  country: '',
  phone: '',
  email: '',
  condition: '',
  preferredCity: '',
  notes: '',
  consentAccepted: false,
};

function resolveCountrySelection(rawCountry?: string): {
  selectValue: string;
  otherValue: string;
  resolvedCountry: string;
} {
  const trimmed = (rawCountry || '').trim();
  if (!trimmed) {
    return { selectValue: '', otherValue: '', resolvedCountry: '' };
  }
  const matched = MEDICAL_TOURISM_COUNTRIES.find(
    (c) => c !== 'Other' && c.toLowerCase() === trimmed.toLowerCase()
  );
  if (matched) {
    return { selectValue: matched, otherValue: '', resolvedCountry: matched };
  }
  return { selectValue: 'Other', otherValue: trimmed, resolvedCountry: trimmed };
}

export function InquiryForm({
  t,
  preselectedCondition,
  preselectedCity,
  preselectedCountry,
  webhookConfigured = false,
  autoOpenWhatsApp = false,
  webhookStatus = 'idle',
  onSubmitInquiry,
}: InquiryFormProps) {
  const initialCountry = resolveCountrySelection(preselectedCountry);
  const [formState, setFormState] = useState<PatientInquiryInput>({
    ...INITIAL_FORM,
    country: initialCountry.resolvedCountry,
  });
  const [countrySelect, setCountrySelect] = useState<string>(initialCountry.selectValue);
  const [otherCountry, setOtherCountry] = useState<string>(initialCountry.otherValue);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<PatientInquiryRecord | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    if (preselectedCondition || preselectedCity) {
      setFormState((prev) => ({
        ...prev,
        condition: preselectedCondition || prev.condition,
        preferredCity: preselectedCity || prev.preferredCity,
      }));
      setSubmittedRecord(null);
    }
  }, [preselectedCondition, preselectedCity]);

  useEffect(() => {
    if (preselectedCountry) {
      const next = resolveCountrySelection(preselectedCountry);
      setCountrySelect(next.selectValue);
      setOtherCountry(next.otherValue);
      setFormState((prev) => ({
        ...prev,
        country: prev.country || next.resolvedCountry,
      }));
    }
  }, [preselectedCountry]);

  const handleFieldChange = (field: keyof PatientInquiryInput, value: string | boolean) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof ValidationErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleCountrySelectChange = (value: string) => {
    setCountrySelect(value);
    if (value === 'Other') {
      handleFieldChange('country', otherCountry.trim());
    } else {
      setOtherCountry('');
      handleFieldChange('country', value);
    }
  };

  const handleOtherCountryChange = (value: string) => {
    setOtherCountry(value);
    handleFieldChange('country', value);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateInquiryInput(formState);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const saved = onSubmitInquiry(formState);
    setSubmittedRecord(saved);
    setCopiedSummary(false);
    setErrors({});

    if (autoOpenWhatsApp && typeof document !== 'undefined') {
      const link = document.createElement('a');
      link.href = buildWhatsAppInquiryUrl(saved);
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleCopySummary = async () => {
    if (!submittedRecord) return;
    try {
      await navigator.clipboard.writeText(buildWhatsAppSummaryText(submittedRecord));
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      setCopiedSummary(false);
    }
  };

  const handleResetForNew = () => {
    const resetCountry = resolveCountrySelection(preselectedCountry);
    setCountrySelect(resetCountry.selectValue);
    setOtherCountry(resetCountry.otherValue);
    setFormState({
      ...INITIAL_FORM,
      country: resetCountry.resolvedCountry,
    });
    setErrors({});
    setCopiedSummary(false);
    setSubmittedRecord(null);
  };

  return (
    <section id="inquiry-form" className="border-b border-slate-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left column: Context & Direct Desk reassurance */}
          <div className="lg:col-span-5">
            <h2
              style={{ textWrap: 'balance' }}
              className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
            >
              {t.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">{t.subtitle}</p>

            <div className="mt-8 space-y-4 border-t border-slate-200 pt-6 text-sm text-slate-600">
              <div>
                <p className="font-semibold text-slate-900">What You Receive Free of Charge</p>
                <p className="mt-1 leading-relaxed">
                  Written treatment plan from 2–3 accredited specialists, transparent approximate
                  package estimate, and official medical visa invitation guidance.
                </p>
              </div>
              <div>
                <p className="font-semibold text-slate-900">Direct International Patient Desk</p>
                <p className="mt-1 font-mono text-xs text-slate-700 tabular-nums" dir="ltr">
                  Phone / WhatsApp: {BRAND_CONTACT.phoneDisplay}
                </p>
                <p className="mt-1 text-xs text-slate-700">Email: {BRAND_CONTACT.email}</p>
              </div>
            </div>
          </div>

          {/* Right column: Form or Confirmation panel */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
              {submittedRecord ? (
                <div data-testid="inquiry-confirmation" className="space-y-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-[#0F766E]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">{t.confirmedTitle}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {t.confirmedBody}
                      </p>
                      <p className="mt-2 text-xs font-medium text-[#0F766E]">
                        {webhookConfigured
                          ? webhookStatus === 'syncing'
                            ? `Sending notification to ${BRAND_CONTACT.email} and Google Sheets...`
                            : webhookStatus === 'synced'
                              ? `Logged locally and dispatched to ${BRAND_CONTACT.email} via Google Sheets webhook.`
                              : `Saved locally in browser; webhook request queued for ${BRAND_CONTACT.email}.`
                          : `Saved locally in browser. Forward on WhatsApp below (or set your Apps Script webhook in Admin to email ${BRAND_CONTACT.email} automatically).`}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-lg border border-slate-200 bg-white p-4 text-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-mono text-xs font-semibold text-[#0F766E] tabular-nums">
                        Reference ID: {submittedRecord.id}
                      </p>
                      <p className="font-mono text-xs font-medium text-slate-500">
                        Status: {submittedRecord.status}
                      </p>
                    </div>
                    <dl className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <div>
                        <dt className="text-xs text-slate-500">{t.fullName}</dt>
                        <dd className="font-medium text-slate-900">{submittedRecord.fullName}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">{t.country}</dt>
                        <dd className="font-medium text-slate-900">{submittedRecord.country}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">{t.condition}</dt>
                        <dd className="font-medium text-slate-900">{submittedRecord.condition}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">{t.preferredCity}</dt>
                        <dd className="font-medium text-slate-900">
                          {submittedRecord.preferredCity || t.noPreference}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppInquiryUrl(submittedRecord)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#25D366] bg-[#25D366]/18 px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-[#25D366]/28 transition-colors min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
                      <span>{t.sendWhatsAppBtn}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => void handleCopySummary()}
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors min-h-[44px]"
                    >
                      {copiedSummary ? (
                        <>
                          <Check className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
                          <span>{t.copiedWhatsAppBtn}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 text-slate-600" aria-hidden="true" />
                          <span>{t.copyWhatsAppBtn}</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleResetForNew}
                      className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors min-h-[44px]"
                    >
                      {t.newInquiryBtn}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="patient-full-name"
                        className="block text-sm font-semibold text-slate-800"
                      >
                        {t.fullName} <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="patient-full-name"
                        name="fullName"
                        type="text"
                        required
                        value={formState.fullName}
                        onChange={(e) => handleFieldChange('fullName', e.target.value)}
                        placeholder="e.g., Amina Bello"
                        aria-invalid={Boolean(errors.fullName)}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20 min-h-[44px]"
                      />
                      {errors.fullName && (
                        <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="patient-country"
                        className="block text-sm font-semibold text-slate-800"
                      >
                        {t.country} <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="patient-country"
                        name="country"
                        required
                        value={countrySelect}
                        onChange={(e) => handleCountrySelectChange(e.target.value)}
                        aria-invalid={Boolean(errors.country)}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20 min-h-[44px]"
                      >
                        <option value="">Select country...</option>
                        {MEDICAL_TOURISM_COUNTRIES.map((countryName) => (
                          <option key={countryName} value={countryName}>
                            {countryName}
                          </option>
                        ))}
                      </select>

                      {countrySelect === 'Other' && (
                        <input
                          id="patient-country-other"
                          name="countryOther"
                          type="text"
                          value={otherCountry}
                          onChange={(e) => handleOtherCountryChange(e.target.value)}
                          placeholder={t.countryOther}
                          aria-label={t.countryOther}
                          className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20 min-h-[44px]"
                        />
                      )}

                      {errors.country && (
                        <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                          {errors.country}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="patient-phone"
                        className="block text-sm font-semibold text-slate-800"
                      >
                        {t.phone} <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="patient-phone"
                        name="phone"
                        type="tel"
                        required
                        dir="ltr"
                        value={formState.phone}
                        onChange={(e) => handleFieldChange('phone', e.target.value)}
                        placeholder="+971 50 123 4567"
                        aria-invalid={Boolean(errors.phone)}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-sm text-slate-900 placeholder:font-sans placeholder:text-slate-400 focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20 min-h-[44px]"
                      />
                      {errors.phone && (
                        <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="patient-email"
                        className="block text-sm font-semibold text-slate-800"
                      >
                        {t.email} <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="patient-email"
                        name="email"
                        type="email"
                        required
                        dir="ltr"
                        value={formState.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        placeholder="patient@example.com"
                        aria-invalid={Boolean(errors.email)}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20 min-h-[44px]"
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="patient-condition"
                        className="block text-sm font-semibold text-slate-800"
                      >
                        {t.condition} <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="patient-condition"
                        name="condition"
                        required
                        value={formState.condition}
                        onChange={(e) => handleFieldChange('condition', e.target.value)}
                        aria-invalid={Boolean(errors.condition)}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20 min-h-[44px]"
                      >
                        <option value="">Select a specialty...</option>
                        {TREATMENTS.map((item) => (
                          <option key={item.id} value={item.name}>
                            {item.name}
                          </option>
                        ))}
                        <option value="Other / Multiple Conditions">
                          Other / Multiple Conditions
                        </option>
                      </select>
                      {errors.condition && (
                        <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                          {errors.condition}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="patient-city"
                        className="block text-sm font-semibold text-slate-800"
                      >
                        {t.preferredCity}
                      </label>
                      <select
                        id="patient-city"
                        name="preferredCity"
                        value={formState.preferredCity}
                        onChange={(e) => handleFieldChange('preferredCity', e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20 min-h-[44px]"
                      >
                        <option value="">{t.noPreference}</option>
                        {MEDICAL_HUBS.map((hub) => (
                          <option key={hub} value={hub}>
                            {hub}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="patient-notes"
                      className="block text-sm font-semibold text-slate-800"
                    >
                      {t.notes}
                    </label>
                    <textarea
                      id="patient-notes"
                      name="notes"
                      rows={3}
                      value={formState.notes}
                      onChange={(e) => handleFieldChange('notes', e.target.value)}
                      placeholder="Briefly share diagnosis, patient age, or preferred travel dates..."
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
                    />
                  </div>

                  {/* Mandatory Unticked Ad-Compliant Consent Checkbox */}
                  <div className="rounded-lg border border-slate-200 bg-white p-3.5">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        id="patient-consent"
                        name="consentAccepted"
                        type="checkbox"
                        checked={formState.consentAccepted}
                        onChange={(e) => handleFieldChange('consentAccepted', e.target.checked)}
                        aria-invalid={Boolean(errors.consentAccepted)}
                        className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-[#0F766E] focus:ring-[#0F766E]"
                      />
                      <span className="text-xs leading-relaxed text-slate-700">
                        {t.consentLabel} <span className="text-red-600">*</span>
                      </span>
                    </label>
                    {errors.consentAccepted && (
                      <p role="alert" className="mt-1.5 pl-7 text-xs font-medium text-red-700">
                        {errors.consentAccepted}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#0D645E] transition-colors duration-150 min-h-[46px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{t.submitBtn}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
