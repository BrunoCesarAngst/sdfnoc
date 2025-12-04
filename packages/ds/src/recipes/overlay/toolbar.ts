/**
 * Toolbar Recipe - Ponto único de verdade para estilos do toolbar
 */
export type ToolbarVariant = "default" | "elevated";
export type ToolbarDense = boolean;

export interface ToolbarRecipeReturn {
  toolbar: string[];
  toolbarWithExtras: (bordered: boolean, sticky: boolean) => string[];
  title: string[];
  titleDense: string[];
  leftSection: string[];
  titleContainer: string[];
}

export function toolbarRecipe(
  variant: ToolbarVariant = "default",
  dense: ToolbarDense = false,
): ToolbarRecipeReturn {
  const base = [
    "flex",
    "items-center",
    "gap-3",
    "bg-white", // usa --toolbar-default-bg
    "dark:bg-gray-800",
    "border-b",
    "border-gray-200", // usa --toolbar-base-border
    "dark:border-gray-700",
  ];

  const variants: Record<ToolbarVariant, string[]> = {
    default: [], // usa --toolbar-default-bg
    elevated: [
      "bg-gray-100", // usa --toolbar-elevated-bg
      "dark:bg-gray-700",
      "shadow-md", // usa --toolbar-elevated-shadow
    ],
  };

  const sizes = dense
    ? [
        "min-h-[48px]", // usa --toolbar-size-dense-min-height
        "py-2", // usa --toolbar-size-dense-padding-y
        "px-3", // usa --toolbar-size-dense-padding-x
        "gap-1.5", // usa --toolbar-size-dense-gap
      ]
    : [
        "min-h-[64px]", // usa --toolbar-size-normal-min-height
        "py-4", // usa --toolbar-size-normal-padding-y
        "px-4", // usa --toolbar-size-normal-padding-x
        "gap-2", // usa --toolbar-size-normal-gap
      ];

  const title = [
    "text-xl",
    "font-semibold",
    "text-gray-900",
    "dark:text-gray-100",
    "whitespace-nowrap",
    "overflow-hidden",
    "text-ellipsis",
    "m-0",
  ];

  const titleDense = [
    "text-lg",
    "font-semibold",
    "text-gray-900",
    "dark:text-gray-100",
    "whitespace-nowrap",
    "overflow-hidden",
    "text-ellipsis",
    "m-0",
  ];

  const toolbarWithExtras = (bordered: boolean, sticky: boolean): string[] => {
    const extras = ["justify-between", "relative", "z-10", "dark:bg-gray-900"];

    const borderClasses = bordered ? ["border-b", "border-gray-200", "dark:border-gray-700"] : [];
    const stickyClasses = sticky ? ["sticky", "top-0", "z-[100]"] : [];

    return [...base, ...variants[variant], ...sizes, ...extras, ...borderClasses, ...stickyClasses];
  };

  const leftSection = ["flex", "min-w-0", "flex-[0_1_auto]", "items-center", "gap-3"];

  const titleContainer = ["flex", "items-center", "gap-2"];

  return {
    toolbar: [...base, ...variants[variant], ...sizes],
    toolbarWithExtras,
    title,
    titleDense,
    leftSection,
    titleContainer,
  };
}
