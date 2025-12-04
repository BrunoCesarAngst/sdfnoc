import { transitionBase } from "@/recipes/shared";

/**
 * Skeleton Recipe - Ponto único de verdade para estilos de skeleton loading
 *
 * Este recipe define TODAS as variantes, tamanhos e formas de skeletons.
 * Usa tokens semânticos e respeita prefers-reduced-motion automaticamente.
 *
 * Fluxo: Tokens → Semantic Tokens → Shared Recipes → Component Recipe → Composable → Componente
 */

export type SkeletonSize = "xs" | "sm" | "md" | "lg" | "xl";
export type SkeletonShape = "rectangle" | "circle" | "rounded";
export type SkeletonVariant = "base" | "text" | "avatar" | "card" | "table" | "button" | "input";

export interface SkeletonRecipeReturn {
  base: string[];
  container: string[];
}

/**
 * Recipe principal de skeleton
 *
 * @param shape - Forma do skeleton (rectangle, circle, rounded)
 * @param size - Tamanho do skeleton (xs, sm, md, lg, xl)
 * @param width - Largura customizada (opcional)
 * @param height - Altura customizada (opcional)
 * @returns Classes CSS para o skeleton
 */
export function skeletonRecipe(
  shape: SkeletonShape = "rectangle",
  size: SkeletonSize = "md",
  width?: string,
  height?: string,
): SkeletonRecipeReturn {
  // Classes base - sempre aplicadas
  const base = [
    // Background usando token semântico (funciona em dark mode)
    "bg-bg-secondary",

    // Animação de pulso
    "animate-pulse",

    // Transitions suaves
    ...transitionBase(),

    // Prevenir seleção
    "select-none",
    "pointer-events-none",

    // Acessibilidade
    "overflow-hidden",
  ];

  // Formas
  const shapes: Record<SkeletonShape, string[]> = {
    rectangle: ["rounded-md"],
    circle: ["rounded-full"],
    rounded: ["rounded-lg"],
  };

  // Tamanhos (altura padrão para cada tamanho)
  const sizes: Record<SkeletonSize, string[]> = {
    xs: ["h-3"],
    sm: ["h-4"],
    md: ["h-5"],
    lg: ["h-6"],
    xl: ["h-8"],
  };

  // Container classes
  const container = ["flex", "flex-col", "gap-2"];

  // Aplicar forma
  base.push(...shapes[shape]);

  // Aplicar tamanho se não houver altura customizada
  if (!height) {
    base.push(...sizes[size]);
  } else {
    // Altura customizada
    base.push(height);
  }

  // Aplicar largura customizada
  if (width) {
    base.push(width);
  } else {
    // Largura padrão: 100%
    base.push("w-full");
  }

  return {
    base,
    container,
  };
}

/**
 * Recipe para skeleton de texto (múltiplas linhas)
 *
 * @param _lines - Número de linhas (não usado no recipe, mas mantido para compatibilidade)
 * @param lastLineWidth - Largura da última linha (padrão: 60%)
 * @returns Classes para container e linhas
 */
export function skeletonTextRecipe(_lines: number = 3, lastLineWidth: string = "60%") {
  const lineClasses = skeletonRecipe("rectangle", "sm").base;

  return {
    container: ["space-y-2"],
    line: lineClasses,
    lastLine: [...lineClasses, `w-[${lastLineWidth}]`],
  };
}

/**
 * Recipe para skeleton de avatar
 *
 * @param size - Tamanho do avatar (xs, sm, md, lg, xl)
 * @returns Classes para o avatar
 */
export function skeletonAvatarRecipe(size: SkeletonSize = "md") {
  const sizeMap: Record<SkeletonSize, string[]> = {
    xs: ["w-6", "h-6"],
    sm: ["w-8", "h-8"],
    md: ["w-10", "h-10"],
    lg: ["w-12", "h-12"],
    xl: ["w-16", "h-16"],
  };

  return {
    base: [
      "bg-bg-secondary",
      "animate-pulse",
      "rounded-full",
      ...transitionBase(),
      "flex-shrink-0",
      ...sizeMap[size],
    ],
  };
}

/**
 * Recipe para skeleton de card
 * Composição: imagem/avatar + título + descrição
 *
 * @returns Classes para cada parte do card
 */
export function skeletonCardRecipe() {
  return {
    container: ["space-y-4", "p-4"],
    header: ["flex", "items-center", "gap-3"],
    avatar: skeletonAvatarRecipe("md").base,
    headerText: ["flex-1", "space-y-2"],
    title: [...skeletonRecipe("rectangle", "md").base, "w-2/3"],
    subtitle: [...skeletonRecipe("rectangle", "sm").base, "w-1/2"],
    image: [...skeletonRecipe("rounded", "xl").base, "h-48", "w-full"],
    body: ["space-y-2"],
    bodyLine: skeletonRecipe("rectangle", "sm").base,
    footer: ["flex", "justify-between", "items-center", "mt-4"],
    footerItem: [...skeletonRecipe("rectangle", "sm").base, "w-20"],
  };
}

/**
 * Recipe para skeleton de tabela
 *
 * @param dense - Modo compacto (linhas menores)
 * @returns Classes para linhas e células
 */
export function skeletonTableRecipe(dense: boolean = false) {
  const rowHeight = dense ? "h-8" : "h-12";

  return {
    container: ["space-y-2"],
    row: ["flex", "items-center", "gap-3", rowHeight],
    cell: [...skeletonRecipe("rectangle", dense ? "sm" : "md").base],
  };
}

/**
 * Recipe para skeleton de botão
 *
 * @param size - Tamanho do botão (xs, sm, md, lg, xl)
 * @param block - Se o botão ocupa toda a largura
 * @returns Classes para o botão
 */
export function skeletonButtonRecipe(size: SkeletonSize = "md", block: boolean = false) {
  const sizeMap: Record<SkeletonSize, { height: string; width: string }> = {
    xs: { height: "h-7", width: "w-16" },
    sm: { height: "h-8", width: "w-20" },
    md: { height: "h-10", width: "w-24" },
    lg: { height: "h-11", width: "w-28" },
    xl: { height: "h-12", width: "w-32" },
  };

  const { height, width } = sizeMap[size];

  return {
    base: [
      "bg-bg-secondary",
      "animate-pulse",
      "rounded-lg",
      ...transitionBase(),
      height,
      block ? "w-full" : width,
    ],
  };
}

/**
 * Recipe para skeleton de input
 *
 * @param withLabel - Se deve incluir skeleton de label
 * @param withHint - Se deve incluir skeleton de hint
 * @returns Classes para cada parte do input
 */
export function skeletonInputRecipe(withLabel: boolean = true, withHint: boolean = false) {
  return {
    container: ["space-y-2"],
    label: withLabel ? [...skeletonRecipe("rectangle", "sm").base, "w-24", "mb-1"] : [],
    input: [...skeletonRecipe("rectangle", "md").base, "h-10", "w-full"],
    hint: withHint ? [...skeletonRecipe("rectangle", "xs").base, "w-32", "mt-1"] : [],
  };
}
