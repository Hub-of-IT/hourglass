import js from "@eslint/js"
import globals from "globals"
import stylistic from "@stylistic/eslint-plugin"
import jsdoc from "eslint-plugin-jsdoc"
import reactHooks from "eslint-plugin-react-hooks"
import reactRefresh from "eslint-plugin-react-refresh"
import prettier from "eslint-config-prettier"
import tseslint from "typescript-eslint"
import { defineConfig, globalIgnores } from "eslint/config"

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
      prettier,
    ],
    languageOptions: {
      globals: globals.browser,
    },
  },
  {
    // Logic lives in src/lib and the API in src/server. Prettier skips both
    // (see .prettierignore), so ESLint enforces the hand-written style from
    // CONVENTIONS.md here.
    files: ["src/lib/**/*.ts", "src/server/**/*.ts"],
    ignores: ["**/*.test.ts"],
    plugins: { jsdoc, "@stylistic": stylistic },
    rules: {
      // Every function needs a doc comment (a /** ... */ block, banner included)
      "jsdoc/require-jsdoc": ["error", { require: { FunctionDeclaration: true } }],
      "jsdoc/check-tag-names": "error",

      // Prefixes: p_ parameters, v_ locals, GLOBAL_ module constants.
      // Exported names are the public API, so they stay plain camelCase.
      "@typescript-eslint/naming-convention": [
        "error",
        { selector: "parameter", format: ["camelCase"], prefix: ["p_"] },
        { selector: "variable", modifiers: ["global", "exported"], format: null },
        {
          selector: "variable",
          modifiers: ["global"],
          format: ["UPPER_CASE"],
          prefix: ["GLOBAL_"],
        },
        { selector: "variable", format: ["camelCase"], prefix: ["v_"] },
      ],

      // Layout (what Prettier would otherwise do)
      "@stylistic/semi": ["error", "never"],
      "@stylistic/quotes": ["error", "double", { avoidEscape: true }],
      "@stylistic/indent": ["error", 2],
      "@stylistic/comma-dangle": ["error", "always-multiline"],
      "@stylistic/list-style": [
        "error",
        {
          // spaces inside { } on one line, none inside ( ) and [ ]
          singleLine: { spacing: "never" },
          overrides: { "{}": { singleLine: { spacing: "always" } } },
        },
      ],
      "@stylistic/no-trailing-spaces": "error",
      "@stylistic/no-multiple-empty-lines": ["error", { max: 1, maxEOF: 0, maxBOF: 0 }],
      "@stylistic/eol-last": ["error", "always"],
      "@stylistic/max-len": [
        "error",
        { code: 100, ignoreComments: true, ignoreStrings: true, ignoreTemplateLiterals: true },
      ],
      // A braceless if/else puts its body on the next line
      "@stylistic/nonblock-statement-body-position": ["error", "below"],
      // A blank line before every return, so the result is easy to spot
      "@stylistic/padding-line-between-statements": [
        "error",
        { blankLine: "always", prev: "*", next: "return" },
      ],
    },
  },
  {
    // shadcn/ui files export variants next to components by design
    files: ["src/components/ui/**/*.tsx"],
    rules: { "react-refresh/only-export-components": "off" },
  },
])
