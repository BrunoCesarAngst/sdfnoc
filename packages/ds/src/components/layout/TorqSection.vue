<script setup lang="ts">
import { computed } from "vue";
import { sectionRecipe } from "@/recipes/layout/section";

const props = withDefaults(
  defineProps<{
    title?: string;
    description?: string;
    spacing?: "sm" | "md" | "lg";
  }>(),
  {
    title: "",
    description: "",
    spacing: "md",
  },
);

const { title, description } = props;

// Classes CSS geradas pelo recipe (ponto único de verdade)
const recipe = computed(() => sectionRecipe(props.spacing));
</script>

<template>
  <section
    :class="recipe.section"
    data-component="section"
  >
    <div
      v-if="title || description"
      :class="recipe.header"
    >
      <h2
        v-if="title"
        :class="recipe.title"
      >
        {{ title }}
      </h2>
      <p
        v-if="description"
        :class="recipe.description"
      >
        {{ description }}
      </p>
    </div>
    <div :class="recipe.content">
      <slot />
    </div>
  </section>
</template>

<style scoped>
/* Estilos já aplicados via classes ds-text-* e text-fg */
</style>
