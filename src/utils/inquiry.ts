import { BRAND_CONTACT, TREATMENTS, type MedicalHub, type TreatmentOption } from '../data/treatments';

export interface UtmAttribution {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_country: string;
  landingUrl: string;
}

export interface PatientInquiryInput {
  fullName: string;
  country: string;
  phone: string;
  email: string;
  condition: string;
  preferredCity: string;
  notes: string;
  consentAccepted: boolean;
}

export type InquiryStatus = 'New' | 'New / Test';

export interface PatientInquiryRecord extends PatientInquiryInput {
  id: string;
  createdAt: string;
  status: InquiryStatus;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmCountry: string;
  webhookSynced?: boolean;
}

export interface AdminSettings {
  webhookUrl: string;
  gaMeasurementId: string;
  metaPixelId: string;
  autoOpenWhatsApp: boolean;
}

export const INQUIRIES_STORAGE_KEY = 'medbridge_india_inquiries_v1';
export const UTM_SESSION_KEY = 'medbridge_india_utm_v1';
export const ADMIN_SETTINGS_KEY = 'medbridge_india_settings_v1';
export const ADMIN_DEMO_PIN = '1234';

export const DEFAULT_ADMIN_SETTINGS: AdminSettings = {
  webhookUrl: '',
  gaMeasurementId: '',
  metaPixelId: '',
  autoOpenWhatsApp: false,
};

export const GOOGLE_APPS_SCRIPT_TEMPLATE = `// Code.gs — MedBridge India Lead Receiver & Gmail Notifier
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Timestamp", "Inquiry ID", "Full Name", "Country",
      "Phone / WhatsApp", "Email", "Treatment Needed",
      "Preferred City", "Status", "UTM Source",
      "UTM Campaign", "Consent Given", "Notes"
    ]);
  }

  var data = JSON.parse(e.postData.contents);
  var timestamp = data.createdAt || new Date().toISOString();
  var status = data.status || "New";

  sheet.appendRow([
    timestamp,
    data.id || "",
    data.fullName || "",
    data.country || "",
    data.phone || "",
    data.email || "",
    data.condition || "",
    data.preferredCity || "No Preference",
    status,
    data.utmSource || "direct",
    data.utmCampaign || "",
    data.consentAccepted ? "Yes" : "No",
    data.notes || ""
  ]);

  var cleanPhone = String(data.phone || "").replace(/[^0-9]/g, "");
  var replyWaLink = cleanPhone ? "https://wa.me/" + cleanPhone : "Not provided";

  var subject = "[MedBridge India] " + status + " Inquiry: " + (data.fullName || "Patient") + " (" + (data.condition || "Treatment") + ")";
  var body = [
    "New patient inquiry received on MedBridge India:",
    "",
    "Inquiry ID: " + (data.id || ""),
    "Timestamp: " + timestamp,
    "Status: " + status,
    "Full Name: " + (data.fullName || ""),
    "Country: " + (data.country || ""),
    "Phone / WhatsApp: " + (data.phone || ""),
    "Reply on WhatsApp: " + replyWaLink,
    "Email: " + (data.email || ""),
    "Treatment Needed: " + (data.condition || ""),
    "Preferred Indian City: " + (data.preferredCity || "No Preference"),
    "UTM Source: " + (data.utmSource || "direct"),
    "UTM Campaign: " + (data.utmCampaign || "-"),
    "Notes: " + (data.notes || "-")
  ].join("\\n");

  MailApp.sendEmail("${BRAND_CONTACT.email}", subject, body);

  return ContentService
    .createTextOutput(JSON.stringify({ status: "ok", emailedTo: "${BRAND_CONTACT.email}" }))
    .setMimeType(ContentService.MimeType.JSON);
}`;

export const SEED_INQUIRIES: PatientInquiryRecord[] = [
  {
    id: 'MB-2401',
    fullName: 'Amina Bello',
    country: 'Nigeria',
    phone: '+234 803 555 0192',
    email: 'amina.bello@example.org',
    condition: 'Cardiac Surgery',
    preferredCity: 'Delhi NCR',
    notes: 'Mitral valve replacement evaluation. Echo report ready to share.',
    consentAccepted: true,
    status: 'New',
    utmSource: 'google_ads',
    utmMedium: 'cpc',
    utmCampaign: 'nigeria_cardiac',
    utmCountry: 'Nigeria',
    createdAt: '2026-12-15T09:30:00.000Z',
  },
  {
    id: 'MB-2402',
    fullName: 'Tariq Al-Harthi',
    country: 'Oman',
    phone: '+968 9912 4408',
    email: 'tariq.harthi@example.org',
    condition: 'Orthopedics & Joint Replacement',
    preferredCity: 'Chennai',
    notes: 'Bilateral robotic knee replacement inquiry for father (age 64).',
    consentAccepted: true,
    status: 'New',
    utmSource: 'meta_ads',
    utmMedium: 'paid_social',
    utmCampaign: 'oman_ortho',
    utmCountry: 'Oman',
    createdAt: '2026-12-16T14:15:00.000Z',
  },
];

