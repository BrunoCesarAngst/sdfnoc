<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    title?: string;
    subtitle?: string;
    padding?: "sm" | "md" | "lg";
  }>(),
  {
    title: "",
    subtitle: "",
    padding: "md",
  }
);

const { title, subtitle, padding } = props;

const paddingClasses = {
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};
</script>

<template>
  <div
    :class="['rounded-lg border transition-colors', paddingClasses[padding]]"
    data-component="card"
  >
    <div v-if="title || subtitle" class="mb-4">
      <h3 v-if="title" class="ds-text-h4 text-fg font-semibold">
        {{ title }}
      </h3>
      <p v-if="subtitle" class="ds-text-body-sm text-fg-secondary mt-1">
        {{ subtitle }}
      </p>
    </div>
    <div class="text-fg">
      <slot />
    </div>
  </div>
</template>

<style scoped>
div[data-component="card"] {
  background-color: white;
  border-color: var(--color-gray-200);
  box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1);
}

:root[data-theme="dark"] div[data-component="card"] {
  background-color: var(--color-gray-800);
  border-color: var(--color-gray-700);
}

div[data-component="card"] h3 {
  color: var(--color-fg);
}

div[data-component="card"] p {
  color: var(--color-fg-secondary);
}
</style>
