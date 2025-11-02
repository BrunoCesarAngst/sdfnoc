# 📁 Estrutura Completa do Projeto TorqVueApp

## 🌳 Visão Geral da Arquitetura

```
torqvueapp/
├── 📦 Monorepo (pnpm workspaces)
│   ├── apps/          # Aplicações frontend
│   └── packages/     # Pacotes compartilhados
```

---

## 📂 Estrutura Detalhada

### 🔹 Raiz do Projeto

```
torqvueapp/
├── 📄 package.json              # Configuração do monorepo
├── 📄 pnpm-workspace.yaml       # Workspaces do pnpm
├── 📄 pnpm-lock.yaml            # Lock file do pnpm
├── 📄 tsconfig.base.json        # TypeScript base compartilhado
├── 📄 eslint.config.js          # Configuração ESLint
├── 📄 commitlint.config.cjs     # Configuração Commitlint
├── 📄 docker-compose.yml        # Docker Compose
├── 📄 .gitignore                # Arquivos ignorados pelo Git
│
├── 📚 Documentação
│   ├── README.md
│   ├── DESENVOLVIMENTO.md
│   ├── DESIGN_SYSTEM_GUIDE.md
│   └── RESUMO_IMPLEMENTACAO.md
│
├── 🐳 Docker
│   └── docker/
│       └── Dockerfile.dev
│
├── 🖼️ Assets
│   └── imgs/
│       ├── Frame 75.png
│       ├── Frame 76.png
│       ├── Frame 79.png
│       ├── Frame 97.png
│       └── Frame 98*.png
│
├── 🔧 Configurações TypeScript
│   └── types/
│       └── global.d.ts
│
└── 📦 Workspaces
    ├── apps/
    └── packages/
```

---

## 📱 Apps (Aplicações Frontend)

### 🔹 `apps/docs/` - Documentação com Storybook

**Propósito**: Documentação interativa do Design System usando Storybook

```
apps/docs/
├── 📄 package.json              # Dependências do Storybook
├── 📄 vite.config.ts            # Configuração Vite
├── 📄 vitest.config.ts          # ✅ Configuração Vitest + Coverage
├── 📄 vitest.setup.ts           # ✅ Setup dos testes
├── 📄 tsconfig.json             # TypeScript config
├── 📄 tailwind.config.js        # Tailwind CSS config
├── 📄 chromatic.config.js       # ✅ Configuração Chromatic
├── 📄 .chromaticrc.json         # ✅ Config Chromatic (token)
├── 📄 test-runner.config.js     # Config Storybook Test Runner
│
├── 📚 Documentação
│   ├── COVERAGE.md              # ✅ Guia de cobertura de testes
│   ├── CHROMATIC.md             # ✅ Guia Chromatic
│   ├── CHROMATIC_SETUP.md       # ✅ Setup Chromatic
│   └── TESTING.md               # ✅ Guia de testes
│
├── 📖 Storybook
│   ├── .storybook/
│   │   ├── main.ts              # ✅ Config Storybook (addons)
│   │   ├── preview.ts           # ✅ Preview config (coverage params)
│   │   ├── style.css            # Estilos globais Storybook
│   │   └── test-runner.ts       # Config test runner
│   │
│   └── storybook-static/        # Build do Storybook
│       ├── index.html
│       ├── assets/
│       └── sb-addons/
│
├── 🧪 Testes
│   ├── src/__tests__/
│   │   ├── TorqBtn.spec.ts      # ✅ Testes de snapshot
│   │   └── __snapshots__/
│   │       └── TorqBtn.spec.ts.snap
│   │
│   └── coverage/                # ✅ Relatórios de cobertura
│       ├── index.html            # ✅ Relatório HTML interativo
│       ├── coverage-final.json   # ✅ Dados JSON
│       ├── lcov.info             # ✅ Formato LCOV
│       └── lcov-report/          # ✅ Relatório HTML detalhado
│
├── 🎨 Stories (Storybook)
│   └── src/stories/
│       ├── components/
│       │   └── TorqBtn.stories.ts  # ✅ Stories do TorqBtn
│       └── Foundations/
│           └── Tokens.stories.ts   # ✅ Stories de tokens
│
├── 💻 Código Fonte
│   └── src/
│       ├── App.vue               # App principal
│       ├── main.ts               # Entry point
│       ├── env.d.ts              # TypeScript declarations
│       └── styles.css            # Estilos globais
│
└── 📦 Builds
    ├── dist/                     # Build Vite
    └── coverage/                 # Relatórios de cobertura
```

