<script setup lang="ts">
import { useSlots } from "vue";
import { useTorqCheckbox, type UseTorqCheckboxProps } from "../composables/useTorqCheckbox";
import { createEventMapper, type EmitFn } from "../utils/event-mapper";

defineOptions({
  name: "TorqCheckbox",
});

export interface TorqCheckboxProps extends UseTorqCheckboxProps {}

const props = withDefaults(defineProps<TorqCheckboxProps>(), {
  modelValue: false,
  disabled: false,
  readonly: false,
  required: false,
  indeterminate: false,
  size: "md",
});

const emit = defineEmits<{
  (e: "update:modelValue", value: boolean | null): void;
  (e: "change", value: boolean | null): void;
  (e: "update:indeterminate", value: boolean): void;
}>();

const state = useTorqCheckbox(props, createEventMapper(emit as EmitFn));

const slots = useSlots();
</script>

<template>
  <div class="inline-flex flex-col gap-1">
    <div class="flex items-start gap-3">
      <!-- Checkbox Container -->
      <div class="flex h-6 items-center">
        <input
          :id="state.id"
          type="checkbox"
          :checked="!!state.checked.value"
          :indeterminate.prop="state.isIndeterminate.value"
          :aria-checked="
            state.isIndeterminate.value ? 'mixed' : state.checked.value ? 'true' : 'false'
          "
          :aria-disabled="state.isDisabled.value"
          :aria-readonly="state.isReadonly.value"
          :aria-required="required"
          :aria-describedby="description ? `${state.id}-description` : undefined"
          :aria-invalid="!!state.error.value"
          :disabled="state.isDisabled.value"
          :class="[
            // estilos base
            'appearance-none rounded border-2 transition-all duration-200',
            'focus-ring-primary focus:outline-none',
            state.sizeClasses.value,

            // estados
            {
              // marcado ou indeterminado
              'bg-primary border-primary':
                (state.checked.value || state.isIndeterminate.value) && !state.isDisabled.value,
              'bg-primary/40 border-primary/40':
                (state.checked.value || state.isIndeterminate.value) && state.isDisabled.value,

              // desmarcado
              'bg-base border-base':
                !state.checked.value && !state.isIndeterminate.value && !state.isDisabled.value,
              'bg-elevated border-base':
                !state.checked.value && !state.isIndeterminate.value && state.isDisabled.value,

              // interativo
              'hover:border-primary cursor-pointer':
                state.isInteractive.value && !state.checked.value && !state.isIndeterminate.value,
              'cursor-not-allowed': state.isDisabled.value,
              'cursor-default': state.isReadonly.value,

              // erro
              'border-danger ring-danger ring-2 ring-offset-0': !!state.error.value,
            },
          ]"
          @change="state.toggle"
          @keydown="state.onKeydown"
          @focus="state.onFocus"
          @blur="state.onBlur"
        />

        <!-- Checkmark Icon (via pseudo-element would be ideal, but using background for clarity) -->
        <span
          v-if="state.checked.value || state.isIndeterminate.value"
          class="pointer-events-none absolute"
          :class="['flex items-center justify-center', state.sizeClasses.value]"
          aria-hidden="true"
        >
          <!-- Checkmark -->
          <svg
            v-if="state.checked.value && !state.isIndeterminate.value"
            class="text-invert h-full w-full p-0.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="3"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>

          <!-- Indeterminate Line -->
          <svg
            v-if="state.isIndeterminate.value"
            class="text-invert h-full w-full p-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="3"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5 12h14"
            />
          </svg>
        </span>
      </div>

      <!-- Label -->
      <div
        v-if="label || slots.default"
        class="flex-1"
      >
        <label
          :for="state.id"
          :class="[
            'block text-sm font-medium select-none',
            {
              'text-high': !state.isDisabled.value,
              'text-low': state.isDisabled.value,
              'cursor-pointer': state.isInteractive.value,
              'cursor-not-allowed': state.isDisabled.value,
              'cursor-default': state.isReadonly.value,
            },
          ]"
          @click.prevent="state.toggle"
        >
          <slot>{{ label }}</slot>
          <span
            v-if="required"
            class="text-danger ml-0.5"
            >*</span>
          <span
            v-if="state.isDirty.value"
            class="text-low ml-1 text-xs"
            >(modificado)</span>
        </label>

        <!-- Description -->
        <p
          v-if="description"
          :id="`${state.id}-description`"
          class="text-medium mt-1 text-sm"
        >
          {{ description }}
        </p>
      </div>
    </div>

    <!-- Error message -->
    <p
      v-if="state.error.value"
      class="text-danger ml-9 text-sm"
    >
      {{ state.error.value }}
    </p>
  </div>
</template>
