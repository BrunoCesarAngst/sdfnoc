/**
 * Component Tokens Bridge - Ponte entre tokens semânticos de componentes e classes Tailwind
 *
 * Este arquivo fornece funções helper para usar tokens semânticos de componentes
 * via sintaxe Tailwind v4 [style--property:var(--token)]
 *
 * Fluxo correto:
 * Tokens Primitivos → Tokens Semânticos → Tokens Semânticos de Componentes → Recipes → Composables → Componentes
 */

/**
 * Helper para forçar tipo string e evitar inferência restritiva do TypeScript
 */
function asString(value: string): string {
  return value;
}

/**
 * Retorna classe Tailwind que usa token semântico de componente
 * @param component - Nome do componente (ex: "button", "chip")
 * @param variant - Variante (ex: "primary", "success")
 * @param property - Propriedade completa (ex: "bg", "bg-hover", "bg-active", "text", "border", "ring", "shadow", "shadow-hover")
 */
export function useComponentToken(component: string, variant: string, property: string): string {
  // Força o tipo para aceitar qualquer string, evitando inferência restritiva do TypeScript
  const prop = asString(property);
  // Mapeia propriedades para propriedades CSS correspondentes
  const propertyMap: Record<string, string> = {
    bg: "background-color",
    "bg-hover": "background-color",
    "bg-active": "background-color",
    text: "color",
    "text-active": "color",
    border: "border-color",
    "border-focus": "border-color",
    ring: "--tw-ring-color",
    shadow: "box-shadow",
    "shadow-hover": "box-shadow",
  };

  // Determina propriedade CSS baseada no tipo de propriedade
  // Se começa com "bg", usa background-color; se "text", usa color; etc
  let cssProperty = "background-color"; // padrão
  if (prop.startsWith("bg")) {
    cssProperty = "background-color";
  } else if (prop.startsWith("text")) {
    cssProperty = "color";
  } else if (prop.startsWith("border")) {
    cssProperty = "border-color";
  } else if (prop.startsWith("ring")) {
    cssProperty = "--tw-ring-color";
  } else if (prop.startsWith("shadow")) {
    cssProperty = "box-shadow";
  } else {
    cssProperty = propertyMap[prop] || "background-color";
  }

  const tokenName = `--${component}-${variant}-${prop}`;

  // Tailwind v4 suporta [style--property:value] para CSS custom properties
  // Nota: Para propriedades CSS customizadas como --tw-ring-color, não precisa do prefixo "style--"
  if (cssProperty.startsWith("--")) {
    return `[${cssProperty}:var(${tokenName})]`;
  }
  return `[style--${cssProperty}:var(${tokenName})]`;
}

/**
 * Retorna classes para usar tokens semânticos de componente Button
 */
export function useButtonTokens(
  variant: "primary" | "secondary" | "ghost" | "danger" | "success" | "warning" | "info",
) {
  return {
    bg: useComponentToken("button", variant, "bg"),
    bgHover: `hover:${useComponentToken("button", variant, "bg-hover")}`,
    bgActive: `active:${useComponentToken("button", variant, "bg-active")}`,
    text: useComponentToken("button", variant, "text"),
    focusRing: useComponentToken("button", variant, "ring"),
    shadow: useComponentToken("button", "primary", "shadow"),
    shadowHover: `hover:${useComponentToken("button", "primary", "shadow-hover")}`,
  };
}

/**
 * Retorna classes para usar tokens semânticos de componente Chip
 */
export function useChipTokens(
  variant: "default" | "primary" | "success" | "warning" | "danger" | "info",
) {
  return {
    bg: useComponentToken("chip", variant, "bg"),
    bgHover: `hover:${useComponentToken("chip", variant, "bg-hover")}`,
    bgActive: `active:${useComponentToken("chip", variant, "bg-active")}`,
    text: useComponentToken("chip", variant, "text"),
    textActive: useComponentToken("chip", variant, "text-active"),
    focusRing: useComponentToken("chip", variant, "ring"),
  };
}

/**
 * Retorna classes para usar tokens semânticos de componente Input
 */
export function useInputTokens(variant: "default" | "success" | "warning" | "error") {
  return {
    bg: useComponentToken("input", variant, "bg"),
    border: useComponentToken("input", variant, "border"),
    borderFocus: `focus:${useComponentToken("input", variant, "border-focus")}`,
    text: useComponentToken("input", variant, "text"),
    focusRing: useComponentToken("input", variant, "ring"),
  };
}

/**
 * Retorna classes para usar tokens de tamanho de componente
 */
export function useComponentSizeTokens(
  component: "button" | "chip" | "input",
  size: "sm" | "md" | "lg",
  property: "padding-x" | "padding-y" | "text" | "min-height" | "height",
): string {
  const propertyMap: Record<typeof property, string> = {
    "padding-x": "padding-left padding-right",
    "padding-y": "padding-top padding-bottom",
    text: "font-size",
    "min-height": "min-height",
    height: "height",
  };

  const tokenName = `--${component}-size-${size}-${property}`;

  // Para padding-x e padding-y, precisamos de múltiplas propriedades
  if (property === "padding-x") {
    return `[style--padding-left:var(${tokenName})] [style--padding-right:var(${tokenName})]`;
  }
  if (property === "padding-y") {
    return `[style--padding-top:var(${tokenName})] [style--padding-bottom:var(${tokenName})]`;
  }

  // Para outras propriedades, uma única propriedade CSS
  const cssProperty = propertyMap[property];
  return `[style--${cssProperty}:var(${tokenName})]`;
}

/**
 * Retorna classes para usar tokens base de componente
 */
export function useComponentBaseTokens(
  component: "button" | "chip" | "input",
  property: "radius" | "font-weight" | "transition",
): string {
  const propertyMap: Record<typeof property, string> = {
    radius: "border-radius",
    "font-weight": "font-weight",
    transition: "transition",
  };

  const cssProperty = propertyMap[property];
  const tokenName = `--${component}-base-${property}`;

  return `[style--${cssProperty}:var(${tokenName})]`;
}
