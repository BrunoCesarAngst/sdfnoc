<script setup lang="ts">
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
  }
);

const { title, description, spacing } = props;

const spacingClasses = {
  sm: "mb-6",
  md: "mb-8",
  lg: "mb-12",
};
</script>

<template>
  <section :class="spacingClasses[spacing]" data-component="section">
    <div v-if="title || description" class="mb-6">
      <h2 v-if="title" class="ds-text-h2 text-fg font-bold">
        {{ title }}
      </h2>
      <p v-if="description" class="ds-text-h5 text-fg-secondary mt-2">
        {{ description }}
      </p>
    </div>
    <div class="text-fg">
      <slot />
    </div>
  </section>
</template>

<style scoped>
/* Estilos já aplicados via classes ds-text-* e text-fg */
</style>
