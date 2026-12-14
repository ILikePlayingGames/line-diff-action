import esbuild from 'esbuild'

await esbuild.build({
  entryPoints: ['src/main.ts'],
  bundle: true,
  platform: 'node',
  format: 'esm',
  banner: {
    // Polyfill cjs require to support dependencies that use it
    js: `import { createRequire } from 'module'; const require = createRequire(import.meta.url);`,
  },
  outfile: 'dist/index.js',
})
