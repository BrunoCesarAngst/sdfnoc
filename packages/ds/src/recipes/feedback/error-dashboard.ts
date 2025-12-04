/**
 * Error Dashboard Recipe - Ponto único de verdade para estilos do error dashboard
 *
 * Usa recipes globais compartilhados para categoryColors.
 * Mantém apenas layout específico do dashboard.
 */
import type { ErrorCategory } from "@/utils/error";
import { semanticVariantSoft } from "@/recipes/shared";

export interface ErrorDashboardRecipeReturn {
  categoryColors: Record<ErrorCategory, string[]>;
  overlay: string[];
  card: string[];
  header: string[];
  headerContent: string[];
  headerIcon: string[];
  headerTitle: string[];
  headerSubtitle: string[];
  headerActions: string[];
  filtersContainer: string[];
  filtersScroll: string[];
  filtersChip: string[];
  searchContainer: string[];
  searchInput: string[];
  contentArea: string[];
  errorList: string[];
  errorListWithBorder: string[];
  emptyState: string[];
  emptyStateIcon: string[];
  emptyStateText: string[];
  errorListContainer: string[];
  errorItem: string[];
  errorItemHover: string[];
  errorItemActive: string[];
  errorItemContent: string[];
  errorItemTitle: string[];
  errorItemSubtitle: string[];
  errorItemMeta: string[];
  errorItemMetaItem: string[];
  errorItemMetaSource: string[];
  badge: string[];
  detailsPanel: string[];
  detailsHeader: string[];
  detailsTitle: string[];
}

