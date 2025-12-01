# Análise Profunda: Fluxo de Tokens no Design System

## Fluxo Ideal vs Realidade

### Fluxo Ideal Documentado

```
Tokens Primitivos → Tokens Semânticos → Recipes Globais → Recipes Específicos → Composables → Componentes
```

### Realidade Atual

```
Tokens Primitivos
    ↓
Tokens Semânticos Genéricos (semantic-tokens.css)
    ↓
[Classes Tailwind: bg-primary-600, text-white, etc]
    ↓
Recipes Globais (shared/)
    ↓
Recipes Específicos
    ↓
Composables
    ↓
Componentes
```

**Problema Identificado:** Tokens Semânticos de Componentes (`component-tokens.css`) existem mas não são consumidos pelos recipes.

## Análise Detalhada

### 1. Tokens Primitivos ✅

**Arquivo:** `packages/tokens/src/primitives.css`

```css
--color-primary-600: oklch(0.53 0.17 250);
--spacing-4: 1rem;
--radius-lg: 0.75rem;
```

**Status:** ✅ Funcionando corretamente

### 2. Tokens Semânticos Genéricos ✅

**Arquivo:** `packages/tokens/src/semantic-tokens.css`

```css
--color-bg: var(--color-gray-50);
--color-fg: var(--color-gray-900);
--color-primary: var(--color-brand-600);
```

**Status:** ✅ Usados via classes Tailwind (`bg-bg`, `text-fg`, etc)

### 3. Tokens Semânticos de Componentes ❌

**Arquivo:** `packages/tokens/src/component-tokens.css`

```css
--button-primary-bg: var(--color-primary-600);
--button-primary-text: var(--color-gray-50);
--chip-primary-bg: var(--color-primary-100);
```

**Status:** ❌ **NÃO são consumidos pelos recipes**

**Evidência:**

- Recipes usam `bg-primary-600` (primitivo) ao invés de usar `--button-primary-bg` (token semântico)
- Comentários dizem "usa --button-primary-bg" mas código usa classes hardcoded

### 4. Recipes Globais ⚠️

**Arquivo:** `packages/ds/src/recipes/shared/variants.ts`

```typescript
primary: ["bg-primary-600", "text-white", ...] // ❌ Usa primitivo diretamente
```

**Problema:** Usa classes Tailwind que mapeiam para primitivos, ignorando tokens semânticos de componentes.

### 5. Recipes Específicos ⚠️

**Arquivo:** `packages/ds/src/recipes/button.ts`

```typescript
primary: [
  ...surfaceSolid("primary", true, true), // ❌ Usa bg-primary-600
  "shadow-md", // ✅ Comentário diz "usa --button-primary-shadow" mas usa classe hardcoded
];
```

**Problema:** Comentários indicam uso de tokens semânticos mas código usa classes hardcoded.

## Por Que Isso É Um Problema?

1. **Quebra do Princípio de Fonte Única de Verdade:**
   - Tokens semânticos de componentes são ignorados
   - Mudar `--button-primary-bg` não atualiza os componentes automaticamente

2. **Inconsistência Documental:**
   - Comentários dizem "usa --button-primary-bg"
   - Código usa `bg-primary-600`
   - Desalinhamento entre documentação e implementação

3. **Perda de Flexibilidade:**
   - Não é possível ter tokens diferentes por componente
   - Ex: Button pode ter `--button-primary-bg` diferente de Chip `--chip-primary-bg`

4. **Manutenibilidade:**
   - Mudanças em tokens semânticos requerem alterar código manualmente
   - Não há garantia de que todos os componentes usam os mesmos tokens

## Soluções Possíveis

### Opção 1: Usar CSS Custom Properties Diretamente (Recomendada)

Criar classes utilitárias que usam `var()`:

```css
@layer utilities {
  .bg-button-primary {
    background-color: var(--button-primary-bg);
  }
  .text-button-primary {
    color: var(--button-primary-text);
  }
}
```

**Vantagens:**

- ✅ Usa tokens semânticos de componentes
- ✅ Mantém sintaxe Tailwind familiar
- ✅ Suporta dark mode via data-theme
- ✅ Build-time (performance)

**Desvantagens:**

- ⚠️ Requer criar muitas classes utilitárias
- ⚠️ Não é escalável para todos os componentes

### Opção 2: Bridge Layer nos Recipes (Mais Prática)

Criar uma camada de bridge que mapeia variantes para tokens quando disponível:

```typescript
// shared/token-bridge.ts
export function getComponentToken(component: string, variant: string, property: string): string {
  // Retorna classe que usa var(--component-variant-property)
  return `[style--${property}:var(--${component}-${variant}-${property})]`;
}
```

**Vantagens:**

- ✅ Flexível e escalável
- ✅ Não requer muitas classes utilitárias
- ✅ Funciona para qualquer componente

**Desvantagens:**

- ⚠️ Sintaxe menos familiar (`[style--bg:var(--button-primary-bg)]`)
- ⚠️ Requer atualizar todos os recipes

### Opção 3: Híbrida - Tokens Quando Necessário (Recomendada para Agora)

Manter recipes globais usando tokens semânticos genéricos, e usar tokens de componentes apenas quando há necessidade específica:

**Estratégia:**

- Recipes globais: Usam tokens semânticos genéricos (`bg-primary-600`)
- Recipes específicos: Podem usar tokens de componentes quando necessário
- Documentar claramente quando usar cada abordagem

**Vantagens:**

- ✅ Não requer refatoração massiva
- ✅ Mantém flexibilidade para casos específicos
- ✅ Alinhado com arquitetura atual

## Recomendação Final

**Para Agora (Curto Prazo):**

- ✅ Manter recipes globais usando tokens semânticos genéricos
- ✅ Documentar claramente o fluxo atual
- ✅ Usar tokens de componentes apenas quando há necessidade específica

**Para Futuro (Médio Prazo):**

- 🔄 Criar bridge layer para tokens de componentes
- 🔄 Migrar gradualmente recipes específicos para usar tokens de componentes
- 🔄 Manter recipes globais genéricos (não específicos de componente)

## Fluxo Correto Documentado

```
Tokens Primitivos
    ↓
Tokens Semânticos Genéricos (semantic-tokens.css)
    ↓
Recipes Globais (shared/) ← Usam tokens semânticos genéricos
    ↓
Recipes Específicos ← Podem usar tokens de componentes quando necessário
    ↓
Composables
    ↓
Componentes
```

**Tokens Semânticos de Componentes (`component-tokens.css`):**

- ✅ Existem e são válidos
- ✅ Podem ser usados quando há necessidade específica
- ⚠️ Não são obrigatórios para todos os casos
- 📝 Devem ser documentados como "opcional mas recomendado para casos específicos"

## Conclusão

O fluxo atual está **parcialmente correto**:

- ✅ Tokens Primitivos → Tokens Semânticos Genéricos → Recipes → Composables → Componentes
- ⚠️ Tokens Semânticos de Componentes existem mas não são obrigatórios
- ✅ Recipes globais usam tokens semânticos genéricos (correto)
- ✅ Recipes específicos podem usar tokens de componentes quando necessário

**Ação Recomendada:**

1. Documentar claramente o fluxo atual
2. Explicar quando usar tokens de componentes vs tokens genéricos
3. Criar exemplos de uso de tokens de componentes quando necessário
4. Manter flexibilidade para evoluir gradualmente
