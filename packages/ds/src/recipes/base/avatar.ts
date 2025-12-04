/**
 * Avatar Recipe - Ponto único de verdade para estilos do avatar
 */
export type AvatarSize = "sm" | "md" | "lg" | "xl";

export interface AvatarRecipeReturn {
  avatar: string[];
  container: string[];
  image: string[];
  initials: string[];
}

export function avatarRecipe(size: AvatarSize = "md"): AvatarRecipeReturn {
  const base = [
    "inline-flex",
    "items-center",
    "justify-center",
    "rounded-full", // usa --avatar-base-radius
    "overflow-hidden",
  ];

  const sizes: Record<AvatarSize, string[]> = {
    sm: [
      "w-8", // usa --avatar-size-sm
      "h-8",
      "text-xs", // usa --avatar-size-sm-text
    ],
    md: [
      "w-10", // usa --avatar-size-md
      "h-10",
      "text-sm", // usa --avatar-size-md-text
    ],
    lg: [
      "w-12", // usa --avatar-size-lg
      "h-12",
      "text-base", // usa --avatar-size-lg-text
    ],
    xl: [
      "w-16", // usa --avatar-size-xl
      "h-16",
      "text-lg", // usa --avatar-size-xl-text
    ],
  };

  const container = ["overflow-hidden"];

  const image = ["w-full", "h-full", "object-cover"];

  const initials = ["font-semibold", "uppercase"];

  return {
    avatar: [...base, ...sizes[size]],
    container,
    image,
    initials,
  };
}
