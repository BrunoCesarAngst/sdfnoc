/**
 * Configurator Section Recipe - Ponto único de verdade para estilos do configurator section
 */
export type SectionLayout = "grid" | "column" | "default";

export function configuratorSectionRecipe(
  layout: SectionLayout = "default",
  columns: number = 1,
): string[] {
  if (layout === "grid") {
    const cols = Math.max(1, columns);

    // Para valores comuns (1-6), usar classes Tailwind
    if (cols >= 1 && cols <= 6) {
      const gridColsMap: Record<number, string> = {
        1: "md:grid-cols-1",
        2: "md:grid-cols-2",
        3: "md:grid-cols-3",
        4: "md:grid-cols-4",
        5: "md:grid-cols-5",
        6: "md:grid-cols-6",
      };

      return ["grid", "grid-cols-1", gridColsMap[cols], "gap-4"];
    }

    // Para valores maiores ou customizados, usar CSS Grid com auto-fit e minmax
    return ["grid", "grid-cols-1", "md:grid-cols-[repeat(auto-fit,minmax(250px,1fr))]", "gap-4"];
  }

  if (layout === "column") {
    return ["flex", "flex-col", "gap-4"];
  }

  return ["space-y-4"];
}
