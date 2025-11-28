/**
 * Section Recipe - Ponto único de verdade para estilos do section
 */
export interface SectionRecipeReturn {
  section: string[];
  header: string[];
  title: string[];
  description: string[];
  content: string[];
}

export function sectionRecipe(spacing: "sm" | "md" | "lg" = "md"): SectionRecipeReturn {
  const spacingMap = {
    sm: "mb-6",
    md: "mb-8",
    lg: "mb-12",
  };

  const section = [spacingMap[spacing]];

  const header = ["mb-6"];

  const title = ["ds-text-h2", "text-fg", "font-bold"];

  const description = ["ds-text-h5", "text-fg-secondary", "mt-2"];

  const content = ["text-fg"];

  return {
    section,
    header,
    title,
    description,
    content,
  };
}
