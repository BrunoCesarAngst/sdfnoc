import { type ComputedRef, computed } from "vue";
import {
  skeletonRecipe,
  type SkeletonSize,
  type SkeletonShape,
  type SkeletonVariant,
} from "@/recipes/skeleton/skeleton";

/**
 * Composable para gerenciar lógica de skeleton loading
 *
 * Fornece classes CSS e estado para componentes skeleton,
 * garantindo consistência e acessibilidade.
 */

export interface UseTorqSkeletonProps {
  /** Se está em estado de loading (mostra skeleton) */
  loading?: boolean;

  /** Número de elementos skeleton a renderizar */
  count?: number;

  /** Largura customizada (CSS class ou valor) */
  width?: string;

  /** Altura customizada (CSS class ou valor) */
  height?: string;

  /** Se o skeleton é circular (avatares, ícones) */
  circle?: boolean;

  /** Forma do skeleton */
  shape?: SkeletonShape;

  /** Tamanho do skeleton */
  size?: SkeletonSize;

  /** Variante do skeleton (determina preset de estilos) */
  variant?: SkeletonVariant;

  /** Tag HTML a usar (padrão: div) */
  tag?: string;
}

export interface UseTorqSkeletonReturn {
  /** Se deve mostrar o skeleton */
  isLoading: ComputedRef<boolean>;

  /** Número de elementos a renderizar */
  itemCount: ComputedRef<number>;

  /** Classes CSS do skeleton */
  classes: ComputedRef<string>;

  /** Recipe completo do skeleton */
  recipe: ComputedRef<ReturnType<typeof skeletonRecipe>>;

  /** Atributos ARIA para acessibilidade */
  ariaAttrs: ComputedRef<{
    "aria-busy": string;
    "aria-live": string;
    role: string;
  }>;
}

export function useTorqSkeleton(props: UseTorqSkeletonProps): UseTorqSkeletonReturn {
  // Estado de loading
  const isLoading = computed(() => props.loading ?? true);

  // Número de elementos
  const itemCount = computed(() => props.count ?? 1);

  // Determinar forma do skeleton
  const shape = computed<SkeletonShape>(() => {
    if (props.circle) return "circle";
    if (props.shape) return props.shape;

    // Forma padrão baseada na variante
    switch (props.variant) {
      case "avatar":
        return "circle";
      case "card":
      case "button":
        return "rounded";
      default:
        return "rectangle";
    }
  });

  // Determinar tamanho do skeleton
  const size = computed<SkeletonSize>(() => {
    if (props.size) return props.size;

    // Tamanho padrão baseado na variante
    switch (props.variant) {
      case "text":
        return "sm";
      case "avatar":
      case "button":
        return "md";
      case "input":
        return "md";
      case "table":
        return "md";
      default:
        return "md";
    }
  });

  // Classes CSS geradas pelo recipe
  const recipe = computed(() => skeletonRecipe(shape.value, size.value, props.width, props.height));

  const classes = computed(() => recipe.value.base.join(" "));

  // Atributos ARIA para acessibilidade
  const ariaAttrs = computed(() => ({
    "aria-busy": isLoading.value ? "true" : "false",
    "aria-live": "polite" as const,
    role: "status" as const,
  }));

  return {
    isLoading,
    itemCount,
    classes,
    recipe,
    ariaAttrs,
  };
}
