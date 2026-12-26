export const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** Moves `from` a fraction of the way to `to`; called once per frame for easing. */
export const lerp = (from: number, to: number, amount: number) => from + (to - from) * amount;
