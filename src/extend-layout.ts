import { createLayout } from './create-layout';
import type {
  LayoutConfig,
  Layout,
  ExtendedLayout,
  SlotComponent,
} from './types';

// ---------------------------------------------------------------------------
// extendLayout
// ---------------------------------------------------------------------------

/**
 * Extends an existing layout with additional or overriding slot configs.
 *
 * - Slots present in `extension` **replace** slots in `base` entirely.
 * - Slots only in `base` are kept as-is.
 * - New slots in `extension` are added to the result.
 *
 * @example
 * ```tsx
 * const BaseLayout = createLayout({
 *   Main:    { as: 'main', className: 'flex flex-col min-h-screen' },
 *   Content: { className: 'flex-1 px-4' },
 * });
 *
 * const TabletLayout = extendLayout(BaseLayout, {
 *   // Override Content with wider padding
 *   Content: { className: 'flex-1 px-8 max-w-3xl mx-auto' },
 *   // Add a new slot that didn't exist before
 *   Sidebar: { className: 'w-64 border-l hidden md:block' },
 * });
 *
 * // TabletLayout.Main    ← from base
 * // TabletLayout.Content ← overridden
 * // TabletLayout.Sidebar ← new
 * ```
 *
 * @param base       The original layout object (from `createLayout`).
 * @param extension  Config for new or overriding slots.
 * @param name       Optional DevTools label for the extended layout.
 */
export function extendLayout<
  TBase extends LayoutConfig,
  TExt extends LayoutConfig,
>(
  base: Layout<TBase>,
  extension: TExt,
  name?: string,
): ExtendedLayout<TBase, TExt> {
  // Build the new components from the extension config
  const extendedParts = createLayout(extension, name);

  // Merge: base slots first, then extension slots override
  return { ...base, ...extendedParts } as ExtendedLayout<TBase, TExt>;
}

// ---------------------------------------------------------------------------
// mergeLayouts
// ---------------------------------------------------------------------------

/**
 * Merges two layout objects together into one.
 *
 * Unlike `extendLayout` this operates on **already-built layout objects**,
 * so it merges components directly. Slots in `b` win over slots in `a`
 * when keys collide.
 *
 * Useful for combining unrelated layout namespaces into a single object.
 *
 * @example
 * ```tsx
 * const BaseLayout   = createLayout({ Main: { … }, Header: { … } });
 * const WidgetLayout = createLayout({ Card: { … }, Badge: { … } });
 *
 * const PageLayout = mergeLayouts(BaseLayout, WidgetLayout);
 * // PageLayout.Main / .Header / .Card / .Badge all available
 * ```
 */
export function mergeLayouts<
  A extends Record<string, SlotComponent>,
  B extends Record<string, SlotComponent>,
>(
  a: A,
  b: B,
): A & B {
  return { ...a, ...b };
}
