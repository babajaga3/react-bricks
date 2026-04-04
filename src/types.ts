import type React from 'react';

// ---------------------------------------------------------------------------
// Polymorphic "as" prop helpers
// ---------------------------------------------------------------------------

/**
 * Extracts props from a given element type, excluding the ones we own.
 */
type PropsOf<C extends React.ElementType> = React.ComponentPropsWithoutRef<C>;

type OwnProps = 'as' | 'className' | 'children';

/**
 * Props for a single layout slot component.
 * Supports the `as` prop for full polymorphism — any HTML element or React component.
 */
export type SlotProps<C extends React.ElementType = 'div'> = {
  /** Override the rendered element/component for this slot */
  as?: C;
  /** Extra classes merged on top of the slot's default className */
  className?: string;
  children?: React.ReactNode;
} & Omit<PropsOf<C>, OwnProps>;

// ---------------------------------------------------------------------------
// createLayout config
// ---------------------------------------------------------------------------

/**
 * Configuration for a single slot inside a layout.
 */
export type SlotConfig = {
  /**
   * The HTML element or component this slot renders by default.
   * @default 'div'
   */
  as?: React.ElementType;

  /**
   * Default Tailwind / CSS classes applied to every instance.
   * User-supplied `className` is merged on top via tailwind-merge.
   */
  className?: string;

  /**
   * Label shown in React DevTools.
   * Defaults to `LayoutName.SlotKey` when using `createLayout`.
   */
  displayName?: string;
};

/**
 * The config object passed to `createLayout`.
 * Keys become the component names on the returned layout object.
 *
 * @example
 * const config = {
 *   Main:    { as: 'main',   className: 'flex flex-col min-h-screen' },
 *   Header:  { as: 'header', className: 'sticky top-0 z-50 h-16' },
 *   Content: {               className: 'flex-1 overflow-auto px-4' },
 * } satisfies LayoutConfig;
 */
export type LayoutConfig = Record<string, SlotConfig>;

// ---------------------------------------------------------------------------
// Slot component signature
// ---------------------------------------------------------------------------

/**
 * A single slot component produced by `createLayout`.
 * Fully polymorphic — the `as` prop changes which element/component is rendered
 * and also narrows the available HTML/component props accordingly.
 */
export interface SlotComponent {
  <C extends React.ElementType = 'div'>(props: SlotProps<C>): React.ReactElement | null;
  displayName?: string;
}

// ---------------------------------------------------------------------------
// Layout object type
// ---------------------------------------------------------------------------

/**
 * The object returned by `createLayout<T>`.
 * Each key in the config becomes a `SlotComponent`.
 */
export type Layout<T extends LayoutConfig> = {
  [K in keyof T]: SlotComponent;
};

// ---------------------------------------------------------------------------
// extendLayout helpers
// ---------------------------------------------------------------------------

/**
 * Config passed to `extendLayout` — every key is optional so callers only
 * need to list the slots they want to add or override.
 */
export type ExtendConfig<T extends LayoutConfig> = Partial<T> & LayoutConfig;

/**
 * The merged layout type produced by `extendLayout`.
 * Preserves both the base keys and the extension keys.
 */
export type ExtendedLayout<
  TBase extends LayoutConfig,
  TExt extends LayoutConfig,
> = Layout<Omit<TBase, keyof TExt> & TExt>;
