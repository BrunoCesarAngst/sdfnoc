/**
 * Shared Recipes - Export centralizado
 *
 * Recipes globais compartilhados usados por múltiplos componentes.
 * Garante consistência visual e reduz duplicação de código.
 */

// Transitions
export {
  transitionBase,
  transitionFast,
  transitionSlow,
  transitionEaseInOut,
  transitionOpacity,
  transitionColors,
} from "./transitions";

// Focus
export {
  focusBase,
  focusRing,
  focusRingWithOffset,
  focusRingInput,
  focusOutline,
  type SemanticVariant as FocusSemanticVariant,
} from "./focus";

// Variants
export {
  semanticVariantSolid,
  semanticVariantSoft,
  semanticVariantBordered,
  semanticVariantText,
  semanticVariantChip,
  type SemanticVariant,
  type VariantState,
} from "./variants";

// States
export {
  stateHoverSolid,
  stateHoverSoft,
  stateHoverNeutral,
  stateHoverTertiary,
  stateActiveSolid,
  stateActiveNeutral,
  stateDisabled,
  stateReadonly,
  stateCursorPointer,
  stateCursorWait,
  stateActiveScale,
  stateHoverLift,
  stateHoverShadow,
  stateActiveShadow,
} from "./states";

// Surfaces
export {
  surfaceSolid,
  surfaceGhost,
  surfaceSoft,
  surfaceChip,
  surfaceInverted,
  surfaceNeutralSecondary,
  surfaceNeutralTertiary,
} from "./surfaces";
