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

### Desenvolvimento Local (sem Docker)

```bash
# Terminal 1: Buildar tokens e DS em modo watch
pnpm build:tokens && pnpm dev:ds

# Terminal 2: Rodar a documentação
pnpm dev:docs

# Terminal 3: Rodar o playground
pnpm dev:playground
```

## 📦 Packages

| Package             | Descrição                                       |
| ------------------- | ----------------------------------------------- |
| `@torq/tokens`      | Design tokens (cores, espaçamentos, tipografia) |
| `@torq/ds`          | Componentes Vue reutilizáveis                   |
| `@torq/preset-vite` | Configuração Vite + Tailwind                    |
| `@torq/playground`  | Aplicação demo                                  |
| `@torq/docs`        | Storybook                                       |

## 🎨 Componentes Disponíveis

### Componentes de Interface (24 componentes)

- **TorqBtn** - Botão com 7 variantes e estados
- **TorqInput** - Campo de entrada de texto
- **TorqTextField** - Campo de texto avançado
- **TorqComboField** - Campo combinado (input + select)
- **TorqDateField** - Campo de data
- **TorqMoneyField** - Campo monetário
- **TorqCheckbox** - Caixa de seleção
- **TorqSwitch** - Interruptor toggle
- **TorqSlider** - Controle deslizante
- **TorqAlert** - Alertas e notificações
- **TorqCard** - Cartões e containers
- **TorqAvatar** - Avatar de usuário
- **TorqIcon** - Ícones do sistema
- **TorqHeader** - Cabeçalho da aplicação
- **TorqSection** - Seções de conteúdo
- **TorqDialog** - Diálogos modais
- **TorqDataTable** - Tabelas de dados
- **TorqTreeView** / **TorqTreeNode** - Visualização em árvore
- **TorqBreadcrumb** - Navegação breadcrumb
- **TorqChip** - Tags e chips
- **TorqContextMenu** - Menu de contexto
- **TorqTabs** - Abas de navegação
- **TorqToolbar** - Barra de ferramentas

### Composables (21 composables)

- `useTorqDarkMode` - Gerenciamento de tema escuro/claro
- `useTorqBtn` - Lógica do botão
- `useTorqInput` - Lógica de input
- `useTorqTextField` - Lógica de campo de texto
- `useTorqComboField` - Lógica de campo combinado
- `useTorqMoneyField` - Lógica de campo monetário
- `useTorqDateField` - Lógica de campo de data
- `useTorqCheckbox` - Lógica de checkbox
- `useTorqSwitch` - Lógica de switch
- `useTorqSlider` - Lógica de slider
- `useTorqChip` - Lógica de chip
- `useTorqDataTable` - Lógica de tabela de dados
- `useTorqDialog` - Lógica de diálogo
- `useTorqTreeView` - Lógica de árvore
- `useTorqTreeKeyboard` - Navegação por teclado em árvore
- `useTorqVirtualScroll` - Scroll virtualizado
- `useTorqBreadcrumb` - Lógica de breadcrumb
- `useTorqContextMenu` - Lógica de menu de contexto
- `useTorqFieldPermissions` - Permissões de campos
- `useTorqTabs` - Lógica de abas
- `useTorqToolbar` - Lógica de toolbar (com `useTorqToolbarSearch` e `useTorqToolbarActions`)

### Funcionalidades Extras

- **i18n** - Internacionalização (pt-BR, en-US)
- **Icon Registry** - Sistema de registro de ícones
- **Dark Mode** - Suporte completo a tema escuro/claro

## 🔧 Comandos Úteis

### Desenvolvimento

```bash
pnpm dev                    # Iniciar tudo (Docker)
pnpm dev:setup              # Setup inicial
pnpm dev:docker             # Reiniciar containers
pnpm dev:docker:logs        # Ver logs
pnpm dev:docs               # Rodar Storybook local
pnpm dev:playground         # Rodar Playground local
pnpm dev:ds                 # Watch mode do DS
pnpm dev:tokens             # Watch mode dos tokens
pnpm dev:all                # Todos os watch modes
pnpm safelist               # Gerar safelist Tailwind
```

### Gerenciamento de Serviços (Dev Container)

```bash
pnpm start    # Iniciar Playground + Storybook
pnpm stop     # Parar todos os serviços
pnpm restart  # Reiniciar todos os serviços
pnpm status   # Ver status dos serviços
```

### Git e Push (Dev Container)

**Para fazer push no Dev Container**:

- **SSH (recomendado)**: Configure SSH no seu computador e use `git remote set-url origin git@gitlab.com:unati/torqvueapp.git`
- **Token**: Use token GitLab para autenticação
- **Push manual**: Faça push fora do container (mais simples)

**Veja mais detalhes**:

- [.devcontainer/GIT_RAPIDO.md](.devcontainer/GIT_RAPIDO.md) - ⚡ Guia rápido
- [.devcontainer/SSH_SETUP.md](.devcontainer/SSH_SETUP.md) - 🔑 Configurar SSH passo a passo
- [.devcontainer/CONFIGURAR_GIT.md](.devcontainer/CONFIGURAR_GIT.md) - 📚 Guia completo

