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
├── 📄 package.json              # Configuração do monorepo e scripts
├── 📄 pnpm-workspace.yaml       # Workspaces do pnpm
├── 📄 pnpm-lock.yaml            # Lock file do pnpm
├── 📄 tsconfig.base.json        # TypeScript base compartilhado
├── 📄 eslint.config.js          # Configuração ESLint
├── 📄 commitlint.config.cjs     # Configuração Commitlint (Conventional Commits)
├── 📄 docker-compose.yml        # Docker Compose (dev + storybook)
├── 📄 .gitignore                # Arquivos ignorados pelo Git
│
├── 📚 Documentação
│   ├── README.md                # Visão geral do projeto
│   ├── DESENVOLVIMENTO.md       # Guia de desenvolvimento
│   └── ESTRUTURA_PROJETO.md    # Este arquivo
│
├── 🐳 Docker
│   └── docker/
│       └── Dockerfile.dev       # Imagem Docker para desenvolvimento
│
├── 🖼️ Assets
│   └── imgs/                    # Imagens do projeto
│
├── 🔧 Configurações TypeScript
│   └── types/
│       └── global.d.ts          # Declarações globais TypeScript
│
└── 📦 Workspaces
    ├── apps/
    └── packages/
```

---

## 📱 Apps (Aplicações Frontend)

### 🔹 `apps/docs/` - Documentação com Storybook

**Propósito**: Documentação interativa do Design System usando Storybook 8.6.14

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
│       └── env.d.ts              # TypeScript declarations
│
└── 📦 Builds
    ├── dist/                     # Build Vite
    └── coverage/                 # Relatórios de cobertura
```

**Funcionalidades Implementadas**:

- ✅ Storybook 8.6.14 com addons (a11y, interactions, coverage)
- ✅ Testes de snapshot com Vitest
- ✅ Cobertura de testes (v8 provider) com thresholds 70%/90%
- ✅ Visual Tests com Chromatic
- ✅ Test Runner do Storybook

---

### 🔹 `apps/playground/` - Ambiente de Desenvolvimento

**Propósito**: Ambiente interativo para testar componentes em tempo real

```
apps/playground/
├── 📄 package.json
├── 📄 vite.config.ts
├── 📄 tsconfig.json
├── 📄 tailwind.config.js
│
├── 💻 Código Fonte
│   └── src/
│       ├── App.vue               # App principal com demonstrações
│       ├── main.ts               # Entry point
│       ├── env.d.ts              # TypeScript declarations
│       └── styles.css            # Estilos globais
│
├── 📁 public/
│   ├── favicon.svg
│   └── logo.svg
│
└── 📦 Builds
    └── dist/                     # Build Vite
```

---

## 📦 Packages (Pacotes Compartilhados)

### 🔹 `packages/ds/` - Design System

