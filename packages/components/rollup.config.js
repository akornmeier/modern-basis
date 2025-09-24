import { nodeResolve } from '@rollup/plugin-node-resolve';
import typescript from '@rollup/plugin-typescript';
import { copy } from '@web/rollup-plugin-copy';

export default {
  input: 'src/index.ts',
  output: [
    {
      file: 'dist/index.js',
      format: 'es',
      sourcemap: true,
    }
  ],
  plugins: [
    nodeResolve(),
    typescript({
      tsconfig: './tsconfig.json',
      declaration: true,
      declarationDir: './dist',
      rootDir: './src',
    }),
    copy({
      patterns: [
        // Copy any additional assets if needed
        '**/*.css',
      ],
      rootDir: './src',
    }),
  ],
  external: [
    // Keep Lit as external dependency
    /^lit/,
    // Keep tokens as external
    /^@modern-basis\/tokens/,
  ],
};