export interface ValidationErrors {
  fullName?: string;
  country?: string;
  phone?: string;
  email?: string;
  condition?: string;
  consentAccepted?: string;
}

export function validateInquiryInput(input: PatientInquiryInput): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter the patient or representative full name.';
  }
  if (!input.country.trim()) {
    errors.country = 'Please select or enter your country of residence.';
  }

  const digitsOnly = input.phone.replace(/[^\d]/g, '');
  if (!input.phone.trim() || digitsOnly.length < 7) {
    errors.phone = 'Please enter a valid phone or WhatsApp number with country code.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!input.email.trim() || !emailPattern.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!input.condition.trim()) {
    errors.condition = 'Please select the medical condition or treatment needed.';
  }

  if (!input.consentAccepted) {
    errors.consentAccepted =
      'Please check the consent box so our team can contact you regarding your inquiry.';
  }

  return errors;
}

export function parseUtmParams(search: string, landingUrl = ''): UtmAttribution {
  const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);
  return {
    utm_source: params.get('utm_source')?.trim() || '',
    utm_medium: params.get('utm_medium')?.trim() || '',
    utm_campaign: params.get('utm_campaign')?.trim() || '',
    utm_country: params.get('country')?.trim() || '',
    landingUrl,
  };
}

export function loadOrCaptureUtmParams(): UtmAttribution {
  if (typeof window === 'undefined') {
    return parseUtmParams('');
  }
  const fromUrl = parseUtmParams(window.location.search, window.location.href);
  const hasUrlAttribution = Boolean(
    fromUrl.utm_source || fromUrl.utm_medium || fromUrl.utm_campaign || fromUrl.utm_country
  );
  try {
    if (hasUrlAttribution) {
      window.sessionStorage.setItem(UTM_SESSION_KEY, JSON.stringify(fromUrl));
      return fromUrl;
    }
    const stored = window.sessionStorage.getItem(UTM_SESSION_KEY);
    if (stored) {
      return JSON.parse(stored) as UtmAttribution;
    }
  } catch {
    // Ignore storage errors
  }
  return {
    utm_source: 'direct',
    utm_medium: '',
    utm_campaign: '',
    utm_country: '',
    landingUrl: window.location.href,
  };
}

export function filterTreatments(
  treatments: TreatmentOption[],
  selectedSpecialty: string,
  selectedHub: string
): TreatmentOption[] {
  return treatments.filter((item) => {
    const matchesSpecialty = selectedSpecialty === 'all' || item.id === selectedSpecialty;
    const matchesHub =
      selectedHub === 'all' || item.hubs.includes(selectedHub as MedicalHub);
    return matchesSpecialty && matchesHub;
  });
}

export function buildWhatsAppSummaryText(inquiry: PatientInquiryInput): string {
  const lines = [
    `Hello ${BRAND_CONTACT.brandName}, I would like a free treatment plan:`,
    `Name: ${inquiry.fullName.trim()}`,
    `Country: ${inquiry.country.trim()}`,
    `Phone/WhatsApp: ${inquiry.phone.trim()}`,
    `Email: ${inquiry.email.trim()}`,
    `Treatment Needed: ${inquiry.condition.trim()}`,
    `Preferred City: ${inquiry.preferredCity.trim() || 'No Preference'}`,
    inquiry.notes.trim() ? `Notes: ${inquiry.notes.trim()}` : '',
  ].filter(Boolean);

  return lines.join('\n');
}

export function buildWhatsAppInquiryUrl(inquiry: PatientInquiryInput): string {
  return `https://wa.me/${BRAND_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    buildWhatsAppSummaryText(inquiry)
  )}`;
}

