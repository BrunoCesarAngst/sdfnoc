/**
 * JSON Editor Recipe - Ponto único de verdade para estilos do JSON editor
 */
export interface JsonEditorRecipeReturn {
  textarea: string[];
  lineNumbers: string[];
  wrapper: string[];
}

export function jsonEditorRecipe(
  hasError: boolean = false,
  readonly: boolean = false,
  disabled: boolean = false,
  wrapLines: boolean = false,
): JsonEditorRecipeReturn {
  const textareaBase = [
    "block",
    "w-full",
    "resize-none",
    "bg-bg",
    "text-sm",
    "text-fg",
    "leading-6",
    "font-mono",
    "outline-none",
    "focus:outline-none",
    "focus:ring-0",
  ];

  const textareaWrap = wrapLines ? ["whitespace-pre-wrap"] : ["whitespace-pre"];

  const textareaStates =
    readonly || disabled ? ["bg-bg-secondary", "text-fg-secondary", "cursor-not-allowed"] : [];

  const lineNumbers = [
    "hidden",
    "md:flex",
    "flex-col",
    "items-end",
    "px-3",
    "py-3",
    "w-14",
    "select-none",
    "text-xs",
    "text-fg-tertiary",
    "border-r",
    "border-border",
    "bg-bg-secondary",
  ];

  const wrapperBase = [
    "relative",
    "flex",
    "border",
    "border-border",
    "rounded-xl",
    "overflow-hidden",
    "bg-surface",
  ];

  const wrapperStates = hasError
    ? ["ring-2", "ring-danger-300", "border-danger-400"]
    : ["focus-within:ring-2", "focus-within:ring-primary-300"];

  return {
    textarea: [...textareaBase, ...textareaWrap, ...textareaStates],
    lineNumbers,
    wrapper: [...wrapperBase, ...wrapperStates],
  };
}
