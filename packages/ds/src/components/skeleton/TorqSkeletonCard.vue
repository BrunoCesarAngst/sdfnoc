<script setup lang="ts">
import { computed } from "vue";
import { skeletonCardRecipe } from "@/recipes/skeleton/skeleton";

defineOptions({
  name: "TorqSkeletonCard",
});

const props = withDefaults(
  defineProps<{
    /** Se deve mostrar a imagem */
    withImage?: boolean;
    /** Se deve mostrar o header (avatar + texto) */
    withHeader?: boolean;
    /** Número de linhas no corpo */
    bodyLines?: number;
    /** Se deve mostrar o footer */
    withFooter?: boolean;
    /** Se está em loading */
    loading?: boolean;
  }>(),
  {
    withImage: false,
    withHeader: true,
    bodyLines: 3,
    withFooter: false,
    loading: true,
  },
);

defineSlots<{
  default?: () => unknown;
}>();

// Classes CSS geradas pelo recipe
const recipe = computed(() => skeletonCardRecipe());
</script>

<template>
  <!-- Modo loading: renderiza skeleton de card -->
  <div
    v-if="props.loading"
    :class="recipe.container"
    role="status"
    aria-busy="true"
    aria-live="polite"
  >
    <!-- Header: avatar + texto -->
    <div
      v-if="props.withHeader"
      :class="recipe.header"
    >
      <div :class="recipe.avatar" />
      <div :class="recipe.headerText">
        <div :class="recipe.title" />
        <div :class="recipe.subtitle" />
      </div>
    </div>

    <!-- Imagem -->
    <div
      v-if="props.withImage"
      :class="recipe.image"
    />

    <!-- Corpo: linhas de texto -->
    <div :class="recipe.body">
      <div
        v-for="idx in props.bodyLines"
        :key="idx"
        :class="recipe.bodyLine"
      />
    </div>

    <!-- Footer -->
    <div
      v-if="props.withFooter"
      :class="recipe.footer"
    >
      <div :class="recipe.footerItem" />
      <div :class="recipe.footerItem" />
    </div>

    <span class="sr-only">Carregando card...</span>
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
