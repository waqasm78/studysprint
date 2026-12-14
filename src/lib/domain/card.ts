// Pure domain logic for cards. No database, Next.js or React imports.

import type { ValidationResult } from "./deck";

export type CardInput = { front: string; back: string };

export const CARD_TEXT_MAX = 200;

function fieldError(label: string, trimmed: string): string | undefined {
  if (trimmed.length === 0) return `${label} is required`;
  if (trimmed.length > CARD_TEXT_MAX) {
    return `${label} must be ${CARD_TEXT_MAX} characters or fewer`;
  }
  return undefined;
}

export function validateCardInput(
  front: string,
  back: string,
): ValidationResult<CardInput> {
  const value = { front: front.trim(), back: back.trim() };
  const errors: Partial<Record<keyof CardInput, string>> = {};

  const frontError = fieldError("Front", value.front);
  const backError = fieldError("Back", value.back);
  if (frontError) errors.front = frontError;
  if (backError) errors.back = backError;

  if (frontError || backError) return { ok: false, errors };
  return { ok: true, value };
}