**Propósito**: Biblioteca de componentes Vue reutilizáveis e composables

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
│       ├── 🧩 Componentes (24 componentes)
│       │   └── components/
│       │       ├── TorqAlert.vue         # Alertas e notificações
│       │       ├── TorqAvatar.vue       # Avatar de usuário
│       │       ├── TorqBreadcrumb.vue    # Navegação breadcrumb
│       │       ├── TorqBtn.vue          # ✅ Botão (7 variantes)
│       │       ├── TorqCard.vue         # Cartões e containers
│       │       ├── TorqCheckbox.vue     # Caixa de seleção
│       │       ├── TorqChip.vue         # Tags e chips
│       │       ├── TorqComboField.vue   # Campo combinado (input + select)
│       │       ├── TorqContextMenu.vue  # Menu de contexto
│       │       ├── TorqDataTable.vue    # Tabelas de dados
│       │       ├── TorqDateField.vue    # Campo de data
│       │       ├── TorqDialog.vue       # Diálogos modais
│       │       ├── TorqHeader.vue       # Cabeçalho da aplicação
│       │       ├── TorqIcon.vue         # Ícones do sistema
│       │       ├── TorqInput.vue        # Campo de entrada de texto
│       │       ├── TorqMoneyField.vue   # Campo monetário
│       │       ├── TorqSection.vue      # Seções de conteúdo
│       │       ├── TorqSlider.vue       # Controle deslizante
│       │       ├── TorqSwitch.vue       # Interruptor toggle
│       │       ├── TorqTabs.vue         # Abas de navegação
│       │       ├── TorqTextField.vue     # Campo de texto avançado
│       │       ├── TorqToolbar.vue      # Barra de ferramentas
│       │       ├── TorqTreeNode.vue     # Nó da árvore
│       │       ├── TorqTreeView.vue     # Visualização em árvore
│       │       └── breadcrumb-types.ts  # Tipos do breadcrumb
│       │
│       ├── 🎣 Composables (21 composables)
│       │   └── composables/
│       │       ├── useTorqDarkMode.ts          # Gerenciamento de tema escuro/claro
│       │       ├── useTorqBtn.ts              # ✅ Lógica do botão
│       │       ├── useTorqInput.ts            # Lógica de input
│       │       ├── useTorqTextField.ts       # Lógica de campo de texto
│       │       ├── useTorqComboField.ts      # Lógica de campo combinado
│       │       ├── useTorqMoneyField.ts      # Lógica de campo monetário
│       │       ├── useTorqDateField.ts       # Lógica de campo de data
│       │       ├── useTorqCheckbox.ts        # Lógica de checkbox
│       │       ├── useTorqSwitch.ts          # Lógica de switch
│       │       ├── useTorqSlider.ts          # Lógica de slider
│       │       ├── useTorqChip.ts            # Lógica de chip
│       │       ├── useTorqDataTable.ts       # Lógica de tabela de dados
│       │       ├── useTorqDialog.ts         # Lógica de diálogo
│       │       ├── useTorqTreeView.ts       # Lógica de árvore
│       │       ├── useTorqTreeKeyboard.ts   # Navegação por teclado em árvore
│       │       ├── useTorqVirtualScroll.ts  # Scroll virtualizado
│       │       ├── useTorqBreadcrumb.ts     # Lógica de breadcrumb
│       │       ├── useTorqContextMenu.ts    # Lógica de menu de contexto
│       │       ├── useTorqFieldPermissions.ts # Permissões de campos
│       │       ├── useTorqTabs.ts           # Lógica de abas (useTorqTabs)
│       │       └── useTorqToolbar.ts        # Lógica de toolbar (useTorqToolbar, useTorqToolbarSearch e useTorqToolbarActions)
│       │
│       ├── 🛠️ Utilitários
│       │   └── utils/
│       │       └── icon-registry.ts         # Sistema de registro de ícones
│       │
│       ├── 🌍 Internacionalização
│       │   ├── i18n.ts                      # Configuração i18n
│       │   ├── messages.ts                  # Mensagens traduzidas (pt-BR, en-US)
│       │   └── useTorqIntl.ts               # Composable de internacionalização
│       │
│       ├── 📝 Tipos
│       │   └── types.ts                     # Tipos TypeScript compartilhados
│       │
│       └── 🎨 Estilos
│           ├── style.css                    # Estilos base
│           └── typography.css                # Tipografia
│
├── 🔧 Scripts
│   └── scripts/
│       ├── generate-safelist.js             # Gera safelist Tailwind (legado)
│       └── generate-tailwind-safelist.js    # Gera safelist Tailwind (atual)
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

- ✅ `TorqBtn.vue` - Botão com 7 variantes (primary, secondary, danger, success, warning, info, ghost), estados (hover, active, disabled), e acessibilidade completa

**Estatísticas**:

- **24 Componentes Vue** (.vue)
- **21 Composables** TypeScript (.ts)
- **i18n** com suporte a pt-BR e en-US
- **Icon Registry** para gerenciamento de ícones

---

### 🔹 `packages/tokens/` - Design Tokens

**Propósito**: Tokens de design (cores, espaçamentos, tipografia, etc.)