### Build

```bash
pnpm build                  # Buildar todos os packages
pnpm build:all              # Buildar tudo (script completo)
pnpm build:packages         # Buildar apenas packages essenciais
pnpm build:tokens           # Buildar tokens
pnpm build:ds               # Buildar design system
```

### Documentação

```bash
pnpm storybook              # Iniciar Storybook
pnpm build-storybook        # Buildar Storybook estático
pnpm chromatic              # Executar testes visuais Chromatic
pnpm chromatic:ci           # Chromatic em CI
pnpm chromatic:accept       # Aceitar mudanças Chromatic
```

### Testes

```bash
pnpm test                   # Rodar todos os testes
pnpm test:coverage          # Testes com cobertura
```

### Limpeza

```bash
pnpm clean                  # Limpar build artifacts
pnpm clean:full             # Limpeza completa (incluindo node_modules)
```

### Linting e Formatação

```bash
pnpm lint                   # Verificar código
pnpm format                 # Formatar código
pnpm format:check           # Verificar formatação
```

## 🎨 Criar/Atualizar Componente

1. Criar `packages/ds/src/components/TorqMeuComponent.vue`
2. Criar composable opcional `packages/ds/src/composables/useTorqMeuComponent.ts`
3. Exportar em `packages/ds/src/index.ts`
4. Gerar safelist: `pnpm safelist`
5. Rebuildar: `pnpm build:packages`
6. Reiniciar: `pnpm dev:docker` (ou hot reload automático em modo watch)

## 📖 Documentação

### 📚 Guias Principais

- [Estrutura do Projeto](./ESTRUTURA_PROJETO.md) - Arquitetura completa
- [Guia de Desenvolvimento](./DESENVOLVIMENTO.md) - Desenvolvimento detalhado
- [Guia de Versionamento](./VERSIONAMENTO.md) - Como versionar o projeto
- [Changelog](./CHANGELOG.md) - Histórico de mudanças

### 🔧 Documentação Técnica

- [Guia de Hot Reload](./docs/HOT_RELOAD.md) - Configuração e troubleshooting de HMR
- [Configuração GitLab](./docs/CONFIGURACAO_GITLAB.md) - Configuração de CI/CD
- [Variáveis de Ambiente](./VARIAVEIS_AMBIENTE.md) - Variáveis de ambiente do projeto

### 🛠️ Ferramentas

- [Scripts e Workflows](./scripts/README.md) - Scripts e workflows
- [Storybook](http://localhost:6006) - Documentação interativa dos componentes

### 📝 Documentos Técnicos

- [Refatoração: Filtros do Turbo](./docs/REFATORACAO_FILTROS_TURBO.md) - Centralização de filtros
- [Refatoração: Script de Dev](./docs/REFATORACAO_SCRIPT_DEV.md) - Script unificado
- [Troubleshooting: Erro TDZ](./docs/TROUBLESHOOTING-ERRO-TDZ-BLUE.md) - Solução de erro específico
- [Solução: Erro 504](./docs/SOLUCAO_ERRO_504.md) - Solução para erro 504

## 🎯 Características

- ✅ **Vue 3** com Composition API
- ✅ **TypeScript** completo e strict mode
- ✅ **Tailwind CSS v4** com design tokens
- ✅ **WCAG AA** - Acessibilidade completa
- ✅ **24 Componentes** Vue reutilizáveis
- ✅ **21 Composables** para lógica compartilhada
- ✅ **i18n** - Suporte a múltiplos idiomas
- ✅ **Design System** escalável
- ✅ **Docker** para desenvolvimento consistente
- ✅ **Scripts inteligentes** automáticos
- ✅ **Storybook 8.6** com addons (a11y, interactions, coverage)
- ✅ **Testes** com Vitest e cobertura
- ✅ **Visual Tests** com Chromatic
- ✅ **Monorepo** com pnpm workspaces

## 🏗️ Estrutura

```
torqvueapp/
├── packages/
│   ├── tokens/        # Design tokens
│   ├── ds/            # Componentes + Composables
│   └── preset-vite/   # Config Vite
├── apps/
│   ├── playground/    # Demo app
│   └── docs/          # Storybook
└── scripts/           # Scripts utilitários
```

## 🧪 Testes e Qualidade

- **Vitest** para testes unitários
- **Cobertura de código** com thresholds configuráveis (70%/90%)
- **Visual Tests** com Chromatic
- **Test Runner** do Storybook
- **Acessibilidade** validada com @storybook/addon-a11y
- **Interações** testadas com @storybook/addon-interactions

## 📝 Licença

MIT

---

## 📌 Notas Importantes

- **Versionamento**: Este projeto segue [Semantic Versioning](https://semver.org/lang/pt-BR/) e usa [Conventional Commits](https://www.conventionalcommits.org/). Consulte o [Guia de Versionamento](./VERSIONAMENTO.md) para mais detalhes.
- **Changelog**: Todas as mudanças são documentadas no [CHANGELOG.md](./CHANGELOG.md).
- **Contribuindo**: Sempre crie branches a partir de `develop` e use Merge Requests no GitLab.
