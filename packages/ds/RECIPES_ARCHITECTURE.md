# Arquitetura de Recipes - Design System Torq

## Visão Geral

A arquitetura de recipes do Design System Torq segue um modelo **híbrido** que combina recipes globais compartilhados com recipes específicos por componente. Esta abordagem elimina duplicação massiva (~60% de redução) e garante consistência automática em todo o sistema.

## Estrutura

```
recipes/
  ├── shared/                    ← Recipes globais compartilhados
  │   ├── index.ts              ← Export centralizado
  │   ├── surfaces.ts           ← Variantes de superfície
  │   ├── states.ts             ← State layers (hover, focus, active, disabled)
  │   ├── variants.ts           ← Variantes semânticas (primary, success, etc)
  │   ├── focus.ts              ← Focus rings e outlines
  │   └── transitions.ts        ← Transitions base
  │
  └── [componentes específicos]  ← Recipes por componente
      ├── button.ts             ← Lógica específica: loading, spinner, block
      ├── input.ts              ← Lógica específica: validation, placeholder
      ├── chip.ts               ← Lógica específica: active state, sizes
      └── ...
```

## Fluxo de Dados

```
Tokens Primitivos → Tokens Semânticos → Shared Recipes → Component Recipes → Composables → Componentes
```

## Recipes Globais Compartilhados

### `shared/surfaces.ts`

Define variantes de superfície universais usadas em múltiplos componentes:

- `surfaceSolid(variant, includeHover, includeDark)` - Fundo colorido sólido
- `surfaceGhost(includeHover)` - Fundo transparente com hover
- `surfaceSoft(variant, includeHover, includeDark)` - Fundo suave/claro
- `surfaceChip(variant, includeHover, includeDark)` - Otimizado para chips/pills
- `surfaceInverted(variant?)` - Fundo escuro com texto claro
- `surfaceNeutralSecondary()` - Fundo neutro secundário
- `surfaceNeutralTertiary()` - Fundo neutro terciário

**Usado em:** button, chip, alert, tabs, badges, pills

### `shared/states.ts`

Define state layers universais para interatividade:

- `stateHoverSolid(variant, intensity)` - Hover para variantes sólidas
- `stateHoverSoft(variant)` - Hover para variantes suaves
- `stateHoverNeutral()` - Hover neutro
- `stateHoverTertiary()` - Hover terciário
- `stateActiveSolid(variant)` - Active/pressed para sólidas
- `stateActiveNeutral()` - Active neutro
- `stateDisabled(opacity)` - Estado disabled
- `stateReadonly()` - Estado readonly
- `stateCursorPointer()` - Cursor pointer
- `stateCursorWait()` - Cursor wait (loading)
- `stateActiveScale(scale)` - Escala no active
- `stateHoverLift()` - Elevação no hover
- `stateHoverShadow(intensity)` - Sombra no hover
- `stateActiveShadow()` - Sombra no active

**Usado em:** Todos os componentes interativos

### `shared/variants.ts`

Define variantes semânticas de cor universais:

- `semanticVariantSolid(variant, includeDark)` - Variante sólida (bg-600, text-white)
- `semanticVariantSoft(variant, includeDark)` - Variante suave (bg-50, text-900)
- `semanticVariantBordered(variant, includeDark)` - Variante com borda
- `semanticVariantText(variant, includeDark)` - Apenas cor de texto
- `semanticVariantChip(variant, includeDark)` - Variante para chips

**Variantes suportadas:** `primary`, `success`, `warning`, `danger`, `error`, `info`

**Usado em:** button, chip, alert, tabs, timeline-item, error-dashboard

### `shared/focus.ts`

Define focus rings e outlines para acessibilidade:

- `focusBase()` - Base de focus (outline-none)
- `focusRing(variant, size)` - Focus ring por variante
- `focusRingWithOffset(variant, offset)` - Com offset customizado
- `focusRingInput(variant)` - Focus ring para inputs
- `focusOutline()` - Outline simples

**Usado em:** button, input, form-field, switch, checkbox, data-table, tabs

### `shared/transitions.ts`

Define transitions base universais:

- `transitionBase()` - transition-all + duration-200
- `transitionFast()` - duration-150
- `transitionSlow()` - duration-300
- `transitionEaseInOut()` - Com easing ease-in-out
- `transitionOpacity()` - Apenas opacity
- `transitionColors()` - Apenas colors

**Usado em:** 18+ componentes

