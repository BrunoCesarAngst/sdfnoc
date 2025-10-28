# Guia do Design System Torq

## 🎯 Objetivo Alcançado

O Design System agora funciona com **zero configuração** para o desenvolvedor. Todos os estilos e tokens são automaticamente injetados ao usar os componentes.

## ✅ O que Foi Implementado

### 1. **Fonte Única de Verdade: @torq/tokens**

- Arquivo `theme.css` define todas as variáveis CSS
- Preset do Tailwind (`tailwind.preset.js`) mapeia tokens para classes CSS
- Classes descritivas: `bg-brand-600`, `text-gray-900`, `text-success-500`

### 2. **Auto-Injeção de Estilos**

- `@torq/ds/src/index.ts` importa automaticamente `styles-injected.css`
- CSS inclui: tokens + tipografia + reset + estilos base
- Total compilado: ~9.5KB gzipped (~2KB)

### 3. **Preset Tailwind Compartilhado**

- Apps usam o preset: `import preset from "@torq/tokens/preset"`
- Garante consistência de classes entre DS e apps
- Suporta todas as cores, spacing, tipografia, radius, shadows

## 🚀 Como Usar (Desenvolvedor)

### Configuração Inicial (Uma vez apenas)

**1. Instalar dependências:**

```bash
pnpm install
```

**2. Construir pacotes (automático via postinstall):**

```bash
pnpm build:packages
```

### Uso em uma Nova Aplicação

**1. Adicionar dependência:**

```json
{
  "dependencies": {
    "@torq/ds": "workspace:*"
  }
}
```

**2. Criar tailwind.config.js:**

```javascript
import preset from "@torq/tokens/preset";

export default {
  presets: [preset],
  content: ["./src/**/*.{vue,ts}"],
};
```

**3. Adicionar Tailwind ao styles.css:**

```css
@import "tailwindcss";
```

**4. Importar no main.ts e usar:**

```typescript
import { createApp } from "vue";
import App from "./App.vue";
import "./styles.css"; // Importante para carregar o Tailwind

createApp(App).mount("#app");
```

**5. Usar componentes e classes:**

```vue
<script setup lang="ts">
import { TorqBtn, TorqCard } from "@torq/ds";
</script>

<template>
  <div class="p-8 bg-gray-50">
    <TorqCard title="Exemplo" class="max-w-md">
      <p class="text-gray-700 mb-4">Use classes do Tailwind diretamente!</p>
      <TorqBtn variant="primary" class="w-full"> Botão </TorqBtn>
    </TorqCard>
  </div>
</template>
```

## 🎨 Classes Disponíveis

### Cores

```html
<!-- Brand Colors -->
bg-brand-50 até bg-brand-950 text-brand-50 até text-brand-950

<!-- Gray Colors -->
bg-gray-50 até bg-gray-950 text-gray-50 até text-gray-950

<!-- Status Colors -->
bg-success-50, bg-success-500, bg-success-600, bg-success-700 bg-warning-50,
bg-warning-500, bg-warning-600, bg-warning-700 bg-error-50, bg-error-500,
bg-error-600, bg-error-700

<!-- Semantic (adaptam ao tema) -->
bg-bg, bg-bg-secondary, bg-bg-tertiary text-fg, text-fg-secondary,
text-fg-tertiary text-primary, text-primary-hover, text-primary-active
```

### Espaçamento

```html
<!-- Valores: 0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 16, 20, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60, 64, 72, 80, 96 -->
p-4, px-6, py-3, m-8, gap-4, space-y-4
```

### Tipografia

```html
<!-- Tamanhos: xs, sm, base, lg, xl, 2xl, 3xl, 4xl, 5xl, 6xl -->
text-xs, text-base, text-5xl

<!-- Pesos: thin, light, normal, medium, semibold, bold, extrabold, black -->
font-normal, font-semibold, font-bold

<!-- Line heights: none, tight, snug, normal, relaxed, loose -->
leading-none, leading-normal, leading-relaxed
```

### Border Radius

```html
rounded-none, rounded-sm, rounded, rounded-md, rounded-lg, rounded-xl,
rounded-2xl, rounded-3xl, rounded-full
```

### Sombras

```html
shadow-sm, shadow-md, shadow-lg, shadow-xl, shadow-2xl, shadow-inner
```