export function filterInquiries(
  records: PatientInquiryRecord[],
  query: string,
  countryFilter = 'all',
  sourceFilter = 'all'
): PatientInquiryRecord[] {
  const normalizedQuery = query.trim().toLowerCase();
  const normalizedCountry = countryFilter.trim().toLowerCase();
  const normalizedSource = sourceFilter.trim().toLowerCase();

  return records.filter((record) => {
    const matchesCountry =
      !normalizedCountry ||
      normalizedCountry === 'all' ||
      record.country.toLowerCase() === normalizedCountry;

    if (!matchesCountry) {
      return false;
    }

    const recordSource = (record.utmSource || 'direct').toLowerCase();
    const matchesSource =
      !normalizedSource || normalizedSource === 'all' || recordSource === normalizedSource;

    if (!matchesSource) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    return [
      record.id,
      record.fullName,
      record.country,
      record.phone,
      record.email,
      record.condition,
      record.preferredCity,
      record.notes,
      record.status || 'New',
      record.utmSource,
      record.utmCampaign,
    ].some((field) => (field || '').toLowerCase().includes(normalizedQuery));
  });
}

function escapeCsvCell(value: string): string {
  const safe = String(value ?? '');
  if (/[",\n\r]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}

export function inquiriesToCsv(records: PatientInquiryRecord[]): string {
  const headers = [
    'Inquiry ID',
    'Submitted At',
    'Status',
    'Full Name',
    'Country',
    'Phone / WhatsApp',
    'Email',
    'Treatment Needed',
    'Preferred City',
    'UTM Source',
    'UTM Campaign',
    'Consent Given',
    'Notes',
  ];

  const rows = records.map((r) => [
    r.id,
    r.createdAt,
    r.status || 'New',
    r.fullName,
    r.country,
    r.phone,
    r.email,
    r.condition,
    r.preferredCity || 'No Preference',
    r.utmSource || 'direct',
    r.utmCampaign || '',
    r.consentAccepted ? 'Yes' : 'No',
    r.notes,
  ]);

  const lines = [
    headers.map(escapeCsvCell).join(','),
    ...rows.map((row) => row.map(escapeCsvCell).join(',')),
  ];

  return `\uFEFF${lines.join('\r\n')}`;
}

export function generateInquiryId(existingCount: number, now: Date = new Date()): string {
  const seq = 2401 + existingCount;
  const suffix = String(now.getUTCMilliseconds()).padStart(3, '0');
  return `MB-${seq}-${suffix}`;
}

export function resolveInquiryStatus(input: PatientInquiryInput, isSelfTest = false): InquiryStatus {
  if (
    isSelfTest ||
    input.email.trim().toLowerCase() === BRAND_CONTACT.email.toLowerCase() ||
    /\btest\b/i.test(input.fullName) ||
    /\btest\b/i.test(input.notes)
  ) {
    return 'New / Test';
  }
  return 'New';
}

export function getTreatmentNames(): string[] {
  return TREATMENTS.map((t) => t.name);
}

export function loadStoredInquiries(): PatientInquiryRecord[] {
  if (typeof window === 'undefined' || !window.localStorage) {
    return SEED_INQUIRIES;
  }
  try {
    const raw = window.localStorage.getItem(INQUIRIES_STORAGE_KEY);
    if (raw === null) {
      window.localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(SEED_INQUIRIES));
      return SEED_INQUIRIES;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveStoredInquiries(records: PatientInquiryRecord[]): void {
  if (typeof window === 'undefined' || !window.localStorage) {
    return;
  }
  try {
    window.localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(records));
  } catch {
    // Ignore storage quota exceptions cleanly
  }
}

export function loadAdminSettings(): AdminSettings {
  if (typeof window === 'undefined' || !window.localStorage) {
    return DEFAULT_ADMIN_SETTINGS;
  }
  try {
    const raw = window.localStorage.getItem(ADMIN_SETTINGS_KEY);
    if (!raw) return DEFAULT_ADMIN_SETTINGS;
    return { ...DEFAULT_ADMIN_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_ADMIN_SETTINGS;
  }
}

export function saveAdminSettings(settings: AdminSettings): void {
  if (typeof window === 'undefined' || !window.localStorage) {
    return;
  }
  try {
    window.localStorage.setItem(ADMIN_SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage errors
  }
}

export async function postInquiryToWebhook(
  webhookUrl: string,
  record: PatientInquiryRecord
): Promise<boolean> {
  const trimmed = webhookUrl.trim();
  if (!trimmed) return false;
  try {
    // mode: 'no-cors' + text/plain lets Google Apps Script Web Apps receive e.postData.contents
    // reliably from localhost, preview domains, GitHub Pages, or Vercel without CORS preflight failures.
    const response = await fetch(trimmed, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(record),
    });
    return response.ok || response.type === 'opaque';
  } catch {
    return false;
  }
}
