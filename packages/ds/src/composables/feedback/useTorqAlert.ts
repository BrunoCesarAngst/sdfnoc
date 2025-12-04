import { type ComputedRef, computed } from "vue";
import { alertRecipe } from "@/recipes/feedback/alert";

export interface UseTorqAlertProps {
  variant?: "info" | "success" | "warning" | "error";
  closable?: boolean;
}

export interface UseTorqAlertEmits {
  (e: "close"): void;
}

export interface UseTorqAlertReturn {
  alertClasses: ComputedRef<string[]>;
  iconClasses: ComputedRef<string>;
  icon: ComputedRef<string>;
  role: ComputedRef<"alert" | "status">;
  ariaLive: ComputedRef<"assertive" | "polite">;
  handleClose: () => void;
  recipe: ComputedRef<ReturnType<typeof alertRecipe>>;
}

/**
 * Composable para gerenciar a lógica do componente TorqAlert
 *
 * Fornece classes CSS, ícones, atributos de acessibilidade e handlers
 * baseados na variante do alerta.
 *
 * @example
 * ```vue
 * <script setup>
 * import { useTorqAlert } from '@torq/ds';
 *
 * const props = defineProps({
 *   variant: { type: String, default: 'info' },
 *   closable: { type: Boolean, default: false }
 * });
 *
 * const emit = defineEmits(['close']);
 *
 * const { alertClasses, iconClasses, icon, role, ariaLive, handleClose } = useTorqAlert(props, emit);
 * </script>
 * ```
 */
export function useTorqAlert(
  props: UseTorqAlertProps,
  emit: (event: string, ...args: unknown[]) => void,
): UseTorqAlertReturn {
  // Mapeamento de ícones por variante
  const variantIcons = {
    info: "mdi:information",
    success: "mdi:check-circle",
    warning: "mdi:alert",
    error: "mdi:alert-circle",
  } as const;

  // Ícone baseado na variante
  const icon = computed(() => variantIcons[props.variant || "info"]);

  // Classes CSS geradas pelo recipe (ponto único de verdade)
  const recipe = computed(() => alertRecipe(props.variant || "info"));

  const alertClasses = computed(() => recipe.value.container);

  // Classes para o ícone
  const iconClasses = computed(() => recipe.value.icon.join(" "));

  // Atributos de acessibilidade
  const role = computed<"alert" | "status">(() => {
    const variant = props.variant || "info";
    return variant === "error" || variant === "warning" ? "alert" : "status";
  });

  const ariaLive = computed<"assertive" | "polite">(() => {
    const variant = props.variant || "info";
    return variant === "error" || variant === "warning" ? "assertive" : "polite";
  });

  // Handler para fechar o alerta
  function handleClose(): void {
    emit("close");
  }

  return {
    alertClasses,
    iconClasses,
    icon,
    role,
    ariaLive,
    handleClose,
    recipe,
  };
}
