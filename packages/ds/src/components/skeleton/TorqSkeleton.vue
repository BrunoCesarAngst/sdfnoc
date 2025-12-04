<script setup lang="ts">
import { useTorqSkeleton, type UseTorqSkeletonProps } from "@/composables/skeleton/useTorqSkeleton";

defineOptions({
  name: "TorqSkeleton",
});

const props = withDefaults(defineProps<UseTorqSkeletonProps>(), {
  loading: true,
  count: 1,
  shape: "rectangle",
  size: "md",
  tag: "div",
});

defineSlots<{
  default?: () => unknown;
}>();

// Composable que gerencia toda a lógica
const state = useTorqSkeleton(props);
</script>

<template>
  <!-- Modo loading: renderiza skeleton(s) -->
  <div
    v-if="state.isLoading.value"
    :class="state.recipe.value.container"
    aria-busy="true"
    aria-live="polite"
    role="status"
  >
    <component
      :is="props.tag"
      v-for="idx in state.itemCount.value"
      :key="idx"
      :class="state.classes.value"
    >
      <span class="sr-only">Carregando...</span>
    </component>
  </div>

  <!-- Modo normal: renderiza conteúdo do slot -->
  <slot v-else />
</template>

<style scoped>
/* Classe para leitores de tela - acessibilidade */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

/* Respeitar preferência de movimento reduzido (acessibilidade) */
@media (prefers-reduced-motion: reduce) {
  .animate-pulse {
    animation: none;
    opacity: 0.7;
  }
}
</style>