export function errorDashboardRecipe(): ErrorDashboardRecipeReturn {
  // Category colors - usa semanticVariantSoft com ajustes para dark mode
  const categoryColors: Record<ErrorCategory, string[]> = {
    format: [
      ...semanticVariantSoft("info", true),
      "dark:bg-info-900/30", // override para opacity específica
    ],
    validation: [...semanticVariantSoft("warning", true), "dark:bg-warning-900/30"],
    component: [...semanticVariantSoft("error", true), "dark:bg-error-900/30"],
    network: [...semanticVariantSoft("warning", true), "dark:bg-warning-900/30"],
    unknown: ["bg-bg-tertiary", "text-fg-secondary"],
  };

  const overlay = [
    "torq-error-dashboard",
    "fixed",
    "z-[9998]",
    "flex",
    "items-center",
    "justify-center",
    "bg-gray-950/50",
    "p-2",
    "backdrop-blur-sm",
    "sm:p-4",
    "dark:bg-gray-950/70",
  ];

  const searchInput = [
    "border-border",
    "bg-bg",
    "text-fg",
    "placeholder:text-fg-tertiary",
    "focus:border-primary-500",
    "focus:ring-primary-500",
    "w-full",
    "rounded-md",
    "border",
    "px-2.5",
    "py-1.5",
    "text-sm",
    "focus:ring-2",
    "focus:outline-none",
  ];

  const errorItemActive = [
    "border-primary-500",
    "bg-primary-50",
    "dark:bg-primary-950/30",
    "shadow-sm",
  ];

  const badge = [
    "torq-error-badge",
    "border-bg",
    "bg-error-600",
    "dark:bg-error-500",
    "pointer-events-none",
    "absolute",
    "top-2",
    "right-2",
    "z-10",
    "flex",
    "h-5",
    "min-w-[20px]",
    "items-center",
    "justify-center",
    "rounded-full",
    "border-2",
    "px-1",
    "text-xs",
    "font-bold",
    "text-white",
    "shadow-md",
  ];

  const card = [
    "torq-error-dashboard-card",
    "relative",
    "flex",
    "h-full",
    "w-full",
    "max-w-7xl",
    "flex-col",
    "overflow-hidden",
  ];

  const header = [
    "torq-error-dashboard-header",
    "border-border",
    "bg-bg",
    "flex",
    "flex-col",
    "gap-2",
    "border-b",
    "p-3",
    "shadow-sm",
    "sm:flex-row",
    "sm:items-center",
    "sm:justify-between",
    "sm:gap-3",
    "sm:p-4",
  ];

  const headerContent = ["flex", "min-w-0", "flex-1", "items-center", "gap-2", "sm:gap-3"];

  const headerIcon = ["text-error-600", "dark:text-error-500", "flex-shrink-0", "sm:size-6"];

  const headerTitle = [
    "text-fluid-base",
    "sm:text-fluid-lg",
    "text-fg",
    "truncate",
    "font-semibold",
  ];

  const headerSubtitle = ["text-fg-secondary", "text-xs"];

  const headerActions = ["flex", "flex-shrink-0", "items-center", "gap-1.5", "sm:gap-2"];

  const filtersContainer = [
    "border-border",
    "bg-bg-secondary",
    "flex",
    "flex-col",
    "gap-2",
    "border-b",
    "p-2",
    "sm:flex-row",
    "sm:items-center",
    "sm:gap-3",
    "sm:p-3",
  ];

  const filtersScroll = [
    "flex",
    "min-w-0",
    "flex-1",
    "items-center",
    "gap-2",
    "overflow-x-auto",
    "pb-1",
    "sm:pb-0",
  ];

  const filtersChip = ["flex-shrink-0"];

  const searchContainer = ["flex-shrink-0", "sm:w-64"];

  const contentArea = [
    "torq-error-dashboard-content",
    "flex",
    "min-h-0",
    "flex-1",
    "flex-col",
    "overflow-y-hidden",
    "sm:flex-row",
  ];

  const errorList = [
    "torq-error-list",
    "flex",
    "min-h-0",
    "flex-1",
    "flex-col",
    "overflow-y-auto",
    "p-2",
    "sm:p-3",
  ];

  const errorListWithBorder = ["sm:border-border", "sm:border-r", "sm:pr-3"];

  const emptyState = [
    "text-fg-tertiary",
    "flex",
    "flex-col",
    "items-center",
    "justify-center",
    "py-12",
    "text-center",
  ];

  const emptyStateIcon = ["text-success-600", "dark:text-success-500", "mb-2"];

  const emptyStateText = ["text-fg-secondary", "text-sm"];

  const errorListContainer = ["space-y-1.5"];

  const errorItemBase = [
    "group",
    "relative",
    "cursor-pointer",
    "rounded-lg",
    "border",
    "p-2.5",
    "transition-all",
    "sm:p-3",
  ];

  const errorItemHover = [
    "border-border",
    "hover:border-primary-500/50",
    "hover:bg-bg-secondary",
    "hover:shadow-sm",
  ];

  const errorItemContent = ["flex", "items-start", "gap-2"];

  const errorItemTitle = ["text-fg", "mb-1", "line-clamp-1", "text-sm", "font-semibold"];

  const errorItemSubtitle = ["text-fg-secondary", "mb-1.5", "line-clamp-2", "text-xs"];

  const errorItemMeta = [
    "text-fg-tertiary",
    "flex",
    "flex-wrap",
    "items-center",
    "gap-1.5",
    "text-xs",
  ];

  const errorItemMetaItem = ["flex-shrink-0"];

  const errorItemMetaSource = ["flex", "items-center", "gap-1"];

  const detailsPanel = [
    "torq-error-details",
    "border-border",
    "bg-bg-secondary",
    "flex",
    "w-full",
    "flex-col",
    "border-t",
    "p-3",
    "sm:w-80",
    "sm:border-t-0",
    "sm:border-l",
    "sm:pl-3",
  ];

  const detailsHeader = ["mb-3", "flex", "items-center", "justify-between"];

  const detailsTitle = ["text-fluid-sm", "sm:text-fluid-base", "text-fg", "font-semibold"];

  return {
    categoryColors,
    overlay,
    card,
    header,
    headerContent,
    headerIcon,
    headerTitle,
    headerSubtitle,
    headerActions,
    filtersContainer,
    filtersScroll,
    filtersChip,
    searchContainer,
    searchInput,
    contentArea,
    errorList,
    errorListWithBorder,
    emptyState,
    emptyStateIcon,
    emptyStateText,
    errorListContainer,
    errorItem: errorItemBase,
    errorItemHover,
    errorItemActive,
    errorItemContent,
    errorItemTitle,
    errorItemSubtitle,
    errorItemMeta,
    errorItemMetaItem,
    errorItemMetaSource,
    badge,
    detailsPanel,
    detailsHeader,
    detailsTitle,
  };
}
