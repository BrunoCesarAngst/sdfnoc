<script setup lang="ts">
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
  }
);

const thicknessClasses = {
  sm: props.vertical ? "w-px" : "h-px",
  md: props.vertical ? "w-0.5" : "h-0.5",
  lg: props.vertical ? "w-[2px]" : "h-[2px]",
};
</script>

<template>
  <div
    v-if="!vertical"
    :class="[
      'divider-horizontal',
      'flex items-center',
      text ? 'gap-2' : '',
    ]"
    data-component="divider"
    data-testid="torq-divider"
    role="separator"
    aria-orientation="horizontal"
  >
    <div
      :class="[
        'flex-1 border-t border-gray-200 dark:border-gray-700',
        thicknessClasses[thickness],
      ]"
    />
    <div
      v-if="text"
      class="px-2 text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap"
    >
      {{ text }}
    </div>
    <div
      v-if="text"
      :class="[
        'flex-1 border-t border-gray-200 dark:border-gray-700',
        thicknessClasses[thickness],
      ]"
    />
  </div>
  <div
    v-else
    :class="[
      'divider-vertical',
      'flex flex-col items-center',
      text ? 'gap-2' : '',
    ]"
    data-component="divider"
    data-testid="torq-divider"
    role="separator"
    aria-orientation="vertical"
  >
    <div
      :class="[
        'flex-1 border-l border-gray-200 dark:border-gray-700',
        thicknessClasses[thickness],
      ]"
    />
    <div
      v-if="text"
      class="py-2 text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap"
    >
      {{ text }}
    </div>
    <div
      v-if="text"
      :class="[
        'flex-1 border-l border-gray-200 dark:border-gray-700',
        thicknessClasses[thickness],
      ]"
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

