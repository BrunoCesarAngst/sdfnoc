# Análise Profunda: Fluxo de Tokens no Design System

## Problema Identificado

O fluxo correto deveria ser:

```
Tokens Primitivos → Tokens Semânticos → Recipes Globais → Recipes Específicos → Composables → Componentes
```

**MAS** o que está acontecendo atualmente:

```
Tokens Primitivos → [Classes Tailwind diretas] → Recipes Globais → Recipes Específicos → Composables → Componentes
                                    ↑
                          (Pulando Tokens Semânticos!)
```

## Evidências do Problema

### 1. Tokens Semânticos de Componentes Existem mas Não São Usados

**Arquivo:** `packages/tokens/src/component-tokens.css`

```css
:root {
  --button-primary-bg: var(--color-primary-600);
  --button-primary-bg-hover: var(--color-primary-700);
  --button-primary-text: var(--color-gray-50);
  --button-primary-focus-ring: var(--color-primary-300);
  /* ... mais tokens ... */
}
```

### 2. Recipes Estão Usando Classes Tailwind Hardcoded

**Arquivo:** `packages/ds/src/recipes/shared/variants.ts`

```typescript
export function semanticVariantSolid(variant: SemanticVariant, includeDark = true): string[] {
  const variants: Record<SemanticVariant, string[]> = {
    primary: ["bg-primary-600", "text-white", ...], // ❌ Usa primitivo diretamente
    success: ["bg-success-600", "text-white", ...],   // ❌ Usa primitivo diretamente
    // ...
  };
}
```

**Problema:** `bg-primary-600` vem diretamente de `tailwind-theme.css` que mapeia para `--color-primary-600` (primitivo), ignorando `--button-primary-bg` (token semântico).

### 3. Recipes Específicos Também Ignoram Tokens Semânticos

**Arquivo:** `packages/ds/src/recipes/button.ts`

```typescript
primary: [
  ...surfaceSolid("primary", true, true), // ❌ Usa bg-primary-600 ao invés de --button-primary-bg
  "shadow-md", // ✅ Comentário diz "usa --button-primary-shadow" mas usa classe hardcoded
],
```

## Impacto do Problema

1. **Quebra do Fluxo de Dados:** Tokens semânticos de componentes são ignorados
2. **Perda de Flexibilidade:** Não é possível mudar tokens de componentes sem alterar código
3. **Inconsistência:** Comentários dizem "usa --button-primary-bg" mas código usa `bg-primary-600`
4. **Manutenibilidade:** Mudar um token semântico não atualiza automaticamente os componentes

## Solução Proposta

### Opção 1: Classes Tailwind Customizadas com CSS Custom Properties

Criar classes utilitárias que mapeiam para tokens semânticos:

```css
/* Em tailwind-theme.css ou arquivo de utilitários */
@theme {
  /* Mapear tokens semânticos de componentes para classes Tailwind */
  --color-button-primary-bg: var(--button-primary-bg);
  --color-button-primary-text: var(--button-primary-text);
  /* ... */
}
```

Então usar: `bg-button-primary-bg` ao invés de `bg-primary-600`

### Opção 2: Usar CSS Custom Properties Diretamente

Criar classes utilitárias customizadas:

```css
.bg-button-primary {
  background-color: var(--button-primary-bg);
}
```

### Opção 3: Bridge Layer nos Recipes Globais

Criar uma camada de bridge nos recipes globais que mapeia variantes semânticas para tokens de componentes:

```typescript
// shared/token-bridge.ts
export function getComponentToken(component: string, token: string): string {
  // Retorna classe que usa var(--component-token)
  return `[style--${token}:var(--${component}-${token})]`;
}
```

## Recomendação

**Opção 1** é a mais alinhada com Tailwind v4 e permite:

- Manter sintaxe Tailwind familiar
- Usar tokens semânticos de componentes
- Suportar dark mode via data-theme
- Manter performance (build-time)

## Próximos Passos

1. ✅ Identificar todos os tokens semânticos de componentes
2. ✅ Criar mapeamento no tailwind-theme.css
3. ✅ Atualizar recipes globais para usar tokens semânticos
4. ✅ Atualizar recipes específicos para usar tokens semânticos
5. ✅ Validar que o fluxo está correto
6. ✅ Documentar o novo fluxo
