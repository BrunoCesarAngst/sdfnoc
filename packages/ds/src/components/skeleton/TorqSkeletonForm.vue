<script setup lang="ts">
import { computed } from "vue";
import { skeletonInputRecipe } from "@/recipes/skeleton/skeleton";

defineOptions({
  name: "TorqSkeletonForm",
});

const props = withDefaults(
  defineProps<{
    /** Número de campos do formulário */
    fields?: number;
    /** Número de colunas do grid (1 ou 2) */
    columns?: 1 | 2;
    /** Se todos os campos têm label */
    withLabels?: boolean;
    /** Se está em loading */
    loading?: boolean;
  }>(),
  {
    fields: 4,
    columns: 1,
    withLabels: true,
    loading: true,
  },
);

defineSlots<{
  default?: () => unknown;
}>();

// Classes CSS geradas pelo recipe
const recipe = computed(() => skeletonInputRecipe(props.withLabels, false));

// Classes de grid baseadas em colunas
const gridClasses = computed(() => {
  return props.columns === 2 ? "grid gap-4 md:grid-cols-2" : "space-y-4";
});
</script>

<template>
  <!-- Modo loading: renderiza skeleton de formulário -->
  <div
    v-if="props.loading"
    :class="gridClasses"
    role="status"
    aria-busy="true"
    aria-live="polite"
  >
    <div
      v-for="idx in props.fields"
      :key="idx"
      :class="recipe.container"
    >
      <!-- Label -->
      <div
        v-if="props.withLabels"
        :class="recipe.label"
      />

      <!-- Input field -->
      <div :class="recipe.input" />
    </div>

    <span class="sr-only">Carregando formulário...</span>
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
