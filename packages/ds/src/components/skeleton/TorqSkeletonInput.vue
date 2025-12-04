<script setup lang="ts">
import { computed } from "vue";
import { skeletonInputRecipe } from "@/recipes/skeleton/skeleton";

defineOptions({
  name: "TorqSkeletonInput",
});

const props = withDefaults(
  defineProps<{
    /** Se deve mostrar skeleton de label */
    withLabel?: boolean;
    /** Se deve mostrar skeleton de hint */
    withHint?: boolean;
    /** Se está em loading */
    loading?: boolean;
  }>(),
  {
    withLabel: true,
    withHint: false,
    loading: true,
  },
);

defineSlots<{
  default?: () => unknown;
}>();

// Classes CSS geradas pelo recipe
const recipe = computed(() => skeletonInputRecipe(props.withLabel, props.withHint));
</script>

<template>
  <!-- Modo loading: renderiza skeleton de input -->
  <div
    v-if="props.loading"
    :class="recipe.container"
    role="status"
    aria-busy="true"
    aria-live="polite"
  >
    <!-- Label -->
    <div
      v-if="props.withLabel"
      :class="recipe.label"
    />

    <!-- Input field -->
    <div :class="recipe.input" />

    <!-- Hint -->
    <div
      v-if="props.withHint"
      :class="recipe.hint"
    />

    <span class="sr-only">Carregando campo...</span>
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
