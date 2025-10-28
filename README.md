# Torq Design System

Um sistema de design moderno construído com Vue.js 3 e Tailwind CSS v4, utilizando tokens tipados e tema dinâmico.

## 🚀 Características

- **Tailwind CSS v4**: Plugin oficial do Vite, sem PostCSS local
- **Tokens Tipados**: Sistema de tokens primitivos e semânticos com `@theme`
- **Tema Dinâmico**: Suporte a tema claro/escuro via `data-theme`
- **Componentes Vue**: Biblioteca completa de componentes reutilizáveis
- **Monorepo**: Estrutura organizada com workspaces

## 📦 Estrutura do Projeto

```
torqvueapp/
├── packages/
│   ├── tokens/          # @torq/tokens - Tokens de design
│   └── ds/              # @torq/ds - Componentes Vue
├── apps/
│   ├── docs/            # Documentação do design system
│   └── playground/      # Ambiente de testes
└── package.json         # Configuração do monorepo
```

## 🎨 Sistema de Tokens

### Primitivos

Os tokens primitivos são definidos no `@theme` e geram automaticamente utilitários do Tailwind:

```css
@theme {
  /* Cores */
  --color-brand-600: oklch(0.62 0.12 250);
  --color-gray-500: oklch(0.6 0 0);

  /* Espaçamento */
  --spacing-4: 1rem;
  --spacing-8: 2rem;

  /* Tipografia */
  --text-lg: 1.125rem;
  --font-weight-semibold: 600;

  /* Border radius */
  --radius-md: 0.5rem;

  /* Sombras */
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1);
}
```

### Semânticos

Tokens semânticos mapeiam para utilitários Tailwind:

```css
@theme {
  --color-bg: white;
  --color-fg: var(--color-gray-900);
  --color-primary: var(--color-brand-600);
  --color-border: var(--color-gray-200);
}
```

## 🌙 Sistema de Temas

### Tema Claro (Padrão)

```css
:root {
  --color-bg: white;
  --color-fg: var(--color-gray-900);
  --color-primary: var(--color-brand-600);
}
```

### Tema Escuro

```css
:root[data-theme="dark"] {
  --color-bg: var(--color-gray-900);
  --color-fg: var(--color-gray-50);
  --color-primary: var(--color-brand-500);
}
```

### Composable Vue

```typescript
import { useDarkMode } from "@torq/ds";

const { isDark, toggle, setTheme } = useDarkMode();
```

## 🧩 Componentes

### TorqBtn

```vue
<TorqBtn variant="primary" size="md" @click="handleClick">
  Botão Primário
</TorqBtn>
```

**Props:**

- `variant`: `"primary" | "secondary" | "ghost" | "danger"`
- `size`: `"sm" | "md" | "lg"`
- `disabled`: `boolean`

### TorqInput

```vue
<TorqInput v-model="value" placeholder="Digite aqui..." :error="hasError" />
```

**Props:**

- `modelValue`: `string`
- `placeholder`: `string`
- `disabled`: `boolean`
- `error`: `boolean`
- `size`: `"sm" | "md" | "lg"`

### TorqAlert

```vue
<TorqAlert variant="success" closable @close="handleClose">
  <strong>Sucesso!</strong> Operação realizada.
</TorqAlert>
```

**Props:**

- `variant`: `"info" | "success" | "warning" | "error"`
- `closable`: `boolean`

## 🛠️ Desenvolvimento

### Instalação

```bash
pnpm install
```

### Build dos Tokens

```bash
pnpm build:tokens
```

### Build do Design System

```bash
pnpm build:ds
```

### Desenvolvimento

```bash
# Documentação
pnpm dev:docs

# Playground
pnpm dev:playground
```

### Build Completo

```bash
pnpm build
```

## 📱 Uso em Projetos

### 1. Instalar Dependências

```bash
pnpm add @torq/ds @torq/tokens
```

### 2. Configurar Vite

```typescript
// vite.config.ts
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import tailwind from "@tailwindcss/vite";

export default defineConfig({
  plugins: [vue(), tailwind()],
});
```

### 3. Importar Estilos

```typescript
// main.ts
import "@torq/ds/styles.css";
```

### 4. Usar Componentes

```vue
<script setup>
import { TorqBtn, TorqInput, useDarkMode } from "@torq/ds";
</script>

<template>
  <TorqBtn variant="primary">Clique aqui</TorqBtn>
</template>
```

## 🎯 Regras Práticas

1. **Tokens para Utilitários**: Use `@theme` para tudo que precisa gerar utilitários Tailwind
2. **CSS Vars Internas**: Tokens internos de componentes ficam como CSS vars comuns
3. **Multitema**: Defina light em `@theme`, faça overrides dark com CSS vars
4. **Consistência**: Use sempre os tokens semânticos nos componentes

## 🔧 Configuração Avançada

### Custom Variant para Dark Mode

```css
@custom-variant dark (&:where([data-theme=dark], [data-theme=dark] *));
```

### Override de Tokens em Runtime

```css
:root[data-theme="dark"] {
  --color-primary: oklch(0.75 0.12 250);
}
```

## 📄 Licença

MIT License - veja o arquivo LICENSE para detalhes.
