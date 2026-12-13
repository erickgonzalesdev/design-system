/** Clamp a number into [min, max]. */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** Map value in [min, max] to a 0–100 percentage. */
export function toPercent(value: number, min = 0, max = 100): number {
  if (max === min) return 0;
  return ((clamp(value, min, max) - min) / (max - min)) * 100;
}
