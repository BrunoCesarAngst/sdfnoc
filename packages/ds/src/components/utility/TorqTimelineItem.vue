<script setup lang="ts">
import { computed, inject, useSlots } from "vue";
import {
  useTorqTimelineItem,
  type UseTorqTimelineItemProps,
} from "@/composables/utility/useTorqTimelineItem";
import TorqIcon from "@/components/base/TorqIcon.vue";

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

const slots = useSlots();
</script>

<template>
  <div
    :class="[
      state.itemClasses.value,
      isLast && !timelineContext?.showConnector ? 'torq-timeline-item-last' : '',
    ]"
    data-testid="torq-timeline-item"
  >
    <!-- Marcador -->
    <div
      :class="[
        state.markerClasses.value,
        computedPosition === 'left' ? 'torq-timeline-marker-left' : '',
        computedPosition === 'right' ? 'torq-timeline-marker-right' : '',
      ]"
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
    <div
      :class="state.contentClasses.value"
      data-testid="torq-timeline-item-content"
    >
      <!-- Título -->
      <div
        v-if="title || slots.title"
        class="mb-1 font-semibold text-gray-900 dark:text-gray-100"
        data-testid="torq-timeline-item-title"
      >
        <slot name="title">
          {{ title }}
        </slot>
      </div>

      <!-- Descrição -->
      <div
        v-if="description || slots.description"
        class="mb-2 text-sm text-gray-600 dark:text-gray-400"
        data-testid="torq-timeline-item-description"
      >
        <slot name="description">
          {{ description }}
        </slot>
      </div>

      <!-- Data -->
      <div
        v-if="date || slots.date"
        class="text-xs text-gray-500 dark:text-gray-500"
        data-testid="torq-timeline-item-date"
      >
        <slot name="date">
          {{ date }}
        </slot>
      </div>

      <!-- Conteúdo customizado -->
      <div
        v-if="slots.default"
        class="mt-2"
      >
        <slot />
      </div>
    </div>
  </div>
</template>

<style scoped>
.torq-timeline-item-last {
  margin-bottom: 0;
}

.torq-timeline-marker-left {
  margin-left: -2px;
}

.torq-timeline-marker-right {
  margin-right: -2px;
}
</style>
