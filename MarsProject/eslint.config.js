// ESLint setup: it finds mistakes and style problems in the code
import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  // Skips the built site
  globalIgnores(['dist']),
  {
    // Checks TypeScript and TSX files
    files: ['**/*.{ts,tsx}'],
    // Rules for JavaScript, TypeScript, React hooks and Vite hot reload
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      // Browser globals like window and document
      globals: globals.browser,
    },
  },
])
