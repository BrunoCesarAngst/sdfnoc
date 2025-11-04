<script setup lang="ts">
import TorqIcon from "./TorqIcon.vue";

const props = withDefaults(
  defineProps<{
    title?: string;
    subtitle?: string;
    showToggle?: boolean;
  }>(),
  {
    title: "Torq Design System",
    subtitle: "",
    showToggle: true,
  }
);

const { title, subtitle, showToggle } = props;

const emit = defineEmits<{
  toggleTheme: [];
}>();

function handleToggle() {
  emit("toggleTheme");
}
</script>

<template>
  <header class="border-b transition-colors" data-component="header">
    <div class="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
      <div>
        <h1 class="ds-text-h3 text-primary font-bold">
          {{ title }}
        </h1>
        <p v-if="subtitle" class="ds-text-body-sm text-fg-secondary mt-1">
          {{ subtitle }}
        </p>
      </div>

      <div v-if="showToggle" class="flex items-center gap-4">
        <slot name="actions" />
        <button
          class="p-2 rounded-md hover:opacity-80 transition-opacity"
          aria-label="Alternar tema"
          @click="handleToggle"
        >
          <slot name="toggle-icon">
            <TorqIcon icon="mdi:moon-waning-crescent" size="20" :aria-hidden="true" />
          </slot>
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
header[data-component="header"] {
  background-color: var(--color-bg-secondary);
  border-color: var(--color-border);
}

header[data-component="header"] h1 {
  color: var(--color-primary);
}

header[data-component="header"] p {
  color: var(--color-fg-secondary);
}

header[data-component="header"] button {
  color: var(--color-fg);
}

header[data-component="header"] button:hover {
  background-color: var(--color-bg-tertiary);
}
</style>
