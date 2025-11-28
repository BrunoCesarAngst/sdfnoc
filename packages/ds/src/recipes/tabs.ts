/**
 * Tabs Recipe - Ponto único de verdade para estilos das tabs
 */
export type TabVariant = "tabs" | "pills";
export type TabOrientation = "horizontal" | "vertical";

export interface TabRecipeReturn {
  tab: string[];
  tabActive: string[];
  tabDisabled: string[];
  tabHover: string[];
  container: string[];
  scrollButton: string[];
  scrollButtonVertical: string[];
  scrollButtonLeft: string[];
  scrollButtonRight: string[];
  tabsContainer: string[];
  tabsInner: string[];
  pinnedIndicator: string[];
  tabIcon: string[];
  tabLabel: string[];
  tabBadge: string[];
  modifiedIndicator: string[];
  closeButton: string[];
  addButton: string[];
  dropdown: string[];
  dropdownItem: string[];
  dropdownItemIcon: string[];
  dropdownItemLabel: string[];
  dropdownItemBadge: string[];
}

export function tabRecipe(
  variant: TabVariant = "tabs",
  orientation: TabOrientation = "horizontal",
  active: boolean = false,
  disabled: boolean = false,
  dense: boolean = false,
): TabRecipeReturn {
  const base = [
    "relative",
    "inline-flex",
    "cursor-pointer",
    "items-center",
    "gap-2",
    "whitespace-nowrap",
    "transition-all",
    "duration-200",
    "select-none",
    "focus:ring-2",
    "focus:ring-offset-2",
    "focus:outline-none",
    "focus:ring-primary-500",
  ];

  const sizeClasses = dense
    ? ["gap-1.5", "px-3", "py-1.5", "text-[13px]"]
    : ["gap-2", "px-4", "py-2.5", "text-sm"];

  const variants: Record<TabVariant, { base: string[]; active: string[]; hover: string[] }> = {
    tabs: {
      base: ["rounded-t-lg", "border", "border-transparent", "bg-transparent", "text-fg-secondary"],
      active: [
        "bg-bg",
        "border-border",
        "border-b-primary-600",
        "text-primary-600",
        "border-b-2",
        "font-semibold",
        "shadow-sm",
      ],
      hover: ["hover:bg-bg-secondary", "hover:text-fg", "hover:border-border"],
    },
    pills: {
      base: ["rounded-full", "border", "border-transparent", "bg-transparent", "text-fg-secondary"],
      active: ["bg-primary-600", "border-primary-600", "text-white", "shadow-md"],
      hover: [
        "hover:bg-primary-50",
        "dark:hover:bg-primary-950",
        "hover:text-primary-600",
        "dark:hover:text-primary-400",
      ],
    },
  };

  const disabledClasses = disabled ? ["cursor-not-allowed", "opacity-50"] : [];

  const activeHoverClasses =
    active && !disabled && variant === "pills" ? ["hover:bg-primary-700", "hover:shadow-lg"] : [];

  const containerBase = [
    "bg-bg",
    "border-border",
    "relative",
    "flex",
    "items-center",
    "gap-1",
    "border-b",
  ];

  const containerOrientation =
    orientation === "vertical" ? ["flex-col", "border-r", "border-b-0"] : [];

  const scrollButton = [
    "bg-bg",
    "border-border",
    "text-fg-secondary",
    "hover:bg-bg-secondary",
    "hover:text-fg",
    "inline-flex",
    "h-full",
    "w-8",
    "cursor-pointer",
    "items-center",
    "justify-center",
    "border-r",
    "p-0",
    "transition-all",
    "duration-200",
  ];

  const scrollButtonVertical = ["border-r-0", "border-l"];

  const scrollButtonLeft = [
    "bg-bg",
    "border-border",
    "text-fg-secondary",
    "hover:bg-bg-secondary",
    "hover:text-fg",
    "inline-flex",
    "h-full",
    "w-8",
    "cursor-pointer",
    "items-center",
    "justify-center",
    "border-0",
    "border-l",
    "p-0",
    "transition-all",
    "duration-200",
  ];

  const scrollButtonRight = [
    "bg-bg",
    "border-border",
    "text-fg-secondary",
    "hover:bg-bg-secondary",
    "hover:text-fg",
    "inline-flex",
    "h-full",
    "w-8",
    "cursor-pointer",
    "items-center",
    "justify-center",
    "border-0",
    "border-l",
    "p-0",
    "transition-all",
    "duration-200",
  ];

  const tabsContainer = ["torq-tabs-container", "flex-1", "overflow-x-auto", "overflow-y-hidden"];

  const tabsInner = ["flex", "min-w-min", "items-center", "gap-2", "px-2", "py-1"];

  const pinnedIndicator = ["text-fg-tertiary", "inline-flex"];

  const tabIcon = ["flex-shrink-0"];

  const tabLabel = ["overflow-hidden", "text-ellipsis"];

  const tabBadge = [
    "bg-danger-600",
    "inline-flex",
    "h-[18px]",
    "min-w-[18px]",
    "items-center",
    "justify-center",
    "rounded-full",
    "px-[5px]",
    "text-[11px]",
    "font-semibold",
    "text-white",
  ];

  const modifiedIndicator = ["text-primary-600", "inline-flex"];

  const closeButton = [
    "text-fg-tertiary",
    "hover:bg-bg-tertiary",
    "hover:text-fg",
    "ml-0.5",
    "inline-flex",
    "h-5",
    "w-5",
    "cursor-pointer",
    "items-center",
    "justify-center",
    "rounded",
    "border-0",
    "bg-transparent",
    "p-0",
    "transition-all",
    "duration-200",
  ];

  const addButton = [
    "border-border",
    "text-fg-secondary",
    "hover:bg-bg-secondary",
    "hover:border-primary-500",
    "hover:text-primary-600",
    "inline-flex",
    "h-8",
    "w-8",
    "cursor-pointer",
    "items-center",
    "justify-center",
    "rounded-md",
    "border",
    "bg-transparent",
    "p-0",
    "transition-all",
    "duration-200",
  ];

  const dropdown = [
    "bg-bg",
    "border-border",
    "torq-tabs-dropdown",
    "max-h-[400px]",
    "max-w-[300px]",
    "min-w-[200px]",
    "overflow-y-auto",
    "rounded-lg",
    "border",
    "p-1",
    "shadow-lg",
  ];

  const dropdownItem = [
    "text-fg-secondary",
    "flex",
    "cursor-pointer",
    "items-center",
    "gap-2",
    "rounded-md",
    "px-3",
    "py-2",
    "text-sm",
    "transition-all",
    "duration-200",
  ];

  const dropdownItemIcon = ["flex-shrink-0"];

  const dropdownItemLabel = ["flex-1", "overflow-hidden", "text-ellipsis", "whitespace-nowrap"];

  const dropdownItemBadge = [
    "bg-danger-600",
    "inline-flex",
    "h-[18px]",
    "min-w-[18px]",
    "items-center",
    "justify-center",
    "rounded-full",
    "px-[5px]",
    "text-[11px]",
    "font-semibold",
    "text-white",
  ];

  return {
    container: [...containerBase, ...containerOrientation],
    tab: [...base, ...sizeClasses, ...variants[variant].base, ...disabledClasses],
    tabActive: active ? variants[variant].active : [],
    tabDisabled: disabledClasses,
    tabHover: !disabled && !active ? variants[variant].hover : activeHoverClasses,
    scrollButton,
    scrollButtonVertical,
    scrollButtonLeft,
    scrollButtonRight,
    tabsContainer,
    tabsInner,
    pinnedIndicator,
    tabIcon,
    tabLabel,
    tabBadge,
    modifiedIndicator,
    closeButton,
    addButton,
    dropdown,
    dropdownItem,
    dropdownItemIcon,
    dropdownItemLabel,
    dropdownItemBadge,
  };
}
