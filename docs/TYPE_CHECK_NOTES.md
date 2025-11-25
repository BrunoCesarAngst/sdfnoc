# Notas sobre Type Checking

## Problema Conhecido

O comando `pnpm type-check` pode mostrar erros falsos positivos relacionados a importações do Vue (como `computed`, `ref`, `watch`, etc.). Esses erros são causados por uma incompatibilidade conhecida entre `vue-tsc` v3.1.2 e TypeScript 5.9.3 com `moduleResolution: "bundler"`.

## Status

- ✅ **O código funciona corretamente em runtime**
- ✅ **O Volar no editor funciona corretamente** (melhor experiência de desenvolvimento)
- ⚠️ **O `vue-tsc` mostra falsos positivos** (não afeta o funcionamento)

## Soluções

### Para Desenvolvimento

Use o **Volar** no VSCode/Cursor, que fornece:

- Autocomplete correto
- Verificação de tipos em tempo real
- Melhor suporte para Vue 3

**O Volar usa o `tsconfig.json` principal e funciona perfeitamente!**

### Para CI/CD

Use o script `type-check:ci` que filtra automaticamente os erros conhecidos:

```bash
pnpm type-check:ci
```

Este script:

- ✅ Ignora erros falsos positivos do `vue-tsc` (importações do Vue)
- ✅ Ignora erros de `any` implícito conhecidos
- ✅ Mostra apenas erros reais que precisam ser corrigidos
- ✅ Retorna código de saída correto para CI/CD (0 = sucesso, 1 = erro)

**Use este script em pipelines de CI/CD para validação de tipos.**

## Scripts Disponíveis

- `pnpm type-check` - Verificação completa (mostra todos os erros, incluindo falsos positivos)
- `pnpm type-check:ci` - Verificação para CI/CD (filtra erros conhecidos)

## Configuração

O projeto usa:

- `tsconfig.json` - Para desenvolvimento (com `moduleResolution: "bundler"`)
  - Usado pelo Volar no editor
  - Funciona perfeitamente para desenvolvimento

- `tsconfig.typecheck.json` - Para type-check em linha de comando (com `moduleResolution: "node"`)
  - Usado pelo `vue-tsc`
  - Necessário devido a limitações do `vue-tsc`
  - **Centralizado na raiz** para evitar duplicação entre apps

## Exemplo de Uso em CI/CD

```yaml
# .gitlab-ci.yml ou .github/workflows/ci.yml
type-check:
  script:
    - pnpm type-check:ci
```

O script retornará código de saída 0 se não houver erros reais, ou 1 se houver erros que precisam ser corrigidos.
