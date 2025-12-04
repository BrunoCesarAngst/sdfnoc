import { computed, type ComputedRef } from "vue";
import {
  timelineItemRecipe,
  type TimelineItemVariant,
  type TimelineItemSize,
  type TimelineItemPosition,
} from "@/recipes/utility/timeline-item";

export type { TimelineItemVariant, TimelineItemSize, TimelineItemPosition };

export interface UseTorqTimelineItemProps {
  /** Variante do item */
  variant?: TimelineItemVariant;
  /** Tamanho do item */
  size?: TimelineItemSize;
  /** Posição do item */
  position?: TimelineItemPosition;
  /** Ícone do item */
  icon?: string;
}

export interface UseTorqTimelineItemReturn {
  /** Classes do item */
  itemClasses: ComputedRef<string>;
  /** Classes do marcador */
  markerClasses: ComputedRef<string>;
  /** Classes do conteúdo */
  contentClasses: ComputedRef<string>;
  /** Tamanho do marcador */
  markerSize: ComputedRef<number>;
}

export function useTorqTimelineItem(props: UseTorqTimelineItemProps): UseTorqTimelineItemReturn {
  const variant = props.variant || "default";
  const size = props.size || "md";
  const position = props.position || "left";

  // Tamanho do marcador baseado no size
  const markerSize = computed(() => {
    switch (size) {
      case "sm":
        return 16;
      case "lg":
        return 24;
      default:
        return 20;
    }
  });

  // Classes CSS geradas pelo recipe (ponto único de verdade)
  const recipe = computed(() => timelineItemRecipe(variant, size, position));

  const itemClasses = computed(() => recipe.value.item.join(" "));
  const markerClasses = computed(() => recipe.value.marker.join(" "));
  const contentClasses = computed(() => recipe.value.content.join(" "));

  return {
    itemClasses,
    markerClasses,
    contentClasses,
    markerSize,
  };
}
