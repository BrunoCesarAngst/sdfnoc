<script setup lang="ts">
import { computed } from "vue";
import { useI18n } from "@/i18n";
import TorqBtn from "@/components/base/TorqBtn.vue";
import TorqIcon from "@/components/base/TorqIcon.vue";

defineOptions({
  name: "TorqToolbarButton",
});

export interface TorqToolbarButtonProps {
  /** Se o botão está habilitado */
  habilitado?: boolean;
  /** Se o botão deve ser mostrado */
  mostrar?: boolean;
  /** Texto do tooltip (chave de tradução i18n) */
  text?: string;
  /** Ícone MDI */
  icon?: string;
  /** Cor do ícone (variante do botão ou cor customizada) */
  color?: "primary" | "secondary" | "ghost" | "danger" | "success" | "warning" | "info" | string;
  /** Tamanho do botão */
  size?: "sm" | "md" | "lg";
  /** Variante do botão */
  variant?: "primary" | "secondary" | "ghost" | "danger" | "success" | "warning" | "info";
}

const props = withDefaults(defineProps<TorqToolbarButtonProps>(), {
  habilitado: true,
  mostrar: true,
  text: "",
  icon: "mdi:plus-box",
  color: "secondary",
  size: "sm",
  variant: "ghost",
});

const emit = defineEmits<{
  (e: "click", event: MouseEvent): void;
}>();

const { t } = useI18n();

// Tooltip traduzido
const tooltipText = computed(() => {
  if (!props.text) return "";
  return t(props.text as any);
});

// Variante baseada na cor se não especificada
const computedVariant = computed(() => {
  if (props.variant !== "ghost") return props.variant;

  // Se color é uma variante válida, usa ela
  const validVariants = ["primary", "secondary", "ghost", "danger", "success", "warning", "info"];
  if (validVariants.includes(props.color)) {
    return props.color as typeof props.variant;
  }

  return "ghost";
});

// Cor do ícone (se color não for uma variante válida, usa como cor CSS)
const iconColor = computed(() => {
  const validVariants = ["primary", "secondary", "ghost", "danger", "success", "warning", "info"];
  if (!validVariants.includes(props.color)) {
    return props.color; // Cor customizada
  }
  return undefined; // Usa cor padrão da variante
});

function handleClick(event: MouseEvent): void {
  if (!props.habilitado) return;
  emit("click", event);
}
</script>

<template>
  <div
    v-if="mostrar"
    class="torq-toolbar-button-wrapper"
    :class="{ 'has-tooltip': tooltipText }"
    :data-tooltip="tooltipText"
  >
    <TorqBtn
      :variant="computedVariant"
      :size="size"
      :disabled="!habilitado"
      :aria-label="tooltipText || undefined"
      class="torq-toolbar-button"
      data-testid="torq-toolbar-button"
      @click="handleClick"
    >
      <TorqIcon
        :icon="icon"
        :size="20"
        :color="iconColor"
      />
    </TorqBtn>
  </div>
</template>

<style scoped>
.torq-toolbar-button-wrapper {
  position: relative;
  display: inline-flex;
  margin: 0.25rem;
}

.torq-toolbar-button {
  margin: 0;
}

/* Tooltip CSS puro */
.torq-toolbar-button-wrapper.has-tooltip::before,
.torq-toolbar-button-wrapper.has-tooltip::after {
  position: absolute;
  z-index: 50;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.2s;
  white-space: nowrap;
}

.torq-toolbar-button-wrapper.has-tooltip::before {
  content: attr(data-tooltip);
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%);
  margin-bottom: 0.5rem;
  padding: 0.375rem 0.75rem;
  font-size: 0.875rem;
  color: white;
  background-color: rgb(17 24 39);
  border-radius: 0.5rem;
  box-shadow:
    0 10px 15px -3px rgba(0, 0, 0, 0.1),
    0 4px 6px -2px rgba(0, 0, 0, 0.05);
}

.dark .torq-toolbar-button-wrapper.has-tooltip::before {
  background-color: rgb(31 41 55);
}

.torq-toolbar-button-wrapper.has-tooltip::after {
  content: "";
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%);
  margin-bottom: 0.25rem;
  width: 0;
  height: 0;
  border-width: 4px;
  border-style: solid;
  border-color: transparent;
  border-top-color: rgb(17 24 39);
}

.dark .torq-toolbar-button-wrapper.has-tooltip::after {
  border-top-color: rgb(31 41 55);
}

.torq-toolbar-button-wrapper.has-tooltip:hover::before,
.torq-toolbar-button-wrapper.has-tooltip:hover::after {
  opacity: 1;
}

/* Tooltip para elementos desabilitados também */
.torq-toolbar-button-wrapper.has-tooltip:has(:disabled):hover::before,
.torq-toolbar-button-wrapper.has-tooltip:has(:disabled):hover::after {
  opacity: 1;
}
</style>
