<script setup lang="ts">
import { computed } from "vue";
import { skeletonButtonRecipe, type SkeletonSize } from "@/recipes/skeleton/skeleton";

defineOptions({
  name: "TorqSkeletonButton",
});

const props = withDefaults(
  defineProps<{
    /** Tamanho do botão */
    size?: SkeletonSize;
    /** Se o botão ocupa toda a largura */
    block?: boolean;
    /** Se está em loading */
    loading?: boolean;
  }>(),
  {
    size: "md",
    block: false,
    loading: true,
  },
);

defineSlots<{
  default?: () => unknown;
}>();

// Classes CSS geradas pelo recipe
const recipe = computed(() => skeletonButtonRecipe(props.size, props.block));
</script>

<template>
  <!-- Modo loading: renderiza skeleton de botão -->
  <div
    v-if="props.loading"
    :class="recipe.base"
    role="status"
    aria-busy="true"
    aria-live="polite"
  >
    <span class="sr-only">Carregando botão...</span>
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
