import { computed, type ComputedRef } from "vue";

export type TimelineItemVariant = "default" | "primary" | "success" | "warning" | "error" | "info";
export type TimelineItemSize = "sm" | "md" | "lg";
export type TimelineItemPosition = "left" | "right";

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

export function useTorqTimelineItem(
  props: UseTorqTimelineItemProps
): UseTorqTimelineItemReturn {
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

  // Classes do marcador baseado na variante
  const markerClasses = computed(() => {
    const base = "flex items-center justify-center rounded-full border-2";
    const sizeClasses = {
      sm: "w-4 h-4",
      md: "w-5 h-5",
      lg: "w-6 h-6",
    };

    const variantClasses: Record<TimelineItemVariant, string> = {
      default: "bg-gray-500 border-gray-500",
      primary: "bg-primary-600 border-primary-600",
      success: "bg-success-600 border-success-600",
      warning: "bg-warning-600 border-warning-600",
      error: "bg-danger-600 border-danger-600",
      info: "bg-info-600 border-info-600",
    };

    return `${base} ${sizeClasses[size]} ${variantClasses[variant]}`;
  });

  // Classes do item
  const itemClasses = computed(() => {
    const base = "relative flex gap-4 pb-6";
    const positionClasses =
      position === "right" ? "flex-row-reverse text-right" : "flex-row text-left";

    return `${base} ${positionClasses}`;
  });

  // Classes do conteúdo
  const contentClasses = computed(() => {
    const base = "flex-1";
    const positionClasses = position === "right" ? "pr-4" : "pl-4";

    return `${base} ${positionClasses}`;
  });

  return {
    itemClasses,
    markerClasses,
    contentClasses,
    markerSize,
  };
}

