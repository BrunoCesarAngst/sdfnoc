import js from "@eslint/js";
import vue from "eslint-plugin-vue";
import ts from "typescript-eslint";

// Plugin customizado para proibir estilos inline
const noInlineStylesPlugin = {
  rules: {
    "no-inline-style-binding": {
      meta: {
        type: "problem",
        docs: {
          description: "Proíbe o uso de estilos inline (:style ou style=) em templates Vue",
        },
        messages: {
          noInlineStyle:
            "Estilos inline não são permitidos. Use classes CSS ou atributos data-* com CSS scoped.",
        },
      },
      create(context) {
        return {
          VAttribute(node) {
            if (node.key) {
              const keyName = node.key.name || node.key.rawName || "";
              if (keyName === "style" || keyName === ":style") {
                context.report({
                  node,
                  messageId: "noInlineStyle",
                });
              }
            }
          },
        };
      },
    },
  },
};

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
    ],
  },
  js.configs.recommended,
  ...ts.configs.recommended,
  ...vue.configs["flat/recommended"],
  {
    files: ["**/*.ts"],
    languageOptions: {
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
        Element: "readonly",
        HTMLButtonElement: "readonly",
        HTMLFormElement: "readonly",
        HTMLSelectElement: "readonly",
        HTMLTextAreaElement: "readonly",
        performance: "readonly",
        navigator: "readonly",
      },
    },
    rules: {
      "no-console": "warn",
      "no-undef": "error",
      "@typescript-eslint/no-empty-object-type": "off",
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/no-unsafe-assignment": "off",
      "@typescript-eslint/no-unsafe-member-access": "off",
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
        },
      ],
    },
  },
  {
    files: ["**/*.{ts,vue}"],
    rules: {
      "no-console": "warn",
      "no-undef": "error",
      "@typescript-eslint/no-empty-object-type": "off",
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/no-unsafe-assignment": "off",
      "@typescript-eslint/no-unsafe-member-access": "off",
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
        },
      ],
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
      "vue/no-unused-refs": "error",
      "vue/no-setup-props-destructure": "off",
      // Proibir estilos inline estáticos (style="...")
      "vue/no-static-inline-styles": "error",
    },
  },
  {
    files: ["**/*.vue"],
    plugins: {
      "no-inline-styles": noInlineStylesPlugin,
    },
    rules: {
      // Proibir :style (bindings dinâmicos) usando plugin customizado
      "no-inline-styles/no-inline-style-binding": "error",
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
        performance: "readonly",
        navigator: "readonly",
      },
    },
  },
];
