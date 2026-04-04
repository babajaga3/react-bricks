import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  sourcemap: true,
  clean: true,
  treeshake: true,
  splitting: false,
  // Externalise everything that isn't our own code.
  // react and react-dom are always external (peer deps).
  // clsx and tailwind-merge are optional peer deps — we load them
  // dynamically via require() at runtime, so they must NOT be bundled.
  external: ['react', 'react-dom', 'clsx', 'tailwind-merge'],
  esbuildOptions(options) {
    options.banner = {
      js: '"use client";',
    };
  },
});
