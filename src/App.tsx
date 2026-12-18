import { useEffect, useState } from 'react';
import { AdminDashboardModal } from './components/AdminDashboardModal';
import { AiGuideWidget } from './components/AiGuideWidget';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HowItWorks } from './components/HowItWorks';
import { InquiryForm } from './components/InquiryForm';
import { LegalModal, type LegalTab } from './components/LegalModal';
import { Navbar } from './components/Navbar';
import { TreatmentFinder } from './components/TreatmentFinder';
import {
  BRAND_CONTACT,
  type MedicalHub,
} from './data/treatments';
import { TRANSLATIONS, type LanguageCode } from './data/translations';
import {
  generateInquiryId,
  loadAdminSettings,
  loadOrCaptureUtmParams,
  loadStoredInquiries,
  postInquiryToWebhook,
  resolveInquiryStatus,
  saveAdminSettings,
  saveStoredInquiries,
  type AdminSettings,
  type PatientInquiryInput,
  type PatientInquiryRecord,
  type UtmAttribution,
} from './utils/inquiry';
import {
  isValidGaId,
  isValidMetaPixelId,
  trackLeadConversion,
  trackWhatsAppContact,
} from './utils/tracking';

export default function App() {
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [inquiries, setInquiries] = useState<PatientInquiryRecord[]>(() =>
    loadStoredInquiries()
  );
  const [utmAttribution] = useState<UtmAttribution>(() => loadOrCaptureUtmParams());
  const [adminSettings, setAdminSettings] = useState<AdminSettings>(() => loadAdminSettings());
  const [adminOpen, setAdminOpen] = useState(false);
  const [aiGuideOpen, setAiGuideOpen] = useState(false);
  const [legalTab, setLegalTab] = useState<LegalTab | null>(null);
  const [preselectedCondition, setPreselectedCondition] = useState('');
  const [preselectedCity, setPreselectedCity] = useState('');
  const [webhookStatus, setWebhookStatus] = useState<'idle' | 'syncing' | 'synced' | 'failed'>(
    'idle'
  );

  const t = TRANSLATIONS[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = t.dir;
  }, [language, t.dir]);

  useEffect(() => {
    const gaId = adminSettings.gaMeasurementId.trim();
    if (!isValidGaId(gaId)) return;
    if (document.getElementById('medbridge-ga4-script')) return;

    const script = document.createElement('script');
    script.id = 'medbridge-ga4-script';
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
    document.head.appendChild(script);

    const w = window as unknown as {
      dataLayer?: unknown[];
      gtag?: (...args: unknown[]) => void;
    };
    w.dataLayer = w.dataLayer || [];
    const gtag = (...args: unknown[]) => {
      w.dataLayer?.push(args);
    };
    w.gtag = gtag;
    gtag('js', new Date());
    gtag('config', gaId);
  }, [adminSettings.gaMeasurementId]);

  useEffect(() => {
    const pixelId = adminSettings.metaPixelId.trim();
    if (!isValidMetaPixelId(pixelId)) return;
    if (document.getElementById('medbridge-meta-pixel')) return;

    const script = document.createElement('script');
    script.id = 'medbridge-meta-pixel';
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    const w = window as unknown as {
      fbq?: ((...args: unknown[]) => void) & { queue?: unknown[]; loaded?: boolean; version?: string };
      _fbq?: unknown;
    };
    if (!w.fbq) {
      const n = function (...args: unknown[]) {
        n.queue?.push(args);
      } as ((...args: unknown[]) => void) & { queue?: unknown[]; loaded?: boolean; version?: string };
      n.queue = [];
      n.loaded = true;
      n.version = '2.0';
      w.fbq = n;
      w._fbq = n;
    }
    document.head.appendChild(script);
    w.fbq('init', pixelId);
    w.fbq('track', 'PageView');
  }, [adminSettings.metaPixelId]);

  // Fire Contact conversion event on any WhatsApp button/link click across the site
  useEffect(() => {
    const handleDocumentClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href*="wa.me"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const label =
        anchor.getAttribute('aria-label') || anchor.textContent?.trim() || 'WhatsApp Link';
      trackWhatsAppContact(label, adminSettings);
    };
    document.addEventListener('click', handleDocumentClick);
    return () => document.removeEventListener('click', handleDocumentClick);
  }, [adminSettings]);

  const handleSelectTreatment = (treatmentName: string, preferredHub?: MedicalHub) => {
    setPreselectedCondition(treatmentName);
    if (preferredHub) {
      setPreselectedCity(preferredHub);
    }
    const target = document.getElementById('inquiry-form');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleInquirySubmit = (
    input: PatientInquiryInput,
    options?: { isSelfTest?: boolean; utmSourceOverride?: string }
  ): PatientInquiryRecord => {
    const record: PatientInquiryRecord = {
      ...input,
      id: generateInquiryId(inquiries.length),
      createdAt: new Date().toISOString(),
      status: resolveInquiryStatus(input, options?.isSelfTest),
      utmSource: options?.utmSourceOverride || utmAttribution.utm_source || 'direct',
      utmMedium: utmAttribution.utm_medium || '',
      utmCampaign: utmAttribution.utm_campaign || '',
      utmCountry: utmAttribution.utm_country || '',
    };

    const nextList = [record, ...inquiries];
    setInquiries(nextList);
    saveStoredInquiries(nextList);
    trackLeadConversion(record, adminSettings);

    if (adminSettings.webhookUrl.trim()) {
      setWebhookStatus('syncing');
      void postInquiryToWebhook(adminSettings.webhookUrl, record).then((ok) => {
        setWebhookStatus(ok ? 'synced' : 'failed');
        setInquiries((prev) => {
          const updated = prev.map((item) =>
            item.id === record.id ? { ...item, webhookSynced: ok } : item
          );
          saveStoredInquiries(updated);
          return updated;
        });
      });
    } else {
      setWebhookStatus('idle');
    }

    return record;
  };

  const handleSendTestLead = (): PatientInquiryRecord => {
    return handleInquirySubmit(
      {
        fullName: 'Mohit Sharma (Self-Test)',
        country: 'Nigeria',
        phone: BRAND_CONTACT.phoneDisplay,
        email: BRAND_CONTACT.email,
        condition: 'Cardiac Surgery',
        preferredCity: 'Delhi NCR',
        notes: 'Owner verification test lead from Admin Dashboard.',
        consentAccepted: true,
      },
      { isSelfTest: true, utmSourceOverride: 'admin_self_test' }
    );
  };

  const handleClearAllInquiries = () => {
    setInquiries([]);
    saveStoredInquiries([]);
  };

  const handleSaveSettings = (next: AdminSettings) => {
    setAdminSettings(next);
    saveAdminSettings(next);
  };

  const hideFloatingDock = adminOpen || aiGuideOpen || legalTab !== null;

  return (
    <div dir={t.dir} className="min-h-screen bg-[#F8FAFC] text-[#1E293B]">
      <Navbar t={t.nav} />

      <main>
        <HeroSection
          t={t.hero}
          tagline={t.tagline}
          language={language}
          onLanguageChange={setLanguage}
        />

        <TreatmentFinder
          t={t.finder}
          onSelectTreatment={handleSelectTreatment}
        />

        <HowItWorks t={t.howItWorks} />

        <InquiryForm
          t={t.form}
          preselectedCondition={preselectedCondition}
          preselectedCity={preselectedCity}
          preselectedCountry={utmAttribution.utm_country}
          webhookConfigured={Boolean(adminSettings.webhookUrl.trim())}
          autoOpenWhatsApp={adminSettings.autoOpenWhatsApp}
          webhookStatus={webhookStatus}
          onSubmitInquiry={(input) => handleInquirySubmit(input)}
        />
      </main>

      <Footer
        onOpenAdmin={() => setAdminOpen(true)}
        onOpenLegal={(tab) => setLegalTab(tab)}
      />

      {!hideFloatingDock && (
        <FloatingWhatsApp
          label={t.floatingWhatsapp}
          aiGuideLabel={t.aiGuideLabel}
          onOpenAiGuide={() => setAiGuideOpen(true)}
        />
      )}

      <AiGuideWidget
        isOpen={aiGuideOpen}
        onClose={() => setAiGuideOpen(false)}
        language={language}
      />

      <LegalModal initialTab={legalTab} onClose={() => setLegalTab(null)} />

      <AdminDashboardModal
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        inquiries={inquiries}
        onClearAll={handleClearAllInquiries}
        onSendTestLead={handleSendTestLead}
        settings={adminSettings}
        onSaveSettings={handleSaveSettings}
      />
    </div>
  );
}
