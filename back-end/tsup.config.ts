import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  outDir: 'dist',
  target: 'node16',
  platform: 'node',
  format: ['cjs'],
  sourcemap: true,
  clean: true,
  shims: true,
  dts: false,
});