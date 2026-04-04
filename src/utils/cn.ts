/**
 * Lightweight className merger.
 *
 * Tries to use `tailwind-merge` + `clsx` when available (peer deps).
 * Falls back to simple space-joined concatenation if they aren't installed.
 *
 * Because this runs at module initialisation time we wrap the dynamic
 * requires in try/catch so the package stays usable even without the
 * optional peers.
 */

type ClassValue = string | undefined | null | false;

// --------------------------------------------------------------------------
// Attempt to load peer deps at runtime
// --------------------------------------------------------------------------

let _twMerge: (((...classes: string[]) => string) | null) = null;
let _clsx: ((...values: ClassValue[]) => string) | null = null;

try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  _twMerge = (require('tailwind-merge') as { twMerge: (...c: string[]) => string }).twMerge;
} catch {
  // tailwind-merge not installed — no Tailwind conflict resolution
}

try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  _clsx = (require('clsx') as { clsx: (...v: ClassValue[]) => string }).clsx;
} catch {
  // clsx not installed — use simple join
}

// --------------------------------------------------------------------------
// Exported merger
// --------------------------------------------------------------------------

/**
 * Merges class values in order.
 *
 * - When `clsx` is available: handles arrays, conditionals, objects, etc.
 * - When `tailwind-merge` is available: resolves Tailwind class conflicts
 *   (e.g. `p-4` + `p-6` → `p-6`).
 * - Without either peer dep: falls back to a plain space-separated join.
 *
 * @example
 * cn('flex flex-col', isActive && 'bg-blue-500', props.className)
 */
export function cn(...inputs: ClassValue[]): string {
  const joined = _clsx
    ? _clsx(...inputs)
    : inputs.filter(Boolean).join(' ');

  return _twMerge ? _twMerge(joined) : joined;
}