```
packages/tokens/
├── 📄 package.json
├── 📄 tailwind.preset.js         # Preset Tailwind
│
├── 💻 Código Fonte
│   └── src/
│       ├── theme.css             # ✅ CSS variables principais (tokens)
│       ├── primitives.css        # Tokens primitivos
│       ├── semantic-tokens.css   # Tokens semânticos
│       ├── tailwind-theme.css    # Tema Tailwind
│       └── tokens.css            # Tokens consolidados
│
├── 🔧 Scripts
│   ├── build.js                  # Script de build
│   └── dev.js                    # Script de desenvolvimento (watch)
│
└── 📦 Builds
    └── dist/
        ├── theme.css             # CSS compilado principal
        ├── primitives.css
        ├── semantic-tokens.css
        ├── tailwind-theme.css
        └── tokens.css
```

**Tokens Disponíveis**:

- **Cores**: primary, secondary, danger, success, warning, info
- **Variantes**: 50, 100, 200, 300, 500, 600, 700, 800, 900, 950
- **Espaçamentos**: Sistema de espaçamento consistente
- **Bordas**: Raio, largura, estilo
- **Tipografia**: Fontes, tamanhos, pesos, line-heights
- **Semânticos**: Tokens semânticos para temas (dark/light)

---

### 🔹 `packages/preset-vite/` - Preset Vite

**Propósito**: Configuração compartilhada do Vite para apps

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
- `types/global.d.ts` - Declarações globais TypeScript

### Vite

- `apps/*/vite.config.ts` - Configs Vite por app
- `packages/*/vite.config.ts` - Configs de build por package
- `packages/preset-vite/src/index.ts` - Preset compartilhado

### ESLint

- `eslint.config.js` - Configuração global com plugins Vue e acessibilidade

### Commitlint

- `commitlint.config.cjs` - Padrões de commit (Conventional Commits)

### Docker

- `docker-compose.yml` - Orquestração Docker (services: dev, storybook)
- `docker/Dockerfile.dev` - Imagem de desenvolvimento

### Testing

- `apps/docs/vitest.config.ts` - ✅ Config Vitest + Coverage
- `apps/docs/vitest.setup.ts` - ✅ Setup dos testes
- `apps/docs/test-runner.config.js` - Storybook Test Runner

### Storybook

- `apps/docs/.storybook/main.ts` - ✅ Config principal (addons: a11y, interactions, coverage)
- `apps/docs/.storybook/preview.ts` - ✅ Preview (coverage params)
- `apps/docs/.storybook/style.css` - Estilos globais
- `apps/docs/.storybook/test-runner.ts` - Config test runner

### Chromatic

- `apps/docs/chromatic.config.js` - ✅ Config Chromatic
- `apps/docs/.chromaticrc.json` - ✅ Token Chromatic

### Tailwind CSS

- `apps/*/tailwind.config.js` - Configs Tailwind por app
- `packages/tokens/tailwind.preset.js` - Preset Tailwind com tokens

---

## 🔄 Scripts Principais

### Scripts de Desenvolvimento

- `pnpm dev` - Inicia ambiente completo (Docker)
- `pnpm dev:setup` - Setup inicial do projeto
- `pnpm dev:docker` - Reinicia containers Docker
- `pnpm dev:docker:logs` - Visualiza logs dos containers
- `pnpm dev:docs` - Rodar Storybook local
- `pnpm dev:playground` - Rodar Playground local
- `pnpm dev:ds` - Watch mode do DS
- `pnpm dev:tokens` - Watch mode dos tokens
- `pnpm dev:all` - Todos os watch modes simultaneamente

### Scripts de Build

- `pnpm build` - Builda todos os packages
- `pnpm build:all` - Build completo (script cross-platform)
- `pnpm build:packages` - Build apenas packages essenciais
- `pnpm build:tokens` - Build tokens
- `pnpm build:ds` - Build design system

### Scripts de Documentação

- `pnpm storybook` - Iniciar Storybook
- `pnpm build-storybook` - Buildar Storybook estático
- `pnpm chromatic` - Executar testes visuais Chromatic
- `pnpm chromatic:ci` - Chromatic em CI
- `pnpm chromatic:accept` - Aceitar mudanças Chromatic

