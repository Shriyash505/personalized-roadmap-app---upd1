// utils/formatters.ts
// Pure utility functions with zero React/RN dependencies.
// These are the kind of functions you can port to a Node.js backend unchanged.

/**
 * Converts a total number of minutes into a human-readable string.
 * e.g. 185 → "3h 5m"
 */
export function formatStudyTime(totalMinutes: number): string {
  if (totalMinutes <= 0) return '0m';
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours === 0) return `${minutes}m`;
  if (minutes === 0) return `${hours}h`;
  return `${hours}h ${minutes}m`;
}

/**
 * Returns an ordinal suffix for a number.
 * e.g. 14 → "14th", 21 → "21st"
 */
export function ordinal(n: number): string {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

/**
 * Formats a scheduled date into a short relative label.
 * e.g. daysUntil=0 → "Today", 1 → "Tomorrow", 3 → "In 3 days"
 */
export function formatRevisionDate(daysUntil: number): string {
  if (daysUntil === 0) return 'Today';
  if (daysUntil === 1) return 'Tomorrow';
  return `In ${daysUntil} days`;
}

/**
 * Converts a decimal 0–100 to a percentage string.
 * e.g. 42.5 → "43%"
 */
export function toPercent(value: number): string {
  return `${Math.round(value)}%`;
}

/**
 * Clamps a number between a min and max.
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}