import { defineConfig } from 'tsup'

export default defineConfig({
  entry: {
    index:          'src/index.ts',
    'string/index': 'src/string/index.ts',
    'date/index':   'src/date/index.ts',
    'geo/index':    'src/geo/index.ts',
  },
  format: ['esm', 'cjs'],
  dts: true,
  sourcemap: true,
  clean: true,
  treeshake: true,
  target: 'es2022',
  outExtension: ({ format }) => ({ js: format === 'esm' ? '.mjs' : '.cjs' }),
})
