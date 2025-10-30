# Torq Design System

> Design System completo e moderno com Vue 3, Tailwind CSS v4, TypeScript e acessibilidade WCAG AA.

## 🚀 Início Rápido

### Primeira vez

```bash
# Instalar dependências e buildar tudo
pnpm dev:setup
```

### Desenvolvimento

```bash
# Iniciar ambiente completo (Docker)
pnpm dev
```

Isso irá:

- ✅ Verificar dependências
- ✅ Instalar pacotes
- ✅ Buildar @torq/tokens e @torq/ds
- ✅ Gerar safelist do Tailwind
- ✅ Iniciar containers Docker

**Acesse:**

- 📍 Playground: http://localhost:5173
- 📍 Storybook: http://localhost:6006

## 📦 Packages

| Package             | Descrição                                       |
| ------------------- | ----------------------------------------------- |
| `@torq/tokens`      | Design tokens (cores, espaçamentos, tipografia) |
| `@torq/ds`          | Componentes Vue reutilizáveis                   |
| `@torq/preset-vite` | Configuração Vite + Tailwind                    |
| `@torq/playground`  | Aplicação demo                                  |
| `@torq/docs`        | Storybook                                       |

## 🔧 Comandos Úteis

### Desenvolvimento

```bash
pnpm dev                    # Iniciar tudo
pnpm dev:docker             # Reiniciar containers
pnpm dev:docker:logs        # Ver logs
pnpm safelist               # Gerar safelist Tailwind
```

### Build

```bash
pnpm build:all              # Buildar tudo
pnpm build:packages         # Buildar apenas packages
```

### Limpeza

```bash
pnpm clean                  # Limpar build artifacts
pnpm clean:full             # Limpeza completa
```

## 🎨 Criar/Atualizar Componente

1. Criar `packages/ds/src/components/TorqMeuComponent.vue`
2. Exportar em `packages/ds/src/index.ts`
3. Gerar safelist: `pnpm safelist`
4. Rebuildar: `pnpm build:packages`
5. Reiniciar: `pnpm dev:docker`

## 📖 Documentação

- [Fluxo de Trabalho](./scripts/README.md)
- [Componentes](./packages/ds/README.md)
- [Storybook](http://localhost:6006)

## 🎯 Características

- ✅ **Vue 3** com Composition API
- ✅ **TypeScript** completo
- ✅ **Tailwind CSS v4** com design tokens
- ✅ **WCAG AA** - Acessibilidade completa
- ✅ **Design System** escalável
- ✅ **Docker** para desenvolvimento consistente
- ✅ **Scripts inteligentes** automáticos

## 🏗️ Estrutura

```
torqvueapp/
├── packages/
│   ├── tokens/        # Design tokens
│   ├── ds/            # Componentes
│   └── preset-vite/   # Config Vite
├── apps/
│   ├── playground/    # Demo app
│   └── docs/          # Storybook
└── scripts/           # Scripts utilitários
```

## 📝 Licença

MIT
