<script setup lang="ts">
import { inject, computed, ref, watch, onMounted, nextTick } from "vue";
import type { UseTorqSplitterReturn } from "../composables/useTorqSplitter";
import type { UseTorqSplitterProps } from "../composables/useTorqSplitter";

defineOptions({
  name: "TorqSplitterPanel",
});

interface Props {
  /** ID único do painel */
  id: string | number;
  /** Tamanho inicial (em porcentagem ou pixels) */
  size?: number | string;
  /** Tamanho mínimo (em porcentagem ou pixels) */
  minSize?: number | string;
  /** Tamanho máximo (em porcentagem ou pixels) */
  maxSize?: number | string;
  /** Se o painel pode ser redimensionado */
  resizable?: boolean;
  /** Se o painel está colapsado */
  collapsed?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  size: undefined,
  minSize: undefined,
  maxSize: undefined,
  resizable: true,
  collapsed: false,
});

const emit = defineEmits<{
  (e: "resize", size: number): void;
}>();

// Injetar estado do splitter pai
const splitterState = inject<UseTorqSplitterReturn | undefined>("splitterState");
const splitterProps = inject<UseTorqSplitterProps | undefined>("splitterProps");

const panelRef = ref<HTMLElement | null>(null);
const gutterRef = ref<HTMLElement | null>(null);

const isHorizontal = computed(() => splitterProps?.orientation === "horizontal");

const panelSize = computed(() => {
  if (props.collapsed) return 0;
  return splitterState?.panelSizes.value.get(props.id) || 0;
});

const panelStyle = computed(() => {
  const size = panelSize.value;
  const sizeValue = size > 0 ? `${size}px` : "0px";

  return {
    [isHorizontal.value ? "width" : "height"]: sizeValue,
    [isHorizontal.value ? "minWidth" : "minHeight"]: sizeValue,
    [isHorizontal.value ? "maxWidth" : "maxHeight"]: sizeValue,
    flexShrink: 0,
    flexGrow: 0,
    overflow: "auto",
  };
});

const gutterClasses = computed(() => {
  const base = [
    "flex-shrink-0",
    "bg-gray-200",
    "dark:bg-gray-700",
    "hover:bg-gray-300",
    "dark:hover:bg-gray-600",
    "transition-colors",
    "duration-200",
    "relative",
    "cursor-col-resize",
  ];

  if (isHorizontal.value) {
    return [...base, "w-2", "cursor-col-resize"];
  } else {
    return [...base, "h-2", "cursor-row-resize"];
  }
});

const gutterHandleClasses = computed(() => {
  const base = [
    "absolute",
    "inset-0",
    "flex",
    "items-center",
    "justify-center",
    "opacity-0",
    "hover:opacity-100",
    "transition-opacity",
    "duration-200",
  ];

  return base;
});

const handleGutterMouseDown = (event: MouseEvent | globalThis.TouchEvent): void => {
  if (!props.resizable || !splitterState) return;
  splitterState.startResize(props.id, event);
};

// Registrar painel no splitter
onMounted(() => {
  if (splitterProps?.panels && !splitterProps.panels.find((p) => p.id === props.id)) {
    // Painel não está na lista, adicionar dinamicamente
    nextTick(() => {
      if (splitterState) {
        const container = splitterState.containerRef.value;
        if (container) {
          const containerSize = isHorizontal.value ? container.clientWidth : container.clientHeight;
          const defaultSize = containerSize / 2; // Dividir igualmente se não especificado
          splitterState.panelSizes.value.set(
            props.id,
            props.size
              ? typeof props.size === "string" && props.size.endsWith("%")
                ? (parseFloat(props.size) / 100) * containerSize
                : typeof props.size === "number"
                  ? props.size
                  : parseFloat(props.size)
              : defaultSize
          );
        }
      }
    });
  }
});

watch(
  () => panelSize.value,
  (newSize) => {
    emit("resize", newSize);
  }
);
</script>

<template>
  <!-- Panel -->
  <div
    v-if="!collapsed || panelSize > 0"
    ref="panelRef"
    :style="panelStyle"
    class="overflow-auto bg-white dark:bg-gray-900"
    data-testid="torq-splitter-panel"
    :data-panel-id="id"
  >
    <slot />
  </div>

  <!-- Gutter (barra divisória) - aparece após o painel se não for o último -->
  <div
    v-if="resizable && !collapsed && $slots.default"
    ref="gutterRef"
    :class="gutterClasses"
    :style="{
      [isHorizontal ? 'width' : 'height']: `${splitterProps?.gutterSize || 8}px`,
    }"
    data-testid="torq-splitter-gutter"
    role="separator"
    :aria-orientation="isHorizontal ? 'vertical' : 'horizontal'"
    :aria-label="`Redimensionar painel ${id}`"
    tabindex="0"
    @mousedown="handleGutterMouseDown"
    @touchstart="handleGutterMouseDown"
    @keydown.enter.prevent="handleGutterMouseDown"
    @keydown.space.prevent="handleGutterMouseDown"
  >
    <div :class="gutterHandleClasses">
      <div
        :class="[
          'bg-gray-400',
          'dark:bg-gray-500',
          'rounded-full',
          isHorizontal ? 'w-1 h-8' : 'h-1 w-8',
        ]"
      ></div>
    </div>
  </div>
</template>

<style scoped>
/* Estilos são aplicados via classes Tailwind */
</style>
