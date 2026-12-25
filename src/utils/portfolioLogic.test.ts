import test from 'node:test';
import assert from 'node:assert/strict';
import { SKILLS, PROFILE } from '../data/portfolio';
import {
  buildMailtoHref,
  clampTilt,
  countSkillsByLevel,
  filterSkillsByLevel,
  isPlaceholderEmail,
  isSafeExternalUrl,
  validateContactDraft,
} from './portfolioLogic';

test('filterSkillsByLevel separates comfortable and learning skills accurately', () => {
  const all = filterSkillsByLevel(SKILLS, 'all');
  const comfortable = filterSkillsByLevel(SKILLS, 'comfortable');
  const learning = filterSkillsByLevel(SKILLS, 'learning');

  assert.equal(all.length, 9);
  assert.equal(comfortable.length, 5);
  assert.equal(learning.length, 4);
  assert.ok(comfortable.every((s) => s.level === 'comfortable'));
  assert.ok(learning.every((s) => s.level === 'learning'));
  assert.equal(comfortable.length + learning.length, all.length);
});

test('countSkillsByLevel returns consistent totals', () => {
  const counts = countSkillsByLevel(SKILLS);
  assert.deepEqual(counts, {
    all: 9,
    comfortable: 5,
    learning: 4,
  });
});

test('isPlaceholderEmail detects unconfigured placeholder strings', () => {
  assert.equal(isPlaceholderEmail('[YOUR EMAIL]'), true);
  assert.equal(isPlaceholderEmail(''), true);
  assert.equal(isPlaceholderEmail('not-an-email'), true);
  assert.equal(isPlaceholderEmail('anushka@example.com'), false);
});

test('validateContactDraft catches invalid fields and accepts valid input', () => {
  const invalid = validateContactDraft({ name: 'A', email: 'bad', message: 'Hi' });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.message);

  const valid = validateContactDraft({
    name: 'Riya Verma',
    email: 'riya@example.com',
    message: 'Would love to connect about open-source collaboration.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('buildMailtoHref encodes subject and body and omits placeholder recipient', () => {
  const draft = {
    name: 'Riya',
    email: 'riya@example.com',
    message: 'Hello Anushka!',
  };
  const placeholderHref = buildMailtoHref('[YOUR EMAIL]', draft);
  assert.ok(placeholderHref.startsWith('mailto:?subject='));
  assert.ok(placeholderHref.includes(encodeURIComponent('Portfolio Inquiry from Riya')));

  const configuredHref = buildMailtoHref('anushka@example.com', draft);
  assert.ok(configuredHref.startsWith('mailto:anushka@example.com?subject='));
});

test('isSafeExternalUrl accepts valid https links and rejects javascript URLs', () => {
  assert.equal(isSafeExternalUrl(PROFILE.githubUrl), true);
  assert.equal(isSafeExternalUrl(PROFILE.linkedinUrl), true);
  assert.equal(isSafeExternalUrl('javascript:alert(1)'), false);
  assert.equal(isSafeExternalUrl('not a url'), false);
});

test('clampTilt clamps extreme angles and handles non-finite inputs', () => {
  assert.equal(clampTilt(20, 8), 8);
  assert.equal(clampTilt(-15, 8), -8);
  assert.equal(clampTilt(4.5, 8), 4.5);
  assert.equal(clampTilt(Number.NaN, 8), 0);
});
