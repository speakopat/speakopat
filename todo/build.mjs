// Speakopat to-do list: src/ -> ../www/todo/ (one script, one stylesheet) and lib.cjs for the tests.
import { build } from 'esbuild';
const common = { bundle: true, target: 'es2020', charset: 'utf8', logLevel: 'warning', legalComments: 'none' };
await Promise.all([
  build({ ...common, entryPoints: { app: 'src/main.tsx' }, outdir: '../www/todo', format: 'iife', minify: true, jsx: 'automatic', define: { 'process.env.NODE_ENV': '"production"' } }),
  build({ ...common, entryPoints: ['src/test-api.ts'], outfile: 'lib.cjs', format: 'cjs', platform: 'node' }),
]);
