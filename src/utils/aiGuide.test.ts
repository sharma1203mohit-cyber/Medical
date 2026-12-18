import test from 'node:test';
import assert from 'node:assert/strict';
import { answerTravelFaq } from './aiGuide';

test('answerTravelFaq returns medical visa and attendant details', () => {
  const reply = answerTravelFaq('What documents are needed for an Indian medical visa?', 'en');
  assert.ok(reply.includes('e-Medical Visa'));
  assert.ok(reply.includes('Visa Invitation Letter'));
});

test('answerTravelFaq lists medical reports to bring', () => {
  const reply = answerTravelFaq('Which medical reports or MRI scans should I bring?', 'en');
  assert.ok(reply.includes('MRI'));
  assert.ok(reply.includes('+91 9354542787'));
});

test('answerTravelFaq provides approximate stay durations', () => {
  const reply = answerTravelFaq('How many days should I stay in India?', 'en');
  assert.ok(reply.includes('10–16 days'));
  assert.ok(reply.includes('fitness-to-fly'));
});

test('answerTravelFaq enforces non-medical diagnosis boundary', () => {
  const reply = answerTravelFaq('Can you diagnose my chest pain and prescribe medicine?', 'en');
  assert.ok(reply.includes('not medical diagnoses'));
  assert.ok(reply.includes('+91 9354542787'));
});

test('answerTravelFaq supports Hindi and Arabic travel guidance', () => {
  const hi = answerTravelFaq('मेडिकल वीज़ा के लिए क्या चाहिए?', 'hi');
  assert.ok(hi.includes('e-Medical Visa'));

  const ar = answerTravelFaq('ما هي متطلبات التأشيرة الطبية؟', 'ar');
  assert.ok(ar.includes('e-Medical Visa'));
});
