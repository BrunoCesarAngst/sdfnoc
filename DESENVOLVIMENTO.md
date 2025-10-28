# Torq Design System - Desenvolvimento

## 🚀 Como rodar o projeto

### Desenvolvimento completo (recomendado)

```bash
# Terminal 1: Buildar tokens e DS em modo watch
pnpm build:tokens && pnpm dev:ds

# Terminal 2: Rodar a documentação
pnpm dev:docs

# Terminal 3: Rodar o playground
pnpm dev:playground
```

### Desenvolvimento rápido

```bash
# Apenas a documentação (usa DS já buildado)
pnpm dev:docs
```

## 🔄 Sincronização automática

### Mudanças nos Tokens (`packages/tokens/src/theme.css`)

1. Edite o arquivo
2. Execute: `pnpm build:tokens`
3. As aplicações recarregam automaticamente

### Mudanças no DS (`packages/ds/src/`)

1. Edite os componentes/composables
2. Execute: `pnpm build:ds`
3. As aplicações recarregam automaticamente

### Mudanças nas Aplicações (`apps/docs/` ou `apps/playground/`)

1. Edite os arquivos
2. Hot reload automático

## 📁 Estrutura

```
packages/
├── tokens/          # Design tokens (cores, espaçamentos, etc.)
└── ds/              # Componentes Vue + composables

apps/
├── docs/            # Documentação do DS
└── playground/      # Playground para testar componentes
```

## 🎨 Como usar os componentes

```vue
<script setup>
import { TorqBtn, TorqInput, useDarkMode } from "@torq/ds";
</script>

<template>
  <TorqBtn variant="primary" @click="handleClick"> Clique aqui </TorqBtn>
</template>
```

## 🌙 Tema escuro

```vue
<script setup>
import { useDarkMode } from "@torq/ds";

const { isDark, toggle } = useDarkMode();
</script>

<template>
  <button @click="toggle">
    {{ isDark ? "Claro" : "Escuro" }}
  </button>
</template>
```
