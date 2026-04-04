import React from 'react';
import type {
    Layout,
    LayoutConfig,
    SlotComponent,
    SlotProps,
} from './types';
import { cn } from './utils/cn';

// ---------------------------------------------------------------------------
// Internal slot factory
// ---------------------------------------------------------------------------

function createSlotComponent(
  defaultElement: React.ElementType,
  defaultClassName: string,
  displayName: string,
): SlotComponent {
  /**
   * Polymorphic slot component.
   *
   * - Renders `as` (if provided) or the default element from config.
   * - Merges the config's default className with the instance's className.
   * - Forwards all other props straight to the rendered element.
   */
  function Slot<C extends React.ElementType = 'div'>({
    as,
    className,
    children,
    ...rest
  }: SlotProps<C>): React.ReactElement | null {
    const Element = (as ?? defaultElement) as React.ElementType;

    return React.createElement(
      Element,
      { className: cn(defaultClassName, className), ...rest },
      children,
    );
  }

  Slot.displayName = displayName;

  return Slot as SlotComponent;
}

// ---------------------------------------------------------------------------
// createLayout
// ---------------------------------------------------------------------------

/**
 * Creates a namespaced set of layout slot components from a config object.
 *
 * Each key in `config` becomes a component on the returned object.
 * Components are fully polymorphic (support the `as` prop), merge classNames
 * with `tailwind-merge` when available, and forward all HTML/component props.
 *
 * @param config  Slot definitions — keys are component names, values are slot options.
 * @param name    Optional name used in React DevTools (`Name.SlotKey`).
 *
 * @example
 * ```tsx
 * const MobileLayout = createLayout({
 *   Main:    { as: 'main',   className: 'flex flex-col min-h-screen bg-white' },
 *   Header:  { as: 'header', className: 'sticky top-0 z-50 h-16 border-b' },
 *   Content: {               className: 'flex-1 overflow-y-auto px-4 py-6' },
 *   Footer:  { as: 'footer', className: 'h-16 border-t flex items-center px-4' },
 * }, 'MobileLayout');
 *
 * // Usage:
 * function Page() {
 *   return (
 *     <MobileLayout.Main>
 *       <MobileLayout.Header className="bg-brand">...</MobileLayout.Header>
 *       <MobileLayout.Content>...</MobileLayout.Content>
 *       <MobileLayout.Footer>...</MobileLayout.Footer>
 *     </MobileLayout.Main>
 *   );
 * }
 * ```
 */
export function createLayout<T extends LayoutConfig>(
  config: T,
  name?: string,
): Layout<T> {
  const layout = {} as Layout<T>;

  for (const key in config) {
    if (!Object.prototype.hasOwnProperty.call(config, key)) continue;

    const slotConfig = config[key];

    layout[key] = createSlotComponent(
      slotConfig?.as ?? 'div',
      slotConfig?.className ?? '',
      slotConfig?.displayName ?? (name ? `${name}.${key}` : key),
    );
  }

  return layout;
}