**Funcionalidades Implementadas**:

- ✅ Storybook 8.6.14 com addons (a11y, interactions, coverage)
- ✅ Testes de snapshot com Vitest
- ✅ Cobertura de testes (v8 provider)
- ✅ Visual Tests com Chromatic
- ✅ Test Runner do Storybook

---

### 🔹 `apps/playground/` - Ambiente de Desenvolvimento

**Propósito**: Ambiente interativo para testar componentes

```
apps/playground/
├── 📄 package.json
├── 📄 vite.config.ts
├── 📄 tsconfig.json
├── 📄 tailwind.config.js
│
├── 💻 Código Fonte
│   └── src/
│       ├── App.vue               # App principal
│       ├── main.ts               # Entry point
│       ├── env.d.ts              # TypeScript declarations
│       └── styles.css            # Estilos globais
│
└── 📦 Builds
    └── dist/                     # Build Vite
```

---

## 📦 Packages (Pacotes Compartilhados)

### 🔹 `packages/ds/` - Design System

**Propósito**: Biblioteca de componentes Vue reutilizáveis

```
packages/ds/
├── 📄 package.json              # Metadados do pacote
├── 📄 vite.config.ts            # Build config
├── 📄 tsconfig.json              # TypeScript config
│
├── 💻 Código Fonte
│   └── src/
│       ├── index.ts              # Entry point (exports)
│       ├── env.d.ts              # TypeScript declarations
│       │
│       ├── 🧩 Componentes
│       │   └── components/
│       │       ├── TorqAlert.vue      # Componente Alert
│       │       ├── TorqAvatar.vue    # Componente Avatar
│       │       ├── TorqChip.vue     # Componente Chip (tags/filtros)
│       │       ├── TorqBtn.vue       # ✅ Componente Button (principal)
│       │       ├── TorqCard.vue      # Componente Card
│       │       ├── TorqHeader.vue     # Componente Header
│       │       ├── TorqInput.vue     # Componente Input
│       │       └── TorqSection.vue   # Componente Section
│       │
│       ├── 🎣 Composables
│       │   └── composables/
│       │       ├── useDarkMode.ts     # Composable dark mode
│       │       └── useTorqBtn.ts     # ✅ Composable do botão
│       │
│       └── 🎨 Estilos
│           ├── style.css              # Estilos base
│           ├── styles.css             # Estilos principais
│           ├── styles-standalone.css  # Estilos standalone
│           └── typography.css         # Tipografia
│
└── 📦 Builds
    └── dist/
        ├── index.js               # Bundle ES modules
        ├── index.umd.cjs          # Bundle UMD
        ├── index.css              # CSS compilado
        ├── typography.css          # CSS tipografia
        ├── index.d.ts             # TypeScript declarations
        ├── components/            # Declarações dos componentes
        └── composables/           # Declarações dos composables
```

**Componente Principal**:

- ✅ `TorqBtn.vue` - Botão com 7 variantes, estados, acessibilidade completa

---

### 🔹 `packages/tokens/` - Design Tokens

**Propósito**: Tokens de design (cores, espaçamentos, etc.)

```
packages/tokens/
├── 📄 package.json
├── 📄 tailwind.preset.js         # Preset Tailwind
│
├── 💻 Código Fonte
│   └── src/
│       └── theme.css             # ✅ CSS variables (tokens)
│
└── 📦 Builds
    └── dist/
        └── theme.css             # CSS compilado
```

**Tokens Disponíveis**:

