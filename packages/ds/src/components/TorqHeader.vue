<script setup lang="ts">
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
            <svg
              class="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
              />
            </svg>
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
