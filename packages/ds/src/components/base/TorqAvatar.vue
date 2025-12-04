<script setup lang="ts">
import { computed } from "vue";
import { avatarRecipe } from "@/recipes/base/avatar";

defineOptions({
  name: "TorqAvatar",
});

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

// Classes CSS geradas pelo recipe (ponto único de verdade)
const recipe = computed(() => avatarRecipe(props.size));
</script>

<template>
  <div
    :class="[...recipe.avatar, ...recipe.container]"
    data-component="avatar"
  >
    <img
      v-if="props.src"
      :src="props.src"
      :alt="props.alt"
      :class="recipe.image"
    />
    <span
      v-else
      :class="recipe.initials"
    >
      {{ props.initials }}
    </span>
  </div>
</template>

<style scoped>
div[data-component="avatar"] {
  /* WCAG AAA: usando tokens semânticos para garantir contraste adequado (7:1) */
  background-color: var(--avatar-base-bg, var(--color-primary-700));
  color: var(--avatar-base-text, #ffffff);
}
</style>
