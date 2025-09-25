import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: 'src/index.ts',
  format: ['esm'],
  dts: true,
  target: 'es2022',
  external: [
    '@angular/core',
    '@angular/common'
  ]
});