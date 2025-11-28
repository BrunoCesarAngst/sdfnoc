<script setup lang="ts">
import { computed } from "vue";
import { avatarRecipe } from "../recipes/avatar";

const props = withDefaults(
  defineProps<{
    src?: string;
    alt?: string;
    initials?: string;
    size?: "sm" | "md" | "lg" | "xl";
  }>(),
  {
    src: "",
    alt: "",
    initials: "",
    size: "md",
  },
);

const { src, alt, initials } = props;

// Classes CSS geradas pelo recipe (ponto único de verdade)
const recipe = computed(() => avatarRecipe(props.size));
const classes = computed(() => recipe.value.avatar.join(" "));
</script>

<template>
  <div
    :class="[classes, recipe.container]"
    data-component="avatar"
  >
    <img
      v-if="src"
      :src="src"
      :alt="alt"
      :class="recipe.image"
    />
    <span
      v-else
      :class="recipe.initials"
    >
      {{ initials }}
    </span>
  </div>
</template>

<style scoped>
div[data-component="avatar"] {
  background-color: var(--color-brand-500);
  color: white;
}
</style>
