<script setup lang="ts">
import { inject, computed } from "vue";
import {
  useTorqTimelineItem,
  type UseTorqTimelineItemProps,
} from "../composables/useTorqTimelineItem";
import TorqIcon from "./TorqIcon.vue";

defineOptions({
  name: "TorqTimelineItem",
});

interface Props extends UseTorqTimelineItemProps {
  /** Título do item */
  title?: string;
  /** Descrição do item */
  description?: string;
  /** Data/hora do item */
  date?: string;
  /** Se é o último item */
  isLast?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  variant: "default",
  size: "md",
  isLast: false,
  position: undefined,
  title: undefined,
  description: undefined,
  date: undefined,
  icon: undefined,
});

// injetar contexto do Timeline
const timelineContext = inject<{
  variant?: string;
  position?: string;
  showConnector?: boolean;
}>("timelineContext");

// calcular posição baseada no contexto
const computedPosition = computed(() => {
  if (props.position) return props.position;
  if (timelineContext?.position === "alternate") {
    // Alternar entre left e right baseado no índice (será calculado pelo pai)
    return "left";
  }
  return timelineContext?.position === "right" ? "right" : "left";
});

// lógica headless
const state = useTorqTimelineItem({
  ...props,
  position: computedPosition.value as "left" | "right",
});
</script>

<template>
  <div
    :class="state.itemClasses.value"
    :style="isLast && !timelineContext?.showConnector ? { marginBottom: 0 } : undefined"
    data-testid="torq-timeline-item"
  >
    <!-- Marcador -->
    <div
      :class="state.markerClasses.value"
      :style="{
        marginLeft: computedPosition === 'left' ? '-2px' : undefined,
        marginRight: computedPosition === 'right' ? '-2px' : undefined,
      }"
      data-testid="torq-timeline-item-marker"
    >
      <slot name="marker">
        <TorqIcon
          v-if="icon"
          :icon="icon"
          :size="state.markerSize.value"
          class="text-white dark:text-gray-100"
        />
      </slot>
    </div>

    <!-- Conteúdo -->
    <div :class="state.contentClasses.value" data-testid="torq-timeline-item-content">
      <!-- Título -->
      <div
        v-if="title || $slots.title"
        class="font-semibold text-gray-900 dark:text-gray-100 mb-1"
        data-testid="torq-timeline-item-title"
      >
        <slot name="title">
          {{ title }}
        </slot>
      </div>

      <!-- Descrição -->
      <div
        v-if="description || $slots.description"
        class="text-sm text-gray-600 dark:text-gray-400 mb-2"
        data-testid="torq-timeline-item-description"
      >
        <slot name="description">
          {{ description }}
        </slot>
      </div>

      <!-- Data -->
      <div
        v-if="date || $slots.date"
        class="text-xs text-gray-500 dark:text-gray-500"
        data-testid="torq-timeline-item-date"
      >
        <slot name="date">
          {{ date }}
        </slot>
      </div>

      <!-- Conteúdo customizado -->
      <div v-if="$slots.default" class="mt-2">
        <slot />
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Estilos são aplicados via classes Tailwind */
</style>
