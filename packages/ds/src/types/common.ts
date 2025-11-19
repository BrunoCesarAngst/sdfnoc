/**
 * Tipos comuns compartilhados entre componentes e composables
 * Tipos base que são reutilizados em múltiplos lugares
 */

/**
 * Variantes comuns de componentes
 */
export type Variant = "primary" | "secondary" | "danger" | "success" | "warning" | "info" | "ghost";

/**
 * Tamanhos comuns de componentes
 */
export type Size = "sm" | "md" | "lg";

/**
 * Estados comuns de componentes
 */
export type ComponentState = "default" | "hover" | "active" | "disabled" | "loading";

/**
 * Posições comuns
 */
export type Position =
  | "top"
  | "bottom"
  | "left"
  | "right"
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right";

/**
 * Orientação comum
 */
export type Orientation = "horizontal" | "vertical";

/**
 * Tipo genérico de objeto
 */
export type AnyObject = Record<string, unknown>;

/**
 * Função de callback genérica
 */
export type Callback<T = void> = (value: T) => void;

/**
 * Função de callback assíncrona
 */
export type AsyncCallback<T = void> = (value: T) => Promise<void>;

/**
 * Tipo para eventos de formulário
 */
export type FormEvent = Event | FocusEvent | MouseEvent | KeyboardEvent;
