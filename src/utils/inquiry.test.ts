import test from 'node:test';
import assert from 'node:assert/strict';
import { TREATMENTS } from '../data/treatments';
import {
  buildWhatsAppInquiryUrl,
  buildWhatsAppSummaryText,
  filterInquiries,
  filterTreatments,
  GOOGLE_APPS_SCRIPT_TEMPLATE,
  inquiriesToCsv,
  parseUtmParams,
  resolveInquiryStatus,
  validateInquiryInput,
  type PatientInquiryRecord,
} from './inquiry';

test('validateInquiryInput catches missing required fields, invalid email/phone, and unchecked consent', () => {
  const errors = validateInquiryInput({
    fullName: '',
    country: '',
    phone: '123',
    email: 'invalid-email',
    condition: '',
    preferredCity: '',
    notes: '',
    consentAccepted: false,
  });

  assert.ok(errors.fullName);
  assert.ok(errors.country);
  assert.ok(errors.phone);
  assert.ok(errors.email);
  assert.ok(errors.condition);
  assert.ok(errors.consentAccepted);
});

test('validateInquiryInput accepts valid international inquiry input with consent', () => {
  const errors = validateInquiryInput({
    fullName: 'Samuel Okafor',
    country: 'Nigeria',
    phone: '+234 809 112 3344',
    email: 'samuel.okafor@example.com',
    condition: 'Cardiac Surgery',
    preferredCity: 'Delhi NCR',
    notes: 'Valve replacement',
    consentAccepted: true,
  });

  assert.deepEqual(errors, {});
});

test('parseUtmParams extracts utm_source, utm_campaign, and country cleanly', () => {
  const utm = parseUtmParams(
    '?utm_source=google_ads&utm_medium=cpc&utm_campaign=nigeria_cardiac&country=Nigeria',
    'https://medbridgeindia.example/?utm_source=google_ads'
  );
  assert.equal(utm.utm_source, 'google_ads');
  assert.equal(utm.utm_medium, 'cpc');
  assert.equal(utm.utm_campaign, 'nigeria_cardiac');
  assert.equal(utm.utm_country, 'Nigeria');
});

test('filterTreatments filters accurately by specialty and hub', () => {
  const cardiacInChennai = filterTreatments(TREATMENTS, 'cardiac', 'Chennai');
  assert.equal(cardiacInChennai.length, 1);
  assert.equal(cardiacInChennai[0].id, 'cardiac');

  const dentalInHyderabad = filterTreatments(TREATMENTS, 'dental_cosmetic', 'Hyderabad');
  assert.equal(dentalInHyderabad.length, 0);

  const allInMumbai = filterTreatments(TREATMENTS, 'all', 'Mumbai');
  assert.ok(allInMumbai.length >= 4);
});

test('buildWhatsAppInquiryUrl and summary include formatted patient details and brand number', () => {
  const sample = {
    fullName: 'Fatima Zahra',
    country: 'UAE',
    phone: '+971 50 123 4567',
    email: 'fatima@example.com',
    condition: 'Fertility & IVF',
    preferredCity: 'Mumbai',
    notes: 'Prefer female specialist',
    consentAccepted: true,
  };

  const summary = buildWhatsAppSummaryText(sample);
  assert.ok(summary.includes('Fatima Zahra'));
  assert.ok(summary.includes('Fertility & IVF'));

  const url = buildWhatsAppInquiryUrl(sample);
  assert.ok(url.startsWith('https://wa.me/919354542787?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.equal(decoded, summary);
});

test('inquiriesToCsv escapes commas/quotes, includes Status/UTM/consent columns, and prepends UTF-8 BOM', () => {
  const sample: PatientInquiryRecord[] = [
    {
      id: 'MB-2401',
      fullName: 'John, Jr.',
      country: 'Kenya',
      phone: '+254 712 345678',
      email: 'john@example.com',
      condition: 'Orthopedics & Joint Replacement',
      preferredCity: 'Bengaluru',
      notes: 'Said "urgent" knee surgery',
      consentAccepted: true,
      status: 'New / Test',
      utmSource: 'google_ads',
      utmMedium: 'cpc',
      utmCampaign: 'kenya_ortho',
      utmCountry: 'Kenya',
      createdAt: '2026-12-16T10:00:00.000Z',
    },
  ];

  const csv = inquiriesToCsv(sample);
  assert.ok(csv.startsWith('\uFEFFInquiry ID,Submitted At,Status,Full Name'));
  assert.ok(csv.includes('UTM Source,UTM Campaign,Consent Given,Notes'));
  assert.ok(csv.includes('"John, Jr."'));
  assert.ok(csv.includes('"Said ""urgent"" knee surgery"'));
  assert.ok(csv.includes('New / Test'));
  assert.ok(csv.includes('google_ads,kenya_ortho,Yes'));
});

test('filterInquiries matches across search query, country filter, and source filter', () => {
  const records: PatientInquiryRecord[] = [
    {
      id: 'MB-2401',
      fullName: 'Amina Bello',
      country: 'Nigeria',
      phone: '+234 803 555 0192',
      email: 'amina@example.org',
      condition: 'Cardiac Surgery',
      preferredCity: 'Delhi NCR',
      notes: '',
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
      email: 'tariq@example.org',
      condition: 'Oncology & Cancer Care',
      preferredCity: 'Chennai',
      notes: '',
      consentAccepted: true,
      status: 'New',
      utmSource: 'meta_ads',
      utmMedium: 'paid_social',
      utmCampaign: 'oman_oncology',
      utmCountry: 'Oman',
      createdAt: '2026-12-16T14:15:00.000Z',
    },
  ];

  assert.equal(filterInquiries(records, 'oman').length, 1);
  assert.equal(filterInquiries(records, 'cardiac').length, 1);
  assert.equal(filterInquiries(records, '', 'Oman').length, 1);
  assert.equal(filterInquiries(records, '', 'all', 'meta_ads').length, 1);
  assert.equal(filterInquiries(records, 'google_ads', 'Nigeria', 'google_ads').length, 1);
  assert.equal(filterInquiries(records, '', 'all', 'all').length, 2);
});

test('resolveInquiryStatus marks self-test or owner emails as New / Test and includes MailApp in Code.gs', () => {
  assert.equal(
    resolveInquiryStatus({
      fullName: 'Mohit Sharma',
      country: 'India',
      phone: '+91 9354542787',
      email: 'sharma1203mohit@gmail.com',
      condition: 'Cardiac Surgery',
      preferredCity: 'Delhi NCR',
      notes: 'Checking flow',
      consentAccepted: true,
    }),
    'New / Test'
  );
  assert.ok(GOOGLE_APPS_SCRIPT_TEMPLATE.includes('MailApp.sendEmail("sharma1203mohit@gmail.com"'));
  assert.ok(GOOGLE_APPS_SCRIPT_TEMPLATE.includes('https://wa.me/'));
});
