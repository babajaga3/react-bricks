/**
 * react-layout-bricks — usage examples
 *
 * This file is for illustration only (not compiled as part of the package).
 * It shows the three main patterns: createLayout, extendLayout, mergeLayouts.
 */

import React from 'react';
import { createLayout, extendLayout, mergeLayouts } from 'react-layout-bricks';

// =============================================================================
// 1. createLayout — define a mobile layout from scratch
// =============================================================================

export const MobileLayout = createLayout(
  {
    /** Root wrapper — takes up the full viewport */
    Main: {
      as: 'main',
      className: 'flex flex-col min-h-screen w-full bg-white text-gray-900',
    },
    /** Sticky top bar */
    Header: {
      as: 'header',
      className: 'sticky top-0 z-50 h-14 flex items-center px-4 border-b bg-white',
    },
    /** Scrollable body */
    Content: {
      className: 'flex-1 overflow-y-auto px-4 py-6',
    },
    /** Sticky bottom nav */
    Footer: {
      as: 'footer',
      className: 'sticky bottom-0 h-16 border-t bg-white flex items-center px-4',
    },
  },
  'MobileLayout', // optional — used as DevTools prefix
);

// Usage:
export function MobilePage() {
  return (
    <MobileLayout.Main>
      <MobileLayout.Header>
        <h1 className="font-semibold text-lg">My App</h1>
      </MobileLayout.Header>

      <MobileLayout.Content>
        <p>Hello world</p>
      </MobileLayout.Content>

      <MobileLayout.Footer>
        <nav>Bottom nav here</nav>
      </MobileLayout.Footer>
    </MobileLayout.Main>
  );
}

// =============================================================================
// 2. extendLayout — build a desktop variant from the mobile base
// =============================================================================

export const DesktopLayout = extendLayout(
  MobileLayout,
  {
    // Override: wider content with a sidebar column
    Main: {
      as: 'main',
      className: 'flex flex-row min-h-screen w-full bg-gray-50',
    },
    Content: {
      className: 'flex-1 overflow-y-auto px-8 py-8 max-w-4xl',
    },
    // Add new slots that didn't exist in the mobile layout
    Sidebar: {
      as: 'aside',
      className: 'w-64 shrink-0 border-r bg-white px-4 py-6 hidden lg:block',
    },
    Panel: {
      className: 'w-80 shrink-0 border-l bg-white px-4 py-6 hidden xl:block',
    },
  },
  'DesktopLayout',
);

// Usage:
export function DesktopPage() {
  return (
    // DesktopLayout.Header still comes from MobileLayout (unchanged)
    <DesktopLayout.Main>
      <DesktopLayout.Sidebar>
        <nav>Sidebar nav</nav>
      </DesktopLayout.Sidebar>

      <DesktopLayout.Content>
        <p>Main content</p>
      </DesktopLayout.Content>

      <DesktopLayout.Panel>
        <p>Right panel</p>
      </DesktopLayout.Panel>
    </DesktopLayout.Main>
  );
}

// =============================================================================
// 3. The `as` prop — render any slot as a different element
// =============================================================================

export function SemanticOverride() {
  return (
    <MobileLayout.Main>
      {/* Render Content as an <article> instead of the default <div> */}
      <MobileLayout.Content as="article" className="prose">
        <h2>Article heading</h2>
        <p>Body copy…</p>
      </MobileLayout.Content>
    </MobileLayout.Main>
  );
}

// =============================================================================
// 4. mergeLayouts — combine two independent layouts into one namespace
// =============================================================================

const CardLayout = createLayout({
  Root:  { className: 'rounded-xl border shadow-sm overflow-hidden' },
  Body:  { className: 'p-4' },
  Image: { as: 'figure', className: 'aspect-video overflow-hidden' },
}, 'CardLayout');

// Combine MobileLayout + CardLayout under one object
const AppLayout = mergeLayouts(MobileLayout, CardLayout);

export function AppPage() {
  return (
    <AppLayout.Main>
      <AppLayout.Content>
        {/* Card slots are available on the same object */}
        <AppLayout.Root>
          <AppLayout.Image>
            <img src="/hero.jpg" alt="Hero" className="w-full h-full object-cover" />
          </AppLayout.Image>
          <AppLayout.Body>
            <p>Card body content</p>
          </AppLayout.Body>
        </AppLayout.Root>
      </AppLayout.Content>
    </AppLayout.Main>
  );
}

// =============================================================================
// 5. className override — user-provided classes are merged via tailwind-merge
//    so Tailwind conflicts are resolved correctly (last one wins)
// =============================================================================

export function ClassNameOverride() {
  return (
    <MobileLayout.Main>
      {/*
       * MobileLayout.Content default: 'flex-1 overflow-y-auto px-4 py-6'
       * With override:               'flex-1 overflow-y-auto px-8 py-6'
       *                                                         ^^^
       * tailwind-merge resolves px-4 vs px-8 → px-8 wins
       */}
      <MobileLayout.Content className="px-8 bg-slate-50">
        <p>Wider padding, different background</p>
      </MobileLayout.Content>
    </MobileLayout.Main>
  );
}
