import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: 'src/index.ts',
  format: ['cjs', 'esm'],
  dts: true,
  external: ['vue', '@modern-basis/components'],
  // Skip .vue files for now since they need special handling
  exclude: ['**/*.vue'],
});