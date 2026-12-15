import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier/flat';

const projectRules = {
  'no-var': 'error',
  'prefer-const': 'error',
  'no-console': 'warn',
  'no-eval': 'error',
  'no-implied-eval': 'error',
  'no-new-func': 'error',
  eqeqeq: ['error', 'always'],
  curly: ['error', 'all'],
  'max-depth': ['error', 3],
  complexity: ['error', 10],
  'max-lines': ['warn', { max: 300, skipBlankLines: true, skipComments: true }],
  'max-lines-per-function': ['warn', { max: 30, skipBlankLines: true, skipComments: true }],
  'no-unused-vars': 'off',
  '@typescript-eslint/no-unused-vars': [
    'warn',
    { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
  ],
  '@typescript-eslint/no-explicit-any': 'warn',
  '@typescript-eslint/explicit-function-return-type': [
    'warn',
    { allowExpressions: true, allowTypedFunctionExpressions: true },
  ],
};

const testOverrides = {
  files: ['**/*.test.{ts,tsx}', 'src/test/**/*.{ts,tsx}'],
  rules: {
    'max-lines-per-function': 'off',
    '@typescript-eslint/explicit-function-return-type': 'off',
  },
};

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  { rules: projectRules },
  testOverrides,
  prettier,
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'dist/**',
    '.sanity/**',
    'coverage/**',
    'next-env.d.ts',
  ]),
]);

export default eslintConfig;
