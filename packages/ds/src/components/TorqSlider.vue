<script setup lang="ts">
import { computed } from "vue";
import { useTorqSlider, type UseTorqSliderProps } from "../composables/useTorqSlider";

defineOptions({
  name: "TorqSlider",
});

export interface TorqSliderProps extends UseTorqSliderProps {}

const props = withDefaults(defineProps<TorqSliderProps>(), {
  modelValue: 0,
  min: 0,
  max: 100,
  step: 1,
  disabled: false,
  readonly: false,
  required: false,
  showTooltip: false,
  showValue: true,
  range: false,
});

const emit = defineEmits<{
  (e: "update:modelValue", value: number | [number, number]): void;
  (e: "change", value: number | [number, number]): void;
}>();

const state = useTorqSlider(props, (event: string, ...args: unknown[]) => {
  if (event === "update:modelValue")
    emit("update:modelValue", args[0] as number | [number, number]);
  if (event === "change") emit("change", args[0] as number | [number, number]);
});

function handleInput(e: Event): void {
  const target = e.target as HTMLInputElement;
  state.updateValue(Number(target.value));
}

function handleChange(e: Event): void {
  const target = e.target as HTMLInputElement;
  state.updateValue(Number(target.value));
}

// computed para valor de exibição
const displayValue = computed(() => {
  if (props.range) {
    const [start, end] = state.value.value as [number, number];
    return `${start} - ${end}`;
  }
  return state.value.value;
});
</script>

<template>
  <div class="w-full py-1">
    <!-- Label -->
    <div v-if="props.label || props.showValue" class="flex justify-between items-center mb-2">
      <label
        v-if="props.label"
        :for="state.id"
        :class="[
          'text-sm font-medium select-none transition-all duration-200',
          {
            'text-gray-900 dark:text-gray-100': !state.isDisabled.value,
            'text-gray-500 dark:text-gray-500': state.isDisabled.value,
          },
        ]"
      >
        {{ props.label }}
        <span v-if="props.required" class="text-danger-600 ml-0.5">*</span>
      </label>
      <span
        v-if="props.showValue"
        :class="[
          'text-sm font-medium',
          {
            'text-gray-700 dark:text-gray-300': !state.isDisabled.value,
            'text-gray-400 dark:text-gray-500': state.isDisabled.value,
          },
        ]"
      >
        {{ displayValue }}
      </span>
    </div>

    <!-- Description -->
    <p
      v-if="props.description"
      :id="`${state.id}-description`"
      class="text-sm text-gray-600 dark:text-gray-400 mb-3"
    >
      {{ props.description }}
    </p>

    <!-- Slider Container -->
    <div class="relative py-2 mb-6">
      <input
        :id="state.id"
        type="range"
        :min="state.minValue.value"
        :max="state.maxValue.value"
        :step="state.stepValue.value"
        :value="props.range ? (state.value.value as [number, number])[1] : state.value.value"
        :disabled="state.isDisabled.value"
        :readonly="state.isReadonly.value"
        :aria-label="props.label"
        :aria-describedby="props.description ? `${state.id}-description` : undefined"
        :aria-valuemin="state.minValue.value"
        :aria-valuemax="state.maxValue.value"
        :aria-valuenow="
          props.range ? (state.value.value as [number, number])[1] : (state.value.value as number)
        "
        :aria-invalid="!!state.error.value"
        :class="[
          'torq-slider w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer outline-none transition-all duration-200',
          {
            'opacity-60 cursor-not-allowed': state.isDisabled.value,
            'cursor-default': state.isReadonly.value,
            'hover:bg-gray-300 dark:hover:bg-gray-600': state.isInteractive.value,
          },
        ]"
        @input="handleInput"
        @change="handleChange"
        @mouseenter="state.onMouseEnter"
        @mouseleave="state.onMouseLeave"
      />
    </div>

    <!-- Marks -->
    <div v-if="props.marks && props.marks.length" class="flex justify-between mb-2 -mx-1">
      <div
        v-for="mark in props.marks"
        :key="mark.value"
        class="flex flex-col items-center"
        :style="{
          width: `${100 / props.marks!.length}%`,
        }"
      >
        <div class="w-0.5 h-2 bg-gray-300 dark:bg-gray-600"></div>
        <span
          v-if="mark.label"
          class="block text-xs text-gray-600 dark:text-gray-400 mt-1 text-center"
        >
          {{ mark.label }}
        </span>
      </div>
    </div>

    <!-- Error message -->
    <p
      v-if="state.error.value"
      class="text-sm text-danger-600 mt-1 font-medium flex items-center gap-1.5"
    >
      <svg class="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
        <path
          fill-rule="evenodd"
          d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
          clip-rule="evenodd"
        />
      </svg>
      <span>{{ state.error.value }}</span>
    </p>
  </div>
</template>
