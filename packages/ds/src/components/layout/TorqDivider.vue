<script setup lang="ts">
import { computed } from "vue";
import { dividerRecipe } from "@/recipes/layout/divider";

defineOptions({
  name: "TorqDivider",
});

const props = withDefaults(
  defineProps<{
    /** Orientação do divisor */
    vertical?: boolean;
    /** Texto opcional no meio do divisor */
    text?: string;
    /** Espessura do divisor */
    thickness?: "sm" | "md" | "lg";
  }>(),
  {
    vertical: false,
    text: "",
    thickness: "md",
  },
);

// Classes CSS geradas pelo recipe (ponto único de verdade)
const recipe = computed(() => dividerRecipe(props.vertical, props.thickness, !!props.text));
</script>

<template>
  <div
    v-if="!vertical"
    :class="recipe.container"
    data-component="divider"
    data-testid="torq-divider"
    role="separator"
    aria-orientation="horizontal"
  >
    <div :class="recipe.line" />
    <div
      v-if="text"
      :class="recipe.text"
    >
      {{ text }}
    </div>
    <div
      v-if="text"
      :class="recipe.line"
    />
  </div>
  <div
    v-else
    :class="recipe.container"
    data-component="divider"
    data-testid="torq-divider"
    role="separator"
    aria-orientation="vertical"
  >
    <div :class="recipe.line" />
    <div
      v-if="text"
      :class="recipe.text"
    >
      {{ text }}
    </div>
    <div
      v-if="text"
      :class="recipe.line"
    />
  </div>
</template>

<style scoped>
.divider-horizontal {
  width: 100%;
  min-height: 1px;
}

.divider-vertical {
  height: 100%;
  min-width: 1px;
}
</style>
