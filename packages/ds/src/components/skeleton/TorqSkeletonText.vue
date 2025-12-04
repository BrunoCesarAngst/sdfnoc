<script setup lang="ts">
import { computed } from "vue";
import { skeletonTextRecipe } from "@/recipes/skeleton/skeleton";

defineOptions({
  name: "TorqSkeletonText",
});

const props = withDefaults(
  defineProps<{
    /** Número de linhas de texto */
    lines?: number;
    /** Largura da última linha (ex: "60%", "w-2/3") */
    lastLineWidth?: string;
    /** Se está em loading */
    loading?: boolean;
  }>(),
  {
    lines: 3,
    lastLineWidth: "60%",
    loading: true,
  },
);

defineSlots<{
  default?: () => unknown;
}>();

// Classes CSS geradas pelo recipe
const recipe = computed(() => skeletonTextRecipe(props.lines, props.lastLineWidth));

// Array de linhas para v-for (excluindo a última)
const regularLines = computed(() => {
  return props.lines > 1 ? props.lines - 1 : 0;
});
</script>

<template>
  <!-- Modo loading: renderiza skeleton de texto -->
  <div
    v-if="props.loading"
    :class="recipe.container"
    role="status"
    aria-busy="true"
    aria-live="polite"
  >
    <!-- Linhas regulares (largura total) -->
    <div
      v-for="idx in regularLines"
      :key="idx"
      :class="recipe.line"
    >
      <span class="sr-only">Carregando linha {{ idx }}...</span>
    </div>

    <!-- Última linha (largura customizada) -->
    <div
      v-if="props.lines > 0"
      :class="recipe.lastLine"
    >
      <span class="sr-only">Carregando...</span>
    </div>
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
