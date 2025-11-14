<script setup lang="ts">
import OpportunityStatusDot from "./OpportunityStatusDot.vue";

defineOptions({
  name: "OpportunityStatusLegend",
});

interface Props {
  compact?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  compact: false,
});

const legendItems = [
  { color: "green" as const, label: "Agendada para hoje" },
  { color: "yellow" as const, label: "Sem tarefa agendada" },
  { color: "red" as const, label: "Tarefa atrasada" },
  { color: "blue" as const, label: "Tarefa no futuro" },
];
</script>

<template>
  <div
    :class="[
      'flex items-center gap-4 flex-wrap',
      compact ? 'text-xs' : '',
    ]"
    data-testid="opportunity-status-legend"
  >
    <div
      v-for="item in legendItems"
      :key="item.color"
      class="flex items-center gap-2"
    >
      <OpportunityStatusDot :color="item.color" :size="compact ? 'sm' : 'md'" />
      <span :class="compact ? 'text-xs text-fg-secondary' : 'text-sm text-fg'">
        {{ item.label }}
      </span>
    </div>
  </div>
</template>

