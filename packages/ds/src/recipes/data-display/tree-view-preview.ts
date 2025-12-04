import { transitionSlow } from "@/recipes/shared";

/**
 * Tree View Preview Recipe - Ponto único de verdade para estilos do preview
 *
 * Usa recipes globais compartilhados para transitions.
 * Mantém apenas lógica específica de positioning.
 */
export type PreviewPosition = "left" | "right" | "bottom";

export function treeViewPreviewRecipe(
  position: PreviewPosition = "right",
  visible: boolean = false,
  isMobile: boolean = false,
): string[] {
  const base = [
    "torq-tree-preview",
    "bg-white",
    "dark:bg-gray-900",
    "border",
    "border-gray-200",
    "dark:border-gray-700",
    "shadow-lg",
    ...transitionSlow(),
    "ease-in-out",
    "overflow-hidden",
    "flex",
    "flex-col",
  ];

  if (isMobile) {
    // Mobile: overlay fullscreen
    return [
      ...base,
      "fixed",
      "inset-0",
      "z-50",
      "rounded-none",
      visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full",
    ];
  }

  // Desktop: sidebar
  const positionClasses: Record<PreviewPosition, string[]> = {
    left: [
      "fixed",
      "left-0",
      "top-0",
      "bottom-0",
      "z-40",
      "rounded-r-lg",
      visible ? "translate-x-0" : "-translate-x-full",
    ],
    right: [
      "fixed",
      "right-0",
      "top-0",
      "bottom-0",
      "z-40",
      "rounded-l-lg",
      visible ? "translate-x-0" : "translate-x-full",
    ],
    bottom: [
      "fixed",
      "left-0",
      "right-0",
      "bottom-0",
      "z-40",
      "rounded-t-lg",
      visible ? "translate-y-0" : "translate-y-full",
    ],
  };

  return [...base, ...positionClasses[position]];
}
