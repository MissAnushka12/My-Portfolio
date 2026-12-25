import type { SkillItem, SkillLevel } from '../data/portfolio';

export type SkillFilter = 'all' | SkillLevel;

export interface SkillCounts {
  all: number;
  comfortable: number;
  learning: number;
}

export interface ContactDraft {
  name: string;
  email: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactDraft, string>>;
}

export function filterSkillsByLevel(
  skills: readonly SkillItem[],
  filter: SkillFilter,
): SkillItem[] {
  if (filter === 'all') {
    return [...skills];
  }
  return skills.filter((skill) => skill.level === filter);
}

export function countSkillsByLevel(skills: readonly SkillItem[]): SkillCounts {
  let comfortable = 0;
  let learning = 0;

  for (const skill of skills) {
    if (skill.level === 'comfortable') {
      comfortable += 1;
    } else if (skill.level === 'learning') {
      learning += 1;
    }
  }

  return {
    all: skills.length,
    comfortable,
    learning,
  };
}

export function isPlaceholderEmail(email: string): boolean {
  const trimmed = email.trim();
  return !trimmed || trimmed.includes('[') || trimmed.includes(']') || !trimmed.includes('@');
}

export function validateContactDraft(draft: ContactDraft): ContactValidationResult {
  const errors: Partial<Record<keyof ContactDraft, string>> = {};
  const trimmedName = draft.name.trim();
  const trimmedEmail = draft.email.trim();
  const trimmedMessage = draft.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please write a short message (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMailtoHref(recipient: string, draft?: ContactDraft): string {
  const target = isPlaceholderEmail(recipient) ? '' : recipient.trim();
  if (!draft) {
    return target ? `mailto:${target}` : 'mailto:';
  }

  const subject = encodeURIComponent(`Portfolio Inquiry from ${draft.name.trim()}`);
  const body = encodeURIComponent(
    `${draft.message.trim()}\n\n— ${draft.name.trim()} (${draft.email.trim()})`,
  );

  return `mailto:${target}?subject=${subject}&body=${body}`;
}

export function isSafeExternalUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function clampTilt(value: number, maxDeg = 8): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(-maxDeg, Math.min(maxDeg, value));
}
