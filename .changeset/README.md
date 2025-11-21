# Changesets

Este projeto usa [Changesets](https://github.com/changesets/changesets) para gerenciar versionamento e changelog de forma automática.

## 📋 O que é Changesets?

Changesets é uma ferramenta que ajuda a gerenciar versões de pacotes em monorepos de forma automática. Ele permite que você descreva as mudanças que fez e automaticamente:

1. **Atualiza as versões** dos pacotes afetados
2. **Gera o changelog** com as mudanças descritas
3. **Mantém o histórico** de todas as mudanças

## 🚀 Como Usar

### 1. Criar um Changeset

Quando você fizer mudanças que precisam ser versionadas, execute:

```bash
pnpm changeset
```

Isso vai:

- Mostrar os pacotes que foram modificados
- Perguntar quais pacotes devem ser versionados
- Perguntar o tipo de mudança (major, minor, patch)
- Pedir uma descrição das mudanças

### 2. Tipos de Mudanças

- **patch** (0.1.0 → 0.1.1): Correções de bugs
- **minor** (0.1.0 → 0.2.0): Novas funcionalidades que não quebram compatibilidade
- **major** (0.1.0 → 1.0.0): Mudanças que quebram compatibilidade

### 3. Versionar e Gerar Changelog

Quando estiver pronto para fazer release:

```bash
pnpm changeset:version
```

Isso vai:

- Atualizar as versões nos `package.json`
- Gerar/atualizar o `CHANGELOG.md`
- Remover os changesets processados

### 4. Publicar (se aplicável)

```bash
pnpm release
```

## 📦 Pacotes Versionados

Os seguintes pacotes são versionados automaticamente:

- `@torq/tokens` - Design tokens
- `@torq/ds` - Componentes Vue
- `@torq/preset-vite` - Preset Vite + Tailwind

Os seguintes pacotes são **ignorados** (não versionados):

- `@torq/docs` - Aplicação de documentação
- `@torq/playground` - Aplicação de demonstração

## 🔄 Fluxo de Trabalho

1. Fazer mudanças no código
2. Executar `pnpm changeset` para documentar as mudanças
3. Commitar o changeset junto com as mudanças
4. Quando pronto para release, executar `pnpm changeset:version`
5. Commitar as mudanças de versão e changelog
6. Criar tag e release no GitLab

## 📚 Documentação

Para mais informações, consulte:

- [Documentação oficial do Changesets](https://github.com/changesets/changesets)
- [VERSIONAMENTO.md](../VERSIONAMENTO.md) - Guia de versionamento do projeto
