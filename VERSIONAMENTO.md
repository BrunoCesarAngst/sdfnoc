# 🏷️ Guia de Versionamento - Torq Design System

## 📋 Índice

1. [Conceito de Versionamento](#conceito-de-versionamento)
2. [Estrutura do Projeto](#estrutura-do-projeto)
3. [Padrão de Versionamento](#padrão-de-versionamento)
4. [Fluxo de Trabalho com GitLab](#fluxo-de-trabalho-com-gitlab)
5. [Processo Passo a Passo](#processo-passo-a-passo)
6. [Configuração Inicial](#configuração-inicial)
7. [Exemplos Práticos](#exemplos-práticos)
8. [Boas Práticas](#boas-práticas)

---

## 🎓 Conceito de Versionamento

### O que é Versionamento?

**Versionamento** é como você marca diferentes "momentos" do seu projeto. É como ter um diário onde cada versão registra o que foi feito.

Imagine que você está escrevendo um livro:

- **Versão 1.0.0** seria o livro completo e publicado
- **Versão 1.1.0** seria uma nova edição com alguns capítulos adicionados
- **Versão 2.0.0** seria uma reescrita completa do livro

No caso de software, as versões seguem o padrão **Semantic Versioning (SemVer)** que usa três números separados por pontos: `MAIOR.MENOR.PATCH`

### Por que Versionar?

1. **Rastreabilidade**: Você sabe exatamente qual versão está sendo usada
2. **Histórico**: Você pode voltar para versões anteriores se algo der errado
3. **Comunicação**: Facilita dizer "use a versão 1.2.3" ao invés de "use o código de ontem"
4. **Integração**: Outros projetos podem usar versões específicas do seu design system

### Como Funciona o SemVer?

```
MAIOR.MENOR.PATCH
  ↑     ↑     ↑
  │     │     └─ Correções de bugs (1.0.0 → 1.0.1)
  │     └─────── Novas funcionalidades (1.0.0 → 1.1.0)
  └───────────── Mudanças que quebram compatibilidade (1.0.0 → 2.0.0)
```

**Exemplos:**

- **0.1.0 → 0.1.1**: Corrigiu um bug no componente TorqBtn
- **0.1.1 → 0.2.0**: Adicionou um novo componente TorqCard
- **0.2.0 → 1.0.0**: Mudou a API de um componente de forma que código antigo não funciona mais

---

## 🏗️ Estrutura do Projeto

Este é um **monorepo**, ou seja, um único repositório Git que contém múltiplos pacotes:

```
torqvueapp/
├── packages/
│   ├── tokens/          # Versão: 0.1.0
│   ├── ds/              # Versão: 0.1.0
│   └── preset-vite/     # Versão: 0.1.0
└── apps/
    ├── docs/            # Não versiona (aplicação interna)
    └── playground/      # Não versiona (aplicação interna)
```

### Pacotes que DEVEM ser Versionados

1. **@torq/tokens** - Design tokens (cores, espaçamentos, tipografia)
2. **@torq/ds** - Componentes Vue reutilizáveis
3. **@torq/preset-vite** - Configuração Vite + Tailwind

### Aplicações que NÃO são Versionadas

- **@torq/docs** - Storybook (documentação interna)
- **@torq/playground** - Aplicação de demonstração

---

## 📐 Padrão de Versionamento

### Semantic Versioning (SemVer)

Usamos o padrão **SemVer** que segue a regra: `MAIOR.MENOR.PATCH`

### Regras de Incremento

#### 1. PATCH (0.1.0 → 0.1.1)

**Quando usar**: Correções de bugs que não quebram nada

**Exemplos:**

- Corrigir bug visual em um componente
- Corrigir erro de TypeScript
- Corrigir problema de acessibilidade
- Atualizar documentação
- Melhorar performance sem mudar API

**Commits que indicam PATCH:**

```
fix(btn): corrige cor do botão no modo escuro
fix(input): corrige validação de email
fix(dialog): corrige fechamento com ESC
```

#### 2. MINOR (0.1.0 → 0.2.0)

**Quando usar**: Adicionar novas funcionalidades que não quebram código existente

**Exemplos:**

- Adicionar novo componente
- Adicionar nova prop opcional em componente existente
- Adicionar novo composable
- Adicionar nova variante de componente
- Adicionar suporte a novo idioma

**Commits que indicam MINOR:**

```
feat(card): adiciona componente TorqCard
feat(btn): adiciona variante 'ghost'
feat(i18n): adiciona suporte a es-ES
feat(tokens): adiciona novas cores do tema
```

#### 3. MAJOR (0.1.0 → 1.0.0)

**Quando usar**: Mudanças que quebram compatibilidade com versões anteriores

**Exemplos:**

- Remover componente ou funcionalidade
- Mudar nome de prop obrigatória
- Mudar comportamento padrão de componente
- Mudar estrutura de API
- Remover suporte a versão antiga do Vue

**Commits que indicam MAJOR:**

```
feat(btn)!: remove prop 'size' em favor de 'variant'
feat(breaking): remove componente TorqOldComponent
feat(input)!: muda comportamento de validação
```

**Nota**: O `!` após `feat` indica breaking change no Conventional Commits.

### Versão Atual do Projeto

Todos os pacotes estão na versão **0.1.0**, o que significa:

- **0**: Estamos em fase de desenvolvimento inicial
- **1**: Primeira versão funcional
- **0**: Sem patches ainda

---

## 🔄 Fluxo de Trabalho com GitLab

### Branches Principais

```
main (produção)
  ↑
  └── develop (desenvolvimento)
        ↑
        └── feature/nome-da-feature (trabalho individual)
```

### Estrutura de Branches

1. **main**: Branch principal, sempre estável e pronta para produção
2. **develop**: Branch de desenvolvimento onde integramos features
3. **feature/\***: Branches para novas funcionalidades
4. **fix/\***: Branches para correções de bugs
5. **release/\***: Branches para preparar releases (opcional)

### Merge Requests (MR)

No GitLab, você **nunca** faz commit diretamente na `main`. O fluxo é:

1. Criar uma branch a partir de `develop`
2. Trabalhar na branch
3. Criar Merge Request (MR) no GitLab
4. Revisão de código
5. Merge para `develop`
6. Após testes, merge de `develop` para `main`

---

## 📝 Processo Passo a Passo

### Cenário 1: Correção de Bug (PATCH)

**Situação**: Você encontrou um bug no componente TorqBtn

#### Passo 1: Criar Branch

```bash
# Garantir que está atualizado
git checkout develop
git pull origin develop

# Criar branch para o fix
git checkout -b fix/btn-cor-escuro
```

#### Passo 2: Trabalhar no Bug

```bash
# Fazer suas alterações nos arquivos
# Exemplo: packages/ds/src/components/TorqBtn.vue
```

#### Passo 3: Commit com Conventional Commits

```bash
# Adicionar arquivos alterados
git add packages/ds/src/components/TorqBtn.vue

# Commit seguindo padrão Conventional Commits
git commit -m "fix(btn): corrige cor do botão no modo escuro"
```

**Formato do commit:**

```
tipo(escopo): descrição

tipo: fix, feat, docs, style, refactor, test, chore
escopo: nome do componente/pacote (opcional)
descrição: o que foi feito
```

#### Passo 4: Push e Criar MR

```bash
# Enviar branch para o GitLab
git push origin fix/btn-cor-escuro
```

No GitLab:

1. Ir em **Merge Requests** → **New Merge Request**
2. Selecionar `fix/btn-cor-escuro` → `develop`
3. Preencher título: `fix(btn): corrige cor do botão no modo escuro`
4. Adicionar descrição explicando o bug e a solução
5. Marcar reviewers
6. Criar MR

#### Passo 5: Após Aprovação e Merge

Após o MR ser aprovado e mergeado em `develop`:

1. **Atualizar versões** (quando for fazer release):

   ```bash
   # Atualizar versão do pacote afetado
   # Exemplo: packages/ds/package.json
   # Mudar "version": "0.1.0" para "version": "0.1.1"
   ```

2. **Fazer merge para main** (quando estiver pronto para release):

   ```bash
   git checkout main
   git pull origin main
   git merge develop
   git push origin main
   ```

3. **Criar tag de versão**:
   ```bash
   git tag v0.1.1
   git push origin v0.1.1
   ```

---

### Cenário 2: Nova Funcionalidade (MINOR)

**Situação**: Você quer adicionar um novo componente TorqCard

#### Passo 1: Criar Branch

```bash
git checkout develop
git pull origin develop
git checkout -b feat/card-component
```

#### Passo 2: Desenvolver Funcionalidade

```bash
# Criar componente
# packages/ds/src/components/TorqCard.vue

# Criar composable (se necessário)
# packages/ds/src/composables/useTorqCard.ts

# Exportar em index.ts
# packages/ds/src/index.ts

# Gerar safelist
pnpm safelist

# Buildar
pnpm build:ds
```

#### Passo 3: Commits

```bash
git add packages/ds/src/components/TorqCard.vue
git commit -m "feat(card): adiciona componente TorqCard"

git add packages/ds/src/composables/useTorqCard.ts
git commit -m "feat(card): adiciona composable useTorqCard"

git add packages/ds/src/index.ts
git commit -m "feat(card): exporta TorqCard no index"
```

#### Passo 4: Push e Criar MR

```bash
git push origin feat/card-component
```

No GitLab, criar MR para `develop` com descrição completa da nova funcionalidade.

#### Passo 5: Após Merge

Quando for fazer release, atualizar versão:

- `0.1.0` → `0.2.0` (MINOR increment)

---

### Cenário 3: Mudança que Quebra Compatibilidade (MAJOR)

**Situação**: Você precisa remover uma prop antiga do TorqBtn

#### Passo 1: Criar Branch

```bash
git checkout develop
git pull origin develop
git checkout -b feat/btn-remove-prop-size
```

#### Passo 2: Fazer Mudanças

```bash
# Remover prop 'size' e atualizar código
# packages/ds/src/components/TorqBtn.vue
```

#### Passo 3: Commit com Breaking Change

```bash
git add packages/ds/src/components/TorqBtn.vue
git commit -m "feat(btn)!: remove prop 'size' em favor de 'variant'"
```

**Nota**: O `!` indica breaking change.

#### Passo 4: Push e Criar MR

```bash
git push origin feat/btn-remove-prop-size
```

No GitLab, criar MR com **aviso claro** sobre breaking change na descrição.

#### Passo 5: Após Merge

Quando for fazer release, atualizar versão:

- `0.2.0` → `1.0.0` (MAJOR increment)

---

## ⚙️ Configuração Inicial

### 1. Configurar Conventional Commits

O projeto já está configurado com `commitlint`. Certifique-se de que está funcionando:

```bash
# Testar commitlint
echo "fix(btn): teste" | npx commitlint
```

Se der erro, instalar dependências:

```bash
pnpm install
```

### 2. Verificar Hooks do Git (Husky)

O projeto usa Husky para validar commits automaticamente:

```bash
# Verificar se hooks estão instalados
ls -la .husky/
```

Se não estiver, executar:

```bash
pnpm prepare
```

### 3. Script de Versionamento (Opcional)

Você pode criar um script para atualizar versões automaticamente. Adicionar ao `package.json`:

```json
{
  "scripts": {
    "version:patch": "node scripts/version.js patch",
    "version:minor": "node scripts/version.js minor",
    "version:major": "node scripts/version.js major"
  }
}
```

---

## 📚 Exemplos Práticos

### Exemplo 1: Bug Fix Simples

**Problema**: Botão não mostra correta no dark mode

1. **Branch**: `fix/btn-dark-mode`
2. **Commit**: `fix(btn): corrige cor do botão no modo escuro`
3. **MR para**: `develop`
4. **Versão**: `0.1.0 → 0.1.1` (PATCH)

### Exemplo 2: Nova Feature

**Problema**: Precisamos de um componente de Card

1. **Branch**: `feat/card-component`
2. **Commits**:
   - `feat(card): adiciona componente TorqCard`
   - `feat(card): adiciona variantes do card`
   - `docs(card): adiciona stories no Storybook`
3. **MR para**: `develop`
4. **Versão**: `0.1.0 → 0.2.0` (MINOR)

### Exemplo 3: Breaking Change

**Problema**: Precisamos remover suporte a Vue 2

1. **Branch**: `feat/remove-vue2-support`
2. **Commit**: `feat(ds)!: remove suporte a Vue 2`
3. **MR para**: `develop` (com aviso claro)
4. **Versão**: `0.5.0 → 1.0.0` (MAJOR)

### Exemplo 4: Múltiplos Pacotes Afetados

**Problema**: Atualizar tokens e componentes

1. **Branch**: `feat/update-color-tokens`
2. **Commits**:
   - `feat(tokens): adiciona novas cores primárias`
   - `feat(btn): atualiza cores do botão para novos tokens`
   - `feat(card): atualiza cores do card para novos tokens`
3. **MR para**: `develop`
4. **Versões**:
   - `@torq/tokens`: `0.1.0 → 0.2.0` (MINOR)
   - `@torq/ds`: `0.1.0 → 0.2.0` (MINOR)

---

## ✅ Boas Práticas

### 1. Commits Semânticos

✅ **BOM**:

```
fix(btn): corrige alinhamento do texto
feat(card): adiciona componente TorqCard
docs(readme): atualiza instruções de instalação
```

❌ **RUIM**:

```
fix bug
adiciona card
atualiza readme
```

### 2. Um Commit por Mudança Lógica

✅ **BOM**: Commits pequenos e focados

```
feat(card): adiciona componente base
feat(card): adiciona variantes
feat(card): adiciona stories
```

❌ **RUIM**: Um commit gigante com tudo

```
feat(card): adiciona componente completo
```

### 3. Sempre Atualizar Versão no Merge para Main

Quando você faz merge de `develop` para `main`, **sempre** atualize as versões dos pacotes afetados.

### 4. Tags Sempre na Main

As tags de versão (ex: `v0.1.1`) devem ser criadas **apenas** na branch `main`, nunca em `develop`.

### 5. Changelog

O projeto já possui um arquivo `CHANGELOG.md` na raiz documentando todas as mudanças.

**Como usar:**

1. **Antes de fazer commit**, adicione suas mudanças na seção `[Unreleased]`:

   ```markdown
   ## [Unreleased]

   ### Added

   - Componente TorqCard
   - Variantes do card (outlined, filled)

   ### Fixed

   - Cor do botão no modo escuro
   ```

2. **Ao fazer release**, mova as mudanças de `[Unreleased]` para uma nova seção com a versão:

   ```markdown
   ## [0.2.0] - 2025-11-15

   ### Added

   - Componente TorqCard
   - Variantes do card (outlined, filled)

   ### Fixed

   - Cor do botão no modo escuro
   ```

3. **Tipos de mudança**:
   - `Added` - Novas funcionalidades
   - `Changed` - Mudanças em funcionalidades existentes
   - `Deprecated` - Funcionalidades que serão removidas
   - `Removed` - Funcionalidades removidas
   - `Fixed` - Correções de bugs
   - `Security` - Vulnerabilidades corrigidas

Consulte o arquivo `CHANGELOG.md` para ver o formato completo e exemplos.

### 6. Release Notes no GitLab

Ao criar tag no GitLab, use as **Release Notes** para documentar:

- O que foi adicionado
- O que foi corrigido
- O que foi removido (breaking changes)

---

## 🔧 Processo de Release

### Quando Fazer Release?

Faça releases quando:

- Há mudanças significativas acumuladas em `develop`
- É necessário publicar uma versão estável
- Há demanda de outras equipes para uma versão específica

### Passo a Passo de Release

#### 1. Preparar Release

```bash
# Garantir que develop está atualizada
git checkout develop
git pull origin develop

# Verificar status
git status
```

#### 2. Atualizar Versões

Editar manualmente os `package.json` dos pacotes afetados:

```json
// packages/ds/package.json
{
  "version": "0.2.0" // era 0.1.0
}
```

#### 3. Atualizar Changelog

**IMPORTANTE**: Sempre atualize o CHANGELOG.md antes de fazer release.

1. **Abrir** `CHANGELOG.md`
2. **Mover** todas as mudanças da seção `[Unreleased]` para uma nova seção com a versão:

   ```markdown
   ## [0.2.0] - 2025-11-15

   ### Added

   - Componente TorqCard
   - Variantes do card (outlined, filled)

   ### Fixed

   - Cor do botão no modo escuro
   ```

3. **Manter** a seção `[Unreleased]` vazia (ou com novas mudanças que ainda não foram lançadas)
4. **Commitar** a atualização junto com as mudanças de versão:
   ```bash
   git add CHANGELOG.md packages/*/package.json
   git commit -m "chore: atualiza versões para 0.2.0 e atualiza CHANGELOG"
   ```

#### 4. Merge para Main

```bash
# Fazer merge de develop para main
git checkout main
git pull origin main
git merge develop
git push origin main
```

#### 5. Criar Tag

```bash
# Criar tag de versão
git tag v0.2.0
git push origin v0.2.0
```

#### 6. Criar Release no GitLab

1. Ir em **Repository** → **Tags**
2. Clicar nos três pontos ao lado da tag `v0.2.0`
3. Selecionar **Create release**
4. Preencher:
   - **Release title**: `v0.2.0`
   - **Release notes**: Descrição das mudanças
5. Criar release

---

## 📊 Resumo Rápido

### Tipos de Mudança → Incremento de Versão

| Tipo de Mudança | Exemplo               | Incremento | Versão        |
| --------------- | --------------------- | ---------- | ------------- |
| Bug fix         | Corrigir cor do botão | PATCH      | 0.1.0 → 0.1.1 |
| Nova feature    | Adicionar componente  | MINOR      | 0.1.0 → 0.2.0 |
| Breaking change | Remover prop          | MAJOR      | 0.1.0 → 1.0.0 |

### Fluxo GitLab

```
1. Criar branch (feature/fix/feat)
2. Trabalhar e commitar
3. Push para GitLab
4. Criar MR para develop
5. Revisão e merge
6. Testar em develop
7. Merge develop → main
8. Atualizar versões
9. Criar tag
10. Criar release no GitLab
```

### Commits Semânticos

```
tipo(escopo): descrição

Tipos:
- fix: correção de bug
- feat: nova funcionalidade
- docs: documentação
- style: formatação
- refactor: refatoração
- test: testes
- chore: tarefas de manutenção
```

---

## 🆘 Dúvidas Frequentes

### P: Quando usar 0.1.0 vs 1.0.0?

**R**:

- **0.x.x**: Projeto em desenvolvimento inicial, pode ter breaking changes
- **1.0.0**: Primeira versão estável, breaking changes requerem incremento MAJOR

### P: Posso fazer commit direto na main?

**R**: **NÃO**. Sempre use merge requests através de branches.

### P: Como saber qual versão incrementar?

**R**:

- Se corrigiu bug → PATCH
- Se adicionou funcionalidade → MINOR
- Se quebrou compatibilidade → MAJOR

### P: Preciso atualizar todos os pacotes sempre?

**R**: **Não**. Apenas os pacotes que foram modificados. Se você só mexeu no `@torq/ds`, atualize apenas ele.

### P: E se mudar tokens e componentes juntos?

**R**: Atualize ambos os pacotes. Geralmente:

- `@torq/tokens`: MINOR (novos tokens)
- `@torq/ds`: MINOR (usa novos tokens)

---

## 📞 Contato e Suporte

Para dúvidas sobre versionamento, consulte:

- Este documento
- [Conventional Commits](https://www.conventionalcommits.org/)
- [Semantic Versioning](https://semver.org/)

---

**Última atualização**: 2025-11-05
