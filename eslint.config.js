import js from "@eslint/js";
import ts from "typescript-eslint";
import vue from "eslint-plugin-vue";
import regex from "eslint-plugin-regex";

export default [
  {
    ignores: [
      "**/dist/**",
      "**/node_modules/**",
      "**/.vite/**",
      "**/coverage/**",
      "**/*.temp.js",
      "**/*.min.js",
      "**/scripts/**",
      "**/.vscode/**",
      "**/*.config.js",
      "**/*.config.cjs",
      "**/*.config.ts",
      "**/tailwind.preset.js",
      "**/build.js",
      "**/dev.js",
      "**/pnpm-workspace.yaml",
      "**/tsconfig*.json",
      "**/pnpm-lock.yaml",
      "**/safelist.temp.js",
      "**/storybook-static/**",
      "**/.storybook-static/**",
    ],
  },
  js.configs.recommended,
  ...ts.configs.recommended,
  ...vue.configs["flat/recommended"],
  {
    files: ["**/*.{ts,vue}"],
    rules: {
      "no-console": "warn",
      "@typescript-eslint/no-empty-object-type": "off",
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-unsafe-assignment": "off",
      "@typescript-eslint/no-unsafe-member-access": "off",
      "vue/multi-word-component-names": "off",
      "vue/html-self-closing": "off",
      "vue/max-attributes-per-line": "off",
      "vue/singleline-html-element-content-newline": "off",
      "vue/attributes-order": "warn",
      "vue/html-indent": "off",
      "vue/script-indent": "off",
      "vue/component-name-in-template-casing": ["error", "PascalCase"],
      "vue/component-definition-name-casing": ["error", "PascalCase"],
      "vue/no-unused-vars": "error",
      "vue/no-multiple-template-root": "off",
      "vue/no-v-model-argument": "off",
    },
  },
  // Bloquear classes blue-* e imports de tailwindcss/colors em packages (não em docs)
  {
    files: ["packages/**/*.{ts,vue,js}"],
    plugins: {
      regex,
    },
    rules: {
      "regex/invalid": [
        "error",
        [
          {
            regex: "(bg|text|border)-blue-\\d{2,3}",
            message: "Use tokens do DS (brand/primary) em vez de blue-*",
          },
          {
            regex: "from\\s+['\"]tailwindcss/colors['\"]",
            message: "Não importe a paleta padrão; use tokens do Design System",
          },
        ],
      ],
    },
  },
  {
    files: ["**/*.vue"],
    languageOptions: {
      parserOptions: {
        parser: "@typescript-eslint/parser",
        ecmaVersion: 2022,
        sourceType: "module",
      },
      globals: {
        MouseEvent: "readonly",
        KeyboardEvent: "readonly",
        FocusEvent: "readonly",
        HTMLInputElement: "readonly",
        HTMLElement: "readonly",
        Node: "readonly",
        Event: "readonly",
        setTimeout: "readonly",
        setInterval: "readonly",
        clearTimeout: "readonly",
        clearInterval: "readonly",
        console: "readonly",
        document: "readonly",
        window: "readonly",
        URL: "readonly",
        process: "readonly",
        alert: "readonly",
        confirm: "readonly",
        prompt: "readonly",
      },
    },
  },
];
