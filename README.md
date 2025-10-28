# Torq Design System

Um sistema de design moderno construído com Vue.js 3 e Tailwind CSS v4, utilizando tokens tipados e tema dinâmico.

## 🚀 Características

- **Zero Config**: Instale e use, sem configuração adicional necessária
- **Auto-Injection**: Estilos são injetados automaticamente ao importar componentes
- **Tailwind CSS v4**: Plugin oficial do Vite com preset customizado
- **Tokens Tipados**: Sistema de tokens primitivos e semânticos
- **Tema Dinâmico**: Suporte a tema claro/escuro via `data-theme`
- **Componentes Vue**: Biblioteca completa de componentes reutilizáveis
- **Classes Descritivas**: `bg-brand-600`, `text-gray-900`, `text-success-500`
- **Tree-shaking Otimizado**: CSS protegido com `sideEffects`, JS otimizado

## ⚡ Uso Rápido

### Instalação

```bash
pnpm add @torq/ds
```

### Uso Básico

```typescript
// main.ts
import { createApp } from "vue";
import App from "./App.vue";

createApp(App).mount("#app");
```

```vue
<!-- App.vue -->
<script setup lang="ts">
import { TorqBtn, TorqCard, TorqInput } from "@torq/ds";
</script>

<template>
  <div class="p-8 bg-gray-50">
    <TorqCard title="Meu Card" padding="lg">
      <p class="text-gray-700 mb-4">Use classes do Tailwind diretamente!</p>
      <TorqInput placeholder="Digite algo..." class="mb-4" />
      <TorqBtn variant="primary">Enviar</TorqBtn>
    </TorqCard>
  </div>
</template>
```

✅ **Pronto!** Todos os estilos e tokens são injetados automaticamente.

---

## 🏗️ Desenvolvimento

### Para Desenvolvedores do DS

Os apps `playground` e `docs` usam Tailwind diretamente para **hot reload rápido** durante o desenvolvimento:

```bash
pnpm dev:playground  # Hot reload instantâneo
pnpm dev:docs        # Biblioteca de componentes
```

**Por quê?**

- ⚡ Hot reload instantâneo (classes Tailwind aplicadas imediatamente)
- 🎯 Melhor experiência de desenvolvimento (DX)
- 🔄 Sem necessidade de rebuild do DS a cada mudança

### Para Consumidores do DS (Zero Config)

Após publicar o pacote, consumidores têm **zero configuração**:

```typescript
// Só importar e usar - CSS vem automaticamente!
import { TorqBtn, TorqCard } from "@torq/ds";
```

✅ Estilos injetados automaticamente
✅ Tree-shaking do JS funciona
✅ CSS sempre incluído (`sideEffects: ["**/*.css"]`)

### Testar como Consumidor Real

Para testar o comportamento de produção (como o pacote será usado):

```bash
# 1. Build do pacote
pnpm build:ds

# 2. Criar app de teste
mkdir test-app && cd test-app
pnpm init
pnpm add ../packages/ds

# 3. Criar main.ts e importar componentes
# Os estilos devem vir automaticamente!
```

---

## 🎨 Classes CSS Disponíveis

### Cores

O Design System disponibiliza classes descritivas para todas as cores:

```html
<!-- Cores da marca (brand) -->
<div class="bg-brand-50">Fundo muito claro</div>
<div class="bg-brand-600">Fundo primário</div>
<div class="text-brand-700">Texto da marca</div>

<!-- Cores neutras (gray) -->
<div class="bg-gray-50">Fundo cinza claro</div>
<div class="text-gray-900">Texto escuro</div>
<div class="border border-gray-200">Borda cinza</div>

<!-- Cores de estado -->
<div class="bg-success-50 text-success-700">Sucesso</div>
<div class="bg-warning-50 text-warning-700">Aviso</div>
<div class="bg-error-50 text-error-700">Erro</div>

<!-- Cores semânticas (adaptam ao tema) -->
<div class="bg-bg text-fg">Background e foreground adaptativos</div>
<div class="text-primary">Cor primária do tema</div>
```

### Espaçamento

```html
<!-- Padding e Margin -->
<div class="p-4">Padding 1rem (16px)</div>
<div class="px-6 py-3">Padding horizontal 1.5rem, vertical 0.75rem</div>
<div class="m-8">Margin 2rem (32px)</div>
<div class="space-y-4">Espaço vertical entre filhos</div>

<!-- Gap -->
<div class="flex gap-4">Espaço entre itens flex</div>
<div class="grid gap-6">Espaço entre itens grid</div>
```

### Tipografia

```html
<!-- Tamanhos de fonte -->
<p class="text-xs">Texto extra pequeno</p>
<p class="text-sm">Texto pequeno</p>
<p class="text-base">Texto base</p>
<p class="text-lg">Texto grande</p>
<h1 class="text-5xl">Título grande</h1>

<!-- Font weights -->
<p class="font-normal">Peso normal (400)</p>
<p class="font-semibold">Semi-negrito (600)</p>
<p class="font-bold">Negrito (700)</p>
```

### Border Radius

```html
<div class="rounded-sm">Arredondamento pequeno</div>
<div class="rounded-md">Arredondamento médio</div>
<div class="rounded-lg">Arredondamento grande</div>
<div class="rounded-full">Arredondamento completo</div>
```

### Sombras

```html
<div class="shadow-sm">Sombra pequena</div>
<div class="shadow-md">Sombra média</div>
<div class="shadow-lg">Sombra grande</div>
<div class="shadow-xl">Sombra extra grande</div>
```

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