## Quando Usar Recipes Globais vs Específicos

### Use Recipes Globais Para:

1. **Padrões universais de estado:**
   - Hover, focus, active, disabled em qualquer componente interativo
   - Transitions base
   - Focus rings

2. **Variantes semânticas:**
   - Cores primary, success, warning, danger, error, info
   - Quando o padrão é idêntico entre componentes

3. **Surfaces:**
   - Quando múltiplos componentes usam o mesmo tipo de superfície

### Mantenha Recipes Específicos Para:

1. **Lógica única do componente:**
   - Button: loading state, spinner, block layout
   - Input: label, placeholder, helper, validation visual
   - Card: header, footer, media, elevation específica
   - Data Table: sorting, pagination, column selector

2. **Estrutura específica:**
   - Quando o componente tem estrutura HTML única
   - Quando há dependências entre elementos internos

3. **Casos especiais:**
   - Quando o padrão não se encaixa nos recipes globais
   - Quando há requisitos de acessibilidade específicos

## Exemplos de Uso

### Exemplo 1: Button usando recipes globais

```typescript
import {
  surfaceSolid,
  stateHoverSolid,
  stateActiveSolid,
  focusRing,
  transitionEaseInOut,
  stateDisabled,
} from "./shared";

export function buttonRecipe(variant, size, disabled) {
  const base = [
    "inline-flex",
    "items-center",
    ...transitionEaseInOut(),
    ...focusRing("primary", 4),
  ];

  const variantClasses =
    variant === "primary"
      ? [
          ...surfaceSolid("primary", true, true),
          ...stateHoverShadow("lg"),
          ...stateHoverLift(),
          ...stateActiveSolid("primary"),
        ]
      : [...surfaceGhost(true)];

  const disabledClasses = disabled ? stateDisabled(50) : [];

  return [...base, ...variantClasses, ...disabledClasses];
}
```

### Exemplo 2: Alert usando recipes globais

```typescript
import { semanticVariantBordered, semanticVariantText, transitionBase } from "./shared";

export function alertRecipe(variant) {
  const base = ["torq-alert", "flex", "items-start", ...transitionBase()];

  const variantClasses = semanticVariantBordered(variant, true);
  const iconClasses = semanticVariantText(variant, true);

  return {
    container: [...base, ...variantClasses],
    icon: iconClasses,
  };
}
```

## Benefícios da Arquitetura Híbrida

1. **Consistência Automática:**
   - Mudar um token atualiza todos os componentes automaticamente
   - Garante que todos usam os mesmos padrões de estado

2. **Redução de Código:**
   - ~40-50% menos linhas nos recipes
   - Menos duplicação = menos erros

3. **Manutenibilidade:**
   - Um ponto único de verdade para padrões universais
   - Fácil de encontrar e corrigir problemas

4. **WCAG Garantido:**
   - Contraste e acessibilidade centralizados
   - Focus rings consistentes em todos os componentes

5. **Escalabilidade:**
   - Novos componentes reutilizam recipes globais
   - Fácil adicionar novos padrões universais

## Migração de Componentes

### Checklist de Migração

1. Identificar padrões universais no componente
2. Importar recipes globais apropriados
3. Substituir código duplicado por chamadas aos globais
4. Manter apenas lógica específica do componente
5. Testar visualmente (aparência idêntica)
6. Validar dark mode
7. Verificar acessibilidade (focus rings, contraste)

### Componentes Migrados

- ✅ button.ts
- ✅ chip.ts
- ✅ alert.ts
- ✅ tabs.ts
- ✅ timeline-item.ts
- ✅ error-dashboard.ts
- ✅ context-menu.ts
- ✅ breadcrumb.ts
- ✅ data-table.ts (parcial)
- ✅ dialog.ts (parcial)
- ✅ input.ts
- ✅ form-field.ts
- ✅ switch.ts
- ✅ checkbox.ts
- ✅ card.ts
- ✅ slider.ts
- ✅ icon.ts
- ✅ header.ts
- ✅ splitter-panel.ts
- ✅ tree-view-preview.ts

## Próximos Passos

1. Migrar componentes restantes gradualmente
2. Expandir recipes globais conforme necessário
3. Documentar novos padrões universais descobertos
4. Criar testes para garantir consistência

## Referências

- [Design Tokens](./packages/tokens/README.md)
- [Component Tokens](./packages/tokens/src/component-tokens.css)
- [Semantic Tokens](./packages/tokens/src/semantic-tokens.css)