### Scripts de Testes

- `pnpm test` - Rodar todos os testes
- `pnpm test:coverage` - Testes com cobertura

### Scripts de Utilitários

- `pnpm safelist` - Gerar safelist Tailwind
- `pnpm clean` - Limpar build artifacts
- `pnpm clean:full` - Limpeza completa (incluindo node_modules)

### Scripts de Qualidade

- `pnpm lint` - Verificar código
- `pnpm format` - Formatar código
- `pnpm format:check` - Verificar formatação

---

## 📊 Resumo de Funcionalidades Implementadas

### ✅ Design System (`packages/ds`)

- [x] **24 componentes Vue** reutilizáveis
- [x] **21 composables** para lógica compartilhada
- [x] Estilos com Tailwind CSS v4
- [x] TypeScript completo (strict mode)
- [x] Build otimizado (ES modules + UMD)
- [x] Internacionalização (i18n) - pt-BR, en-US
- [x] Sistema de ícones (icon registry)
- [x] Dark mode completo

### ✅ Documentação (`apps/docs`)

- [x] Storybook 8.6.14 configurado
- [x] Stories interativas para componentes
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
- [x] Scripts de build e teste cross-platform
- [x] Conventional Commits com commitlint

### ✅ Desenvolvimento

- [x] Monorepo com pnpm workspaces
- [x] Hot reload (Vite)
- [x] TypeScript strict mode
- [x] ESLint + Prettier
- [x] Docker para desenvolvimento consistente
- [x] Scripts inteligentes automáticos
- [x] Safelist Tailwind automática

---

## 🎯 Estrutura de Dependências

```
torqvueapp (root)
├── apps/docs
│   ├── @torq/ds (workspace)
│   ├── @torq/tokens (workspace)
│   ├── @torq/preset-vite (workspace)
│   ├── Storybook 8.6.14 + addons
│   ├── Vitest + coverage
│   └── Chromatic
│
├── apps/playground
│   ├── @torq/ds (workspace)
│   ├── @torq/tokens (workspace)
│   ├── @torq/preset-vite (workspace)
│   └── Vue 3 + Vite
│
└── packages/ds
    ├── @torq/tokens (workspace)
    ├── Vue 3
    ├── Tailwind CSS v4
    ├── Maska (máscaras de input)
    └── Zod (validação)
```

---

## 📈 Métricas do Projeto

- **Componentes**: 24 componentes Vue
- **Composables**: 21 composables reutilizáveis
- **Stories**: 2 categorias (Components, Foundations)
- **Testes**: Testes de snapshot configurados
- **Cobertura**: Configurada com thresholds 70%/90%
- **Builds**: ES modules + UMD
- **Idiomas**: 2 (pt-BR, en-US)
- **Temas**: 2 (light, dark)
- **Packages**: 3 packages compartilhados
- **Apps**: 2 aplicações (docs, playground)

---

## 🐳 Docker Services

### Service: `dev`

- **Porta**: 5173 (Playground)
- **Comando**: Inicia tokens, ds e playground em modo watch
- **Volumes**: Todos os workspaces montados
- **Healthcheck**: Verifica se playground está rodando

### Service: `storybook`

- **Porta**: 6006 (Storybook)
- **Comando**: Inicia tokens, ds e storybook em modo watch
- **Volumes**: Todos os workspaces montados
- **Healthcheck**: Verifica se storybook está rodando

---

## 📚 Documentação Relacionada

- [README.md](./README.md) - Visão geral do projeto
- [Guia de Desenvolvimento](./DESENVOLVIMENTO.md) - Como desenvolver no projeto
- [Guia de Versionamento](./VERSIONAMENTO.md) - Processo de versionamento
- [Changelog](./CHANGELOG.md) - Histórico de mudanças

---

**Última atualização**: 2025-11-05 - Documentação completa da estrutura do projeto com todos os componentes e composables listados