- Cores (primary, secondary, danger, success, warning, info)
- Variantes (50, 100, 200, 300, 500, 600, 700, 800, 900, 950)
- Espaçamentos, bordas, tipografia

---

### 🔹 `packages/preset-vite/` - Preset Vite

**Propósito**: Configuração compartilhada do Vite

```
packages/preset-vite/
├── 📄 package.json
├── 📄 vite.config.ts
├── 📄 tsconfig.json
├── 📄 README.md
│
├── 💻 Código Fonte
│   └── src/
│       └── index.ts              # Configuração do preset
│
└── 📦 Builds
    └── dist/
        ├── index.js
        └── index.d.ts
```

---

## 🔧 Arquivos de Configuração Principais

### TypeScript

- `tsconfig.base.json` - Configuração base compartilhada
- `apps/*/tsconfig.json` - Configs específicas por app
- `packages/*/tsconfig.json` - Configs específicas por package

### Vite

- `apps/*/vite.config.ts` - Configs Vite por app
- `packages/*/vite.config.ts` - Configs de build por package

### ESLint

- `eslint.config.js` - Configuração global

### Commitlint

- `commitlint.config.cjs` - Padrões de commit

### Docker

- `docker-compose.yml` - Orquestração Docker
- `docker/Dockerfile.dev` - Imagem de desenvolvimento

### Testing

- `apps/docs/vitest.config.ts` - ✅ Config Vitest + Coverage
- `apps/docs/vitest.setup.ts` - ✅ Setup dos testes
- `apps/docs/test-runner.config.js` - Storybook Test Runner

### Storybook

- `apps/docs/.storybook/main.ts` - ✅ Config principal (addons)
- `apps/docs/.storybook/preview.ts` - ✅ Preview (coverage params)
- `apps/docs/.storybook/style.css` - Estilos globais

### Chromatic

- `apps/docs/chromatic.config.js` - ✅ Config Chromatic
- `apps/docs/.chromaticrc.json` - ✅ Token Chromatic

---

## 📊 Resumo de Funcionalidades Implementadas

### ✅ Design System (`packages/ds`)

- [x] 8 componentes Vue
- [x] 2 composables
- [x] Estilos com Tailwind CSS
- [x] TypeScript completo
- [x] Build otimizado (ES + UMD)

### ✅ Documentação (`apps/docs`)

- [x] Storybook 8.6.14 configurado
- [x] Stories interativas
- [x] Addons (a11y, interactions, coverage)
- [x] Visual Tests com Chromatic
- [x] Test Runner do Storybook

### ✅ Testes

- [x] Snapshot tests (Vitest)
- [x] Coverage reports (v8 provider)
- [x] Watermarks personalizadas (70%/90%)
- [x] Thresholds configuráveis
- [x] Relatórios HTML/JSON/LCOV

### ✅ CI/CD

- [x] Chromatic configurado
- [x] GitHub Actions ready
- [x] Scripts de build e teste

### ✅ Desenvolvimento

- [x] Monorepo com pnpm workspaces
- [x] Hot reload (Vite)
- [x] TypeScript strict mode
- [x] ESLint + Prettier
- [x] Docker para desenvolvimento

---

## 🎯 Estrutura de Dependências

```
torqvueapp (root)
├── apps/docs
│   ├── @torq/ds (workspace)
│   ├── @torq/tokens (workspace)
│   ├── Storybook + addons
│   ├── Vitest + coverage
│   └── Chromatic
│
├── apps/playground
│   ├── @torq/ds (workspace)
│   └── @torq/tokens (workspace)
│
└── packages/ds
    └── @torq/tokens (workspace)
```

---

## 📈 Métricas do Projeto

- **Componentes**: 8 componentes Vue
- **Composables**: 2 composables reutilizáveis
- **Stories**: 2 categorias (Components, Foundations)
- **Testes**: 10 testes de snapshot
- **Cobertura**: Configurada com thresholds 70%/90%
- **Builds**: ES modules + UMD

---

**Última atualização**: Documentação completa da estrutura do projeto
