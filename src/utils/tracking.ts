import type { AdminSettings, PatientInquiryRecord } from './inquiry';

export const CUSTOM_DOMAIN = 'medbridgeindia.online';
export const CANONICAL_URL = `https://${CUSTOM_DOMAIN}/`;

export const GITHUB_PAGES_A_RECORDS = [
  '185.199.108.153',
  '185.199.109.153',
  '185.199.110.153',
  '185.199.111.153',
] as const;

export function isValidGaId(id: string): boolean {
  return /^G-[A-Z0-9]+$/i.test(id.trim());
}

export function isValidMetaPixelId(id: string): boolean {
  return /^\d{8,20}$/.test(id.trim());
}

interface TrackingWindow {
  fbq?: (...args: unknown[]) => void;
  gtag?: (...args: unknown[]) => void;
}

function getTrackingWindow(): TrackingWindow | undefined {
  if (typeof window === 'undefined') {
    return undefined;
  }
  return window as unknown as TrackingWindow;
}

export function trackLeadConversion(
  record: Pick<PatientInquiryRecord, 'id' | 'condition' | 'country' | 'utmSource' | 'status'>,
  settings: Pick<AdminSettings, 'gaMeasurementId' | 'metaPixelId'>,
  win: TrackingWindow | undefined = getTrackingWindow()
): { metaFired: boolean; gaFired: boolean } {
  const hasMeta = isValidMetaPixelId(settings.metaPixelId);
  const hasGa = isValidGaId(settings.gaMeasurementId);
  let metaFired = false;
  let gaFired = false;

  if (hasMeta && typeof win?.fbq === 'function') {
    win.fbq('track', 'Lead', {
      content_name: record.condition,
      content_category: 'Medical Tourism Inquiry',
      country: record.country,
      source: record.utmSource || 'direct',
      lead_id: record.id,
    });
    metaFired = true;
  }

  if (hasGa && typeof win?.gtag === 'function') {
    win.gtag('event', 'generate_lead', {
      event_category: 'inquiry',
      event_label: record.condition,
      country: record.country,
      lead_source: record.utmSource || 'direct',
      lead_status: record.status,
    });
    gaFired = true;
  }

  return { metaFired, gaFired };
}

export function trackWhatsAppContact(
  label: string,
  settings: Pick<AdminSettings, 'gaMeasurementId' | 'metaPixelId'>,
  win: TrackingWindow | undefined = getTrackingWindow()
): { metaFired: boolean; gaFired: boolean } {
  const hasMeta = isValidMetaPixelId(settings.metaPixelId);
  const hasGa = isValidGaId(settings.gaMeasurementId);
  let metaFired = false;
  let gaFired = false;

  if (hasMeta && typeof win?.fbq === 'function') {
    win.fbq('track', 'Contact', {
      content_name: label || 'WhatsApp Click',
      contact_channel: 'WhatsApp',
    });
    metaFired = true;
  }

  if (hasGa && typeof win?.gtag === 'function') {
    win.gtag('event', 'contact', {
      event_category: 'whatsapp',
      event_label: label || 'WhatsApp Click',
      method: 'WhatsApp',
    });
    gaFired = true;
  }

  return { metaFired, gaFired };
}
