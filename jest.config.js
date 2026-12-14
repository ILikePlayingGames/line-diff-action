import { createDefaultEsmPreset } from 'ts-jest'

const tsJestTransformCfg = createDefaultEsmPreset().transform

/** @type {import("jest").Config} **/
export default {
  testEnvironment: 'node',
  extensionsToTreatAsEsm: ['.ts'],
  moduleNameMapper: {
    // Strip .js extension from TS relative imports so jest can find the files
    '^(\\.{1,2}/.*)\\.js$': '$1',
  },
  transform: {
    ...tsJestTransformCfg,
  },
}
