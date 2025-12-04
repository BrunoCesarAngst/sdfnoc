import { transitionBase, focusRing } from "@/recipes/shared";

/**
 * Footer Recipe - Ponto único de verdade para estilos do footer
 *
 * Usa recipes globais compartilhados para transitions e estados.
 * Fluxo: Tokens → Semantic Tokens → Shared Recipes → Component Recipe → Composable → Componente
 */
export interface FooterRecipeReturn {
  footer: string[];
  container: string[];
  content: string[];
  sections: string[];
  section: string[];
  sectionTitle: string[];
  links: string[];
  link: string[];
  linkIcon: string[];
  custom: string[];
  bottom: string[];
  bottomContent: string[];
  copyright: string[];
  copyrightText: string[];
  social: string[];
  socialLink: string[];
  backToTop: string[];
}

export function footerRecipe(): FooterRecipeReturn {
  // Footer base usando tokens semânticos
  const footer = [
    "bg-[var(--color-bg-surface-elevated)]",
    "border-t",
    "border-[var(--color-border-subtle)]",
    "w-full",
    "mt-auto",
  ];

  // Container usando tokens semânticos
  const container = [
    "max-w-[1280px]",
    "mx-auto",
    "px-[var(--spacing-4)]",
  ];

  // Content usando tokens
  const content = [
    "pt-[var(--spacing-4)]",
    "pb-[var(--spacing-4)]",
  ];

  // Sections grid usando tokens
  const sections = [
    "grid",
    "grid-cols-[repeat(auto-fit,minmax(200px,1fr))]",
    "gap-[var(--spacing-4)]",
    "mb-[var(--spacing-4)]",
  ];

  // Section usando tokens
  const section = [
    "flex",
    "flex-col",
    "gap-[var(--spacing-3)]",
  ];

  // Section title usando tokens
  const sectionTitle = [
    "text-[var(--color-fg-strong)]",
    "text-[var(--text-sm)]",
    "font-[var(--font-weight-semibold)]",
    "m-0",
    "leading-[var(--line-height-tight)]",
  ];

  // Links list usando tokens
  const links = [
    "list-none",
    "p-0",
    "m-0",
    "flex",
    "flex-col",
    "gap-[var(--spacing-2)]",
  ];

  // Link usando tokens e recipes
  const link = [
    "inline-flex",
    "items-center",
    "gap-[var(--spacing-2)]",
    "text-[var(--color-fg-secondary)]",
    "text-[var(--text-sm)]",
    "no-underline",
    "bg-transparent",
    "border-0",
    "p-[var(--spacing-1_5)]",
    "py-[var(--spacing-1_5)]",
    "px-0",
    "cursor-pointer",
    ...transitionBase(),
    "text-left",
    "rounded-[var(--radius-md)]",
    "hover:text-[var(--color-fg-strong)]",
    ...focusRing("primary", 2),
  ];

  // Link icon usando tokens
  const linkIcon = [
    "flex-shrink-0",
    "text-[var(--color-fg-secondary)]",
  ];

  // Custom content usando tokens
  const custom = [
    "mt-[var(--spacing-4)]",
  ];

  // Bottom usando tokens
  const bottom = [
    "border-t",
    "border-[var(--color-border-subtle)]",
    "pt-[var(--spacing-3)]",
    "pb-[var(--spacing-3)]",
    "flex",
    "items-center",
    "justify-between",
    "gap-[var(--spacing-4)]",
    "flex-wrap",
  ];

  // Bottom content usando tokens
  const bottomContent = [
    "flex",
    "items-center",
    "justify-between",
    "gap-[var(--spacing-4)]",
    "flex-1",
    "flex-wrap",
  ];

  // Copyright usando tokens
  const copyright = [
    "flex-1",
    "min-w-[200px]",
  ];

  // Copyright text usando tokens
  const copyrightText = [
    "text-[var(--color-fg-secondary)]",
    "text-[var(--text-xs)]",
    "m-0",
    "leading-[var(--line-height-normal)]",
  ];

  // Social usando tokens
  const social = [
    "flex",
    "items-center",
    "gap-[var(--spacing-3)]",
  ];

  // Social link usando tokens
  const socialLink = [
    "inline-flex",
    "items-center",
    "justify-center",
    "w-8",
    "h-8",
    "text-[var(--color-fg-secondary)]",
    "rounded-[var(--radius-md)]",
    ...transitionBase(),
    "no-underline",
    "hover:text-[var(--color-fg-strong)]",
    "hover:bg-[var(--color-bg-hover)]",
    ...focusRing("primary", 2),
  ];

  // Back to top usando tokens
  const backToTop = [
    "inline-flex",
    "items-center",
    "justify-center",
    "w-10",
    "h-10",
    "text-[var(--color-fg-secondary)]",
    "bg-[var(--color-bg-subtle)]",
    "border",
    "border-[var(--color-border-subtle)]",
    "rounded-[var(--radius-md)]",
    "cursor-pointer",
    ...transitionBase(),
    "flex-shrink-0",
    "hover:text-[var(--color-fg-strong)]",
    "hover:bg-[var(--color-bg-hover)]",
    "hover:border-[var(--color-border-strong)]",
    "hover:-translate-y-0.5",
    "hover:shadow-[var(--shadow-sm)]",
    "hover:shadow-sm",
    ...focusRing("primary", 2),
    "active:translate-y-0",
  ];

  return {
    footer,
    container,
    content,
    sections,
    section,
    sectionTitle,
    links,
    link,
    linkIcon,
    custom,
    bottom,
    bottomContent,
    copyright,
    copyrightText,
    social,
    socialLink,
    backToTop,
  };
}

