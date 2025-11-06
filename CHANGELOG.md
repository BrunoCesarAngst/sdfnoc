# Changelog

Todas as mudanças notáveis neste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/),
e este projeto adere ao [Semantic Versioning](https://semver.org/lang/pt-BR/).

## [Unreleased]

### Em Desenvolvimento

Mudanças que estão sendo desenvolvidas e serão incluídas na próxima release.

### Added

#### Infraestrutura

- Adiciona configuração completa do GitLab CI/CD (`.gitlab-ci.yml`)
- Adiciona documentação detalhada de configuração do GitLab (`CONFIGURACAO_GITLAB.md`)
- Pipeline automatizado com stages: Validate, Lint, Test, Build e Deploy
- Jobs de validação: `guard:cycles` (detecção de ciclos de dependências), `guard:tokens` (prevenção de uso de classes blue-\* proibidas), `guard:preset-tones` (validação de tons do preset)
- Jobs de lint: `lint:format` (validação Prettier), `lint:eslint` (validação ESLint)
- Jobs de teste: `test:unit` (testes unitários com cobertura), `test:snapshot` (testes de snapshot)
- Job de build: `build:packages` (build de todos os pacotes versionáveis)
- Job de deploy: `publish:npm` (publicação no NPM, manual, apenas em tags)
- Adiciona script `scripts/validate-preset-tones.cjs` para validação de tons do preset
- Adiciona `.gitattributes` para normalização de line endings

---

## [0.2.0] - 2025-11-05

### Changed

- Refatora geração de safelist do Tailwind para TypeScript (safelist.ts)
- Melhora script `generate-tailwind-safelist.js` com melhor validação e tratamento de erros
- Simplifica configurações Tailwind removendo código duplicado

### Added

- Adiciona `CHANGELOG.md` para documentação de mudanças
- Adiciona `VERSIONAMENTO.md` com guia completo de versionamento
- Adiciona `*.backup` ao `.gitignore` para arquivos temporários
- Adiciona export de safelist TypeScript no pacote `@torq/ds`

### Updated

- Atualiza documentação (README.md, DESENVOLVIMENTO.md, ESTRUTURA_PROJETO.md)
- Melhora estrutura de documentação do projeto

---

## [0.1.0] - 2025-11-05

### 🎉 Lançamento Inicial

Primeira versão do Torq Design System, um design system completo e moderno construído com Vue 3, Tailwind CSS v4, TypeScript e acessibilidade WCAG AA.

### Added - @torq/tokens

- Design tokens completos com suporte a tema claro e escuro
- Tokens primitivos (cores, espaçamentos, tipografia)
- Tokens semânticos baseados em design system
- Preset do Tailwind CSS para integração fácil
- Build automatizado de tokens CSS

### Added - @torq/ds

#### Componentes (24 componentes)

- **TorqBtn** - Botão com 7 variantes (primary, secondary, tertiary, danger, success, warning, info) e estados
- **TorqInput** - Campo de entrada de texto básico
- **TorqTextField** - Campo de texto avançado com validação e mensagens de erro
- **TorqComboField** - Campo combinado (input + select)
- **TorqDateField** - Campo de data com máscara e validação
- **TorqMoneyField** - Campo monetário com formatação automática
- **TorqCheckbox** - Caixa de seleção acessível
- **TorqSwitch** - Interruptor toggle
- **TorqSlider** - Controle deslizante para valores numéricos
- **TorqAlert** - Alertas e notificações com variantes
- **TorqCard** - Cartões e containers flexíveis
- **TorqAvatar** - Avatar de usuário com fallback
- **TorqIcon** - Sistema de ícones integrado
- **TorqHeader** - Cabeçalho da aplicação
- **TorqSection** - Seções de conteúdo estruturadas
- **TorqDialog** - Diálogos modais acessíveis
- **TorqDataTable** - Tabelas de dados com ordenação e filtros
- **TorqTreeView** / **TorqTreeNode** - Visualização em árvore navegável
- **TorqBreadcrumb** - Navegação breadcrumb
- **TorqChip** - Tags e chips removíveis
- **TorqContextMenu** - Menu de contexto acessível
- **TorqTabs** - Abas de navegação
- **TorqToolbar** - Barra de ferramentas com busca e ações
- **TorqDivider** - Divisor visual

#### Composables (21 composables)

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
- `useTorqVirtualScroll` - Scroll virtualizado para listas grandes
- `useTorqBreadcrumb` - Lógica de breadcrumb
- `useTorqContextMenu` - Lógica de menu de contexto
- `useTorqFieldPermissions` - Permissões de campos
- `useTorqTabs` - Lógica de abas
- `useTorqToolbar` - Lógica de toolbar (com `useTorqToolbarSearch` e `useTorqToolbarActions`)

#### Funcionalidades

- **Internacionalização (i18n)** - Suporte a múltiplos idiomas (pt-BR, en-US)
- **Icon Registry** - Sistema de registro de ícones integrado
- **Dark Mode** - Suporte completo a tema escuro/claro
- **Acessibilidade WCAG AA** - Todos os componentes seguem padrões de acessibilidade
- **TypeScript** - Tipagem completa com strict mode
- **Build otimizado** - ES modules + UMD para diferentes ambientes

### Added - @torq/preset-vite

- Preset do Vite para integração rápida com Tailwind CSS v4
- Configuração TypeScript otimizada
- Build de tipos TypeScript (.d.ts)

### Added - Ferramentas de Desenvolvimento

- **Storybook 8.6** - Documentação interativa com addons:
  - Acessibilidade (a11y)
  - Interações
  - Coverage de testes
- **Vitest** - Framework de testes unitários
- **Chromatic** - Testes visuais automatizados
- **Test Runner** do Storybook
- **Docker** - Ambiente de desenvolvimento consistente
- **Scripts automatizados** para build e desenvolvimento
- **Safelist Tailwind** - Geração automática de safelist

### Added - Qualidade de Código

- **ESLint** - Linting de código
- **Prettier** - Formatação automática
- **Commitlint** - Validação de commits seguindo Conventional Commits
- **Husky** - Git hooks para validação automática
- **Lint-staged** - Linting apenas de arquivos modificados

### Added - Documentação

- README completo com instruções de uso
- Guia de desenvolvimento detalhado
- Estrutura do projeto documentada
- Guia de versionamento
- Stories no Storybook para todos os componentes

### Added - Infraestrutura

- Monorepo com pnpm workspaces
- Hot reload automático (Vite)
- Scripts cross-platform (Windows, Linux, Mac)
- Docker Compose para ambiente de desenvolvimento
- Build otimizado para produção

---

## Como Usar Este Changelog

### Para Desenvolvedores

Ao fazer uma mudança no projeto:

1. **Adicione a mudança na seção `[Unreleased]`** antes de fazer commit
2. **Use os tipos corretos**:
   - `Added` - Para novas funcionalidades
   - `Changed` - Para mudanças em funcionalidades existentes
   - `Deprecated` - Para funcionalidades que serão removidas
   - `Removed` - Para funcionalidades removidas
   - `Fixed` - Para correções de bugs
   - `Security` - Para vulnerabilidades corrigidas

3. **Ao fazer release**, mova as mudanças de `[Unreleased]` para uma nova seção com a versão

### Exemplo de Entrada

```markdown
## [Unreleased]

### Added

- Nova funcionalidade X no componente TorqBtn

### Fixed

- Corrige cor do botão no modo escuro
```

### Formato de Versão

As versões seguem o padrão:

- `[MAIOR.MENOR.PATCH]` - Data no formato YYYY-MM-DD
- Exemplo: `[0.2.0] - 2025-11-15`

### Links de Referência

Para mais detalhes sobre versionamento, consulte:

- [VERSIONAMENTO.md](./VERSIONAMENTO.md) - Guia completo de versionamento
- [Semantic Versioning](https://semver.org/lang/pt-BR/)
- [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/)

---

**Nota**: Este changelog foi criado em 2025-11-05. Todas as mudanças futuras devem ser documentadas aqui seguindo o padrão estabelecido.
