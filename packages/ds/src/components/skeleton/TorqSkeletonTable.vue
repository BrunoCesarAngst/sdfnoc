<script setup lang="ts">
import { computed } from "vue";
import { skeletonTableRecipe } from "@/recipes/skeleton/skeleton";

defineOptions({
  name: "TorqSkeletonTable",
});

const props = withDefaults(
  defineProps<{
    /** Número de linhas */
    rows?: number;
    /** Número de colunas */
    columns?: number;
    /** Modo denso (linhas menores) */
    dense?: boolean;
    /** Se está em loading */
    loading?: boolean;
  }>(),
  {
    rows: 5,
    columns: 4,
    dense: false,
    loading: true,
  },
);

defineSlots<{
  default?: () => unknown;
}>();

// Classes CSS geradas pelo recipe
const recipe = computed(() => skeletonTableRecipe(props.dense));

// Larguras variadas para colunas (mais natural)
const columnWidths = computed(() => {
  const widths = ["w-1/6", "w-1/4", "w-1/3", "w-1/5"];
  return Array.from({ length: props.columns }, (_, i) => widths[i % widths.length]);
});
</script>

<template>
  <!-- Modo loading: renderiza skeleton de tabela -->
  <div
    v-if="props.loading"
    :class="recipe.container"
    role="status"
    aria-busy="true"
    aria-live="polite"
  >
    <!-- Linhas da tabela -->
    <div
      v-for="rowIdx in props.rows"
      :key="rowIdx"
      :class="recipe.row"
    >
      <!-- Células da linha -->
      <div
        v-for="(width, colIdx) in columnWidths"
        :key="colIdx"
        :class="[...recipe.cell, width]"
      />
    </div>

    <span class="sr-only">Carregando tabela...</span>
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
