# @torq/preset-vite

Plugin Vite preset para o Torq Design System que automaticamente configura o Tailwind CSS v4.

## 🎯 O Que Faz

Este preset simplifica a configuração do Vite nas aplicações que usam o Design System, garantindo que:

- ✅ O plugin `@tailwindcss/vite` é automaticamente incluído
- ✅ Os caminhos corretos para o DS são configurados
- ✅ Tudo funciona sem configuração manual

## 📦 Instalação

```bash
pnpm add -D @torq/preset-vite
```

## 🚀 Uso Básico

```typescript
// vite.config.ts
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { torqPreset } from '@torq/preset-vite';

export default defineConfig({
  plugins: [
    vue(),
    ...torqPreset(),
  ],
});
```

## ⚙️ Opções

### `content`

Adicione caminhos extras para o Tailwind escanear:

```typescript
torqPreset({
  content: ['./custom/**/*.{vue,ts}'],
})
```

### `skipDsContent`

Pule a inclusão automática dos arquivos do DS (útil se você quiser controlar manualmente):

```typescript
torqPreset({
  skipDsContent: true,
})
```

## 📝 Caminhos Padrão

Por padrão, o preset inclui:

- `./src/**/*.{vue,ts,tsx,jsx,js}` - Seus arquivos fonte
- `./node_modules/@torq/ds/src/**/*.{vue,ts}` - Componentes do DS

## 🎓 Como Funciona

Este preset é essencialmente um wrapper conveniente que:

1. Importa o `@tailwindcss/vite`
2. Configura automaticamente os caminhos do content
3. Retorna o plugin configurado

É como ter um "atalho inteligente" que elimina a necessidade de configuração manual repetitiva.

## 🔄 Antes vs Depois

**Antes (sem preset):**

```typescript
import tailwind from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    vue(),
    tailwind({
      content: [
        "./src/**/*.{vue,ts}",
        "./node_modules/@torq/ds/src/**/*.{vue,ts}",
      ],
    }),
  ],
});
```

**Depois (com preset):**

```typescript
import { torqPreset } from "@torq/preset-vite";

export default defineConfig({
  plugins: [
    vue(),
    ...torqPreset(),
  ],
});
```

Muito mais simples! 🎉