## 📦 Componentes Disponíveis

- `TorqBtn` - Botões com variantes (primary, secondary, ghost, success, warning, danger, info)
- `TorqInput` - Campos de entrada com estados (error, disabled)
- `TorqCard` - Cards com título, subtitle e padding customizável
- `TorqAlert` - Alertas com variantes (info, success, warning, error)
- `TorqBadge` - Tags com variantes e tamanhos
- `TorqAvatar` - Avatares com iniciais
- `TorqHeader` - Cabeçalho da aplicação
- `TorqSection` - Seção com título e descrição
- `useDarkMode` - Composable para tema escuro

## 🔄 Fluxo de Build

1. **@torq/tokens** é construído primeiro → gera `dist/theme.css`
2. **@torq/ds** é construído depois → importa tokens, gera `dist/index.css` e `dist/index.js`
3. **Apps** usam o DS → estilos são injetados automaticamente

## 🐳 Rodar no Docker

```bash
docker-compose up
```

- Playground: http://localhost:5173
- Docs: http://localhost:6006

## 🔧 Desenvolvimento

```bash
# Rodar playground
pnpm dev:playground

# Rodar docs
pnpm dev:docs

# Rodar todos
pnpm dev:all
```

## 💡 Benefícios

### Para o Desenvolvedor

✅ **Zero configuração** - Só importar e usar
✅ **Classes descritivas** - `bg-brand-600` é mais claro que variáveis abstratas
✅ **Autocomplete** - TypeScript sugere componentes
✅ **Consistência** - Preset garante mesmas classes em todo projeto
✅ **Tema automático** - Dark mode funciona automaticamente

### Para o Design System

✅ **Fonte única de verdade** - Tudo vem de `@torq/tokens`
✅ **Fácil manutenção** - Mudar cor em um lugar atualiza tudo
✅ **Escalável** - Adicionar novos tokens é simples
✅ **Tipado** - TypeScript valida componentes
✅ **Performático** - CSS minificado e otimizado

## 🎓 Conceitos

### Tokens

Valores primitivos definidos no `theme.css`:

- Cores em formato OKLCH (mais perceptual)
- Espaçamentos em rem (acessível)
- Tipografia escalável
- Border radius, sombras, etc.

### Preset Tailwind

Mapeia tokens para classes CSS utilitárias:

- `--color-brand-600` → classe `bg-brand-600`
- `--spacing-4` → classe `p-4`
- `--text-lg` → classe `text-lg`

### Auto-Injeção

CSS é importado automaticamente via JavaScript:

```typescript
// packages/ds/src/index.ts
import "./styles-injected.css"; // Auto-injeta no bundle
```

### Tema Dinâmico

Variáveis CSS mudam baseado em `data-theme`:

```css
:root[data-theme="dark"] {
  --color-bg: var(--color-gray-900);
  --color-fg: var(--color-gray-50);
}
```

## 🆘 Troubleshooting

### "Estilos não aparecem"

1. Verificar se `pnpm build:packages` foi executado
2. Verificar se `tailwind.config.js` usa o preset
3. Verificar se `@import "tailwindcss";` está no styles.css
4. Limpar cache: `rm -rf node_modules/.vite`

### "Classes CSS não funcionam"

1. Verificar se o preset está configurado
2. Verificar se o content do Tailwind está correto
3. Rodar `pnpm build:packages` novamente

### "TypeScript errors"

1. Reiniciar TypeScript Server (VS Code: Ctrl+Shift+P → "Restart TS Server")
2. Verificar se `dist/` do DS foi gerado com tipos
3. Rodar `pnpm build:ds` manualmente

## 📝 Checklist de Setup

- [ ] `pnpm install` executado
- [ ] `pnpm build:packages` executado com sucesso
- [ ] `packages/ds/dist/index.css` existe (~9.5KB)
- [ ] `packages/ds/dist/index.js` existe
- [ ] `packages/ds/dist/index.d.ts` existe
- [ ] App tem `tailwind.config.js` com preset
- [ ] App tem `@import "tailwindcss";` no styles.css
- [ ] App importa componentes: `import { TorqBtn } from '@torq/ds'`
- [ ] Servidor dev rodando sem erros

---

**Resultado:** Design System funcional com zero configuração! 🎉
