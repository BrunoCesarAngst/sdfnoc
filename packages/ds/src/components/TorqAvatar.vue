<script setup lang="ts">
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
  }
);

const { src, alt, initials, size } = props;

const sizeClasses = {
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-12 h-12 text-base",
  xl: "w-16 h-16 text-lg",
};
</script>

<template>
  <div
    :class="[
      'inline-flex items-center justify-center rounded-full overflow-hidden',
      sizeClasses[size],
    ]"
    data-component="avatar"
  >
    <img v-if="src" :src="src" :alt="alt" class="w-full h-full object-cover" />
    <span v-else class="font-semibold uppercase">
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
