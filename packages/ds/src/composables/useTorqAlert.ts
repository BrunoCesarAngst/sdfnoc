import { type ComputedRef, computed } from "vue";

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
  emit: (event: string, ...args: unknown[]) => void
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

  // Classes semânticas para o alerta (cores vêm de CSS vars)
  const alertClasses = computed(() => {
    const variant = props.variant || "info";
    return [
      "torq-alert",
      `torq-alert--${variant}`,
    ];
  });

  // Classes para o ícone (cor vem de CSS vars)
  const iconClasses = computed(() => {
    const variant = props.variant || "info";
    return `torq-alert__icon torq-alert__icon--${variant}`;
  });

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
  };
}

