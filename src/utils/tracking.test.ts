import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CUSTOM_DOMAIN,
  GITHUB_PAGES_A_RECORDS,
  isValidGaId,
  isValidMetaPixelId,
  trackLeadConversion,
  trackWhatsAppContact,
} from './tracking';

test('validates GA4 Measurement IDs and Meta Pixel IDs accurately', () => {
  assert.equal(isValidGaId('G-AB12CD34EF'), true);
  assert.equal(isValidGaId('UA-12345-1'), false);
  assert.equal(isValidGaId(''), false);

  assert.equal(isValidMetaPixelId('123456789012345'), true);
  assert.equal(isValidMetaPixelId('abc12345'), false);
  assert.equal(isValidMetaPixelId('1234'), false);
});

test('trackLeadConversion fires Meta Lead and GA4 generate_lead only when IDs are valid', () => {
  const calls: Array<{ vendor: string; args: unknown[] }> = [];
  const fakeWin = {
    fbq: (...args: unknown[]) => calls.push({ vendor: 'meta', args }),
    gtag: (...args: unknown[]) => calls.push({ vendor: 'ga', args }),
  };

  const unset = trackLeadConversion(
    { id: 'MB-1', condition: 'Cardiac Surgery', country: 'Nigeria', utmSource: 'google_ads', status: 'New' },
    { gaMeasurementId: '', metaPixelId: '' },
    fakeWin
  );
  assert.deepEqual(unset, { metaFired: false, gaFired: false });
  assert.equal(calls.length, 0);

  const active = trackLeadConversion(
    { id: 'MB-2', condition: 'Cardiac Surgery', country: 'Nigeria', utmSource: 'meta_ads', status: 'New' },
    { gaMeasurementId: 'G-TEST1234', metaPixelId: '123456789012345' },
    fakeWin
  );
  assert.deepEqual(active, { metaFired: true, gaFired: true });
  assert.equal(calls[0].vendor, 'meta');
  assert.equal(calls[0].args[0], 'track');
  assert.equal(calls[0].args[1], 'Lead');
  assert.equal(calls[1].vendor, 'ga');
  assert.equal(calls[1].args[0], 'event');
  assert.equal(calls[1].args[1], 'generate_lead');
});

test('trackWhatsAppContact fires Meta Contact and GA4 contact events and exposes GitHub Pages DNS config', () => {
  const calls: Array<{ vendor: string; args: unknown[] }> = [];
  const fakeWin = {
    fbq: (...args: unknown[]) => calls.push({ vendor: 'meta', args }),
    gtag: (...args: unknown[]) => calls.push({ vendor: 'ga', args }),
  };

  const res = trackWhatsAppContact(
    'Hero WhatsApp CTA',
    { gaMeasurementId: 'G-TEST1234', metaPixelId: '123456789012345' },
    fakeWin
  );
  assert.deepEqual(res, { metaFired: true, gaFired: true });
  assert.equal(calls[0].args[1], 'Contact');
  assert.equal(calls[1].args[1], 'contact');
  assert.equal(CUSTOM_DOMAIN, 'medbridgeindia.online');
  assert.equal(GITHUB_PAGES_A_RECORDS.length, 4);
});
