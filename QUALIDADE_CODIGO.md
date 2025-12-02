# 📐 Guia de Qualidade de Código

Este documento explica o sistema de verificação de qualidade de código do projeto e como evitar falhas no CI/CD.

## 🛡️ Camadas de Proteção

O projeto possui **3 camadas de proteção** para garantir a qualidade do código:

### 1️⃣ **Pre-commit** (Antes de cada commit)

- ✅ Formata arquivos automaticamente com Prettier
- ✅ Corrige problemas de ESLint quando possível
- ✅ Atualiza safelist do Tailwind quando necessário
- 🎯 **Objetivo:** Garantir que código mal formatado não entre no histórico

### 2️⃣ **Pre-push** (Antes de enviar ao GitLab)

- ✅ Verifica formatação completa
- ✅ Verifica tipos TypeScript
- ✅ Faz build dos pacotes principais
- 🎯 **Objetivo:** Prevenir que código com problemas seja enviado ao servidor

### 3️⃣ **GitLab CI** (No servidor)

- ✅ Verifica formatação
- ✅ Verifica tipos TypeScript
- ✅ Executa testes
- ✅ Gera documentação
- 🎯 **Objetivo:** Validação final antes do merge

## 🚨 Problemas Comuns e Soluções

### ❌ "Code style issues found in X files"

**Causa:** Arquivos não estão formatados com Prettier

**Solução:**

```bash
pnpm format
git add .
git commit -m "style: formatar código"
```

### ❌ "Type check failed"

**Causa:** Erros de TypeScript no código

**Solução:**

```bash
pnpm type-check:ci  # Ver os erros
# Corrija os erros mostrados
git add .
git commit -m "fix: corrigir erros de tipo"
```

### ❌ "ESLint errors found"

**Causa:** Problemas de qualidade de código

**Solução:**

```bash
pnpm check:fix  # Tenta corrigir automaticamente
# Se ainda houver erros, corrija manualmente
git add .
git commit -m "fix: corrigir erros de lint"
```

## 🎯 Comandos Úteis

### Antes de Commitar

```bash
# Verificar tudo localmente (recomendado!)
pnpm pre-ci

# Ou verificações individuais:
pnpm format:check    # Verificar formatação
pnpm type-check:ci   # Verificar tipos
pnpm lint            # Verificar lint
```

### Corrigir Problemas

```bash
# Corrigir tudo automaticamente
pnpm check:fix

# Ou correções individuais:
pnpm format                    # Formatar código
npx eslint . --fix             # Corrigir lint
```

### Verificação Completa (como no CI)

```bash
pnpm pre-ci
```

## 📋 Checklist Antes de Fazer Push

- [ ] `pnpm pre-ci` passou sem erros
- [ ] Todos os arquivos novos/modificados estão commitados
- [ ] Mensagem de commit segue o padrão conventional commits
- [ ] Não há arquivos grandes ou binários desnecessários

## 🔧 Configuração do Editor

### VS Code (Recomendado)

Adicione no `.vscode/settings.json`:

```json
{
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "prettier.enable": true,
  "[typescript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[vue]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[javascript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  }
}
```

### Extensões Necessárias

- Prettier - Code formatter
- ESLint
- Vue Language Features (Volar)

## 🚀 Fluxo de Trabalho Recomendado

1. **Fazer mudanças no código**
2. **Salvar arquivos** (formatação automática se configurado)
3. **Commitar** (pre-commit executa automaticamente)
4. **Antes de push, executar:**
   ```bash
   pnpm pre-ci
   ```
5. **Se tudo passar, fazer push:**
   ```bash
   git push
   ```

## 🆘 Emergência: CI Falhando

Se o CI falhar no GitLab, siga estes passos:

```bash
# 1. Atualizar branch
git pull origin develop

# 2. Formatar tudo
pnpm format

# 3. Verificar localmente
pnpm pre-ci

# 4. Commitar correções
git add .
git commit -m "fix: corrigir problemas de CI"

# 5. Fazer push
git push
```

## 📚 Regras de Mensagens de Commit

O projeto usa [Conventional Commits](https://www.conventionalcommits.org/):

### Formato

```
<tipo>: <descrição curta>

<descrição detalhada opcional>
```

### Tipos Permitidos

- `feat`: Nova funcionalidade
- `fix`: Correção de bug
- `docs`: Documentação
- `style`: Formatação (não muda lógica)
- `refactor`: Refatoração
- `test`: Testes
- `chore`: Tarefas de manutenção
- `perf`: Melhorias de performance
- `ci`: Mudanças no CI/CD

### Regras

- ✅ Linha do título: máximo 72 caracteres
- ✅ Linhas do corpo: máximo 100 caracteres
- ✅ Use imperativo: "adicionar" não "adicionado"
- ✅ Primeira letra minúscula após o tipo

### Exemplos Corretos

```bash
# Simples
git commit -m "feat: adicionar componente TorqButton"

# Com corpo (quebre linhas longas)
git commit -m "feat: adicionar componente TorqButton

- Implementado variantes primary, secondary e ghost
- Adicionado suporte para ícones e loading
- Criados testes unitários e stories do Storybook"
```

### Exemplos Incorretos

```bash
❌ git commit -m "Adicionado componente TorqButton com suporte para variantes primary, secondary e ghost, ícones personalizados e estado de loading"
# Muito longo (>72 caracteres)

❌ git commit -m "feat: Adicionar componente"
# Primeira letra maiúscula

❌ git commit -m "adicionei botão"
# Sem tipo, verbo no passado
```

## 🎓 Para Iniciantes

Se você é novo no projeto, siga estes passos:

1. **Configure seu editor** (VS Code recomendado)
2. **Instale as extensões** listadas acima
3. **Sempre execute `pnpm pre-ci`** antes de fazer push
4. **Leia as mensagens de erro** - elas explicam o que corrigir
5. **Peça ajuda** se não entender algum erro

## 📞 Suporte

- Dúvidas sobre configuração: veja `.vscode/settings.json`
- Problemas no CI: execute `pnpm pre-ci` localmente primeiro
- Erros de tipo: veja o arquivo indicado no erro
- Ajuda geral: pergunte no canal do time

---

**Lembre-se:** As verificações existem para ajudar, não atrapalhar!
Elas garantem que o código esteja sempre em alta qualidade. ✨
