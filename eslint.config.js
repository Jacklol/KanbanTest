import path from 'node:path';
import { fileURLToPath } from 'node:url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
import eslintPluginImport from 'eslint-plugin-import';
import eslintPluginA11y from 'eslint-plugin-jsx-a11y';
import eslintPluginReact from 'eslint-plugin-react';
import eslintPluginReactHooks from 'eslint-plugin-react-hooks';
import eslintPluginSimpleImportSort from 'eslint-plugin-simple-import-sort';
import eslintPluginUnusedImports from 'eslint-plugin-unused-imports';
import globals from 'globals';

export default [
  {
    files: ['**/*.js', '**/*.jsx'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    plugins: {
      react: eslintPluginReact,
      'react-hooks': eslintPluginReactHooks,
      import: eslintPluginImport,
      'jsx-a11y': eslintPluginA11y,
      'unused-imports': eslintPluginUnusedImports,
      'simple-import-sort': eslintPluginSimpleImportSort,
    },
    rules: {
      'no-debugger': 'warn',
      'no-undef': 'error',
      'react/react-in-jsx-scope': 'off',
      'react/prop-types': 'off',
      'react/jsx-uses-vars': 'error',
      'unused-imports/no-unused-imports': 'error',
      'simple-import-sort/imports': 'error',
      'simple-import-sort/exports': 'error',
      'no-console': ['error', { allow: ['error', 'warn'] }],
      'import/no-unresolved': 'error',
      'import/named': 'error',
      'import/default': 'error',
      'import/no-duplicates': 'error',
      'import/no-extraneous-dependencies': ['error', { devDependencies: ['**/*.config.js'] }],
      'import/extensions': ['error', 'ignorePackages', { js: 'never', jsx: 'never' }],
    },
    settings: {
      react: {
        version: 'detect',
      },
      'import/resolver': {
        node: {
          extensions: ['.js', '.jsx'],
          moduleDirectory: ['node_modules', 'src'],
        },
        alias: {
          map: [
            ['@', path.resolve(__dirname, 'src/')],
            ['@actions', path.resolve(__dirname, 'src/actions')],
            ['@api', path.resolve(__dirname, 'src/api')],
            ['@utils', path.resolve(__dirname, 'src/new-architecture/utils')],
            ['@colors', path.resolve(__dirname, 'src/new-architecture/theme/colors')],
            ['@assets', path.resolve(__dirname, 'src/assets')],
            ['@components', path.resolve(__dirname, 'src/components')],
            ['@constants', path.resolve(__dirname, 'src/constants')],
            ['@data', path.resolve(__dirname, 'src/data')],
            ['@helpers', path.resolve(__dirname, 'src/helpers')],
            ['@hooks', path.resolve(__dirname, 'src/hooks')],
            ['@pages', path.resolve(__dirname, 'src/pages')],
            ['@reducers', path.resolve(__dirname, 'src/reducers')],
            ['@selectors', path.resolve(__dirname, 'src/selectors')],
            ['@store', path.resolve(__dirname, 'src/store')],
            ['@styles', path.resolve(__dirname, 'src/styles')],
            ['@types', path.resolve(__dirname, 'src/types')],
          ],
          extensions: ['.js', '.jsx'],
        },
      },
    },
  },
];
