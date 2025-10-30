<template>
  <div v-if="state.visible.value" class="w-full" data-testid="torq-textfield-wrapper">
    <!-- Label -->
    <div class="mb-1">
      <label v-if="label" :for="state.id" class="block text-sm font-medium text-fg mb-1">
        {{ label }}
        <span v-if="state.isRequired.value" class="text-danger-600">*</span>
      </label>
    </div>

    <!-- Input Container com Prefix/Suffix/Clear -->
    <div :class="containerClasses" data-testid="torq-textfield-container">
      <!-- Prefix -->
      <span v-if="prefix" class="flex items-center px-2 text-gray-400 text-sm select-none">
        {{ prefix }}
      </span>

      <!-- TorqInput Base (Átomo) -->
      <TorqInput
        ref="inputRef"
        v-model="state.internalValue.value"
        :id="state.id"
        :type="inputType"
        :placeholder="hint"
        :disabled="state.isDisabled.value"
        :readonly="state.isReadonly.value"
        :required="state.isRequired.value"
        :variant="inputVariant"
        :size="size"
        :maxlength="maxlength"
        :minlength="minlength"
        :autocomplete="autocomplete"
        :autofocus="autofocus"
        :name="name"
        :validate-on-blur="validateOnBlur"
        :validate-on-input="validateOnInput"
        class="flex-1 border-none focus:ring-0"
        data-testid="torq-textfield-input"
        @update:model-value="handleUpdate"
        @input="handleInput"
        @change="handleChange"
        @blur="handleBlur"
        @focus="handleFocus"
        @click="handleClick"
        @clear="handleClear"
        @validation-error="handleValidationError"
        @validation-success="handleValidationSuccess"
      />

      <!-- Suffix -->
      <span v-if="suffix" class="flex items-center px-2 text-gray-400 text-sm select-none">
        {{ suffix }}
      </span>

      <!-- Clear Button -->
      <button
        v-if="state.showClearButton.value"
        type="button"
        class="flex items-center justify-center w-6 h-6 mr-2 p-0 border-none rounded bg-transparent text-gray-400 cursor-pointer transition-all hover:bg-gray-100 hover:text-gray-600 active:bg-gray-200"
        data-testid="torq-textfield-clear"
        @click="handleClear"
      >
        <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path
            fill-rule="evenodd"
            d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
            clip-rule="evenodd"
          />
        </svg>
      </button>
    </div>

    <!-- Error Message -->
    <div v-if="state.error.value" class="mt-1">
      <p :id="`${state.id}-error`" class="text-xs text-danger-600 flex items-start gap-1" data-testid="torq-textfield-error">
        <svg class="w-3.5 h-3.5 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
          <path
            fill-rule="evenodd"
            d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
            clip-rule="evenodd"
          />
        </svg>
        <span>{{ state.error.value }}</span>
      </p>
    </div>

    <!-- Warning Message -->
    <div v-if="state.warning.value && !state.error.value" class="mt-1">
      <p :id="`${state.id}-warning`" class="text-xs text-warning-700 flex items-start gap-1" data-testid="torq-textfield-warning">
        <svg class="w-3.5 h-3.5 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
          <path
            fill-rule="evenodd"
            d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
            clip-rule="evenodd"
          />
        </svg>
        <span>{{ state.warning.value }}</span>
      </p>
    </div>

    <!-- Persistent Hint -->
    <div v-if="persistentHint && hint && !state.error.value && !state.warning.value" class="mt-1">
      <p class="text-xs text-gray-500" data-testid="torq-textfield-hint">{{ hint }}</p>
    </div>

    <!-- Character Count -->
    <div v-if="state.showCharacterCount.value" class="mt-1 text-right">
      <span class="text-xs text-gray-500" data-testid="torq-textfield-character-count">
        {{ state.characterCount.value }} / {{ maxlength }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import TorqInput from './TorqInput.vue';
import { useTorqTextField, type UseTorqTextFieldProps } from '../composables/useTorqTextField';
import type { InputVariant } from '../composables/useTorqInput';

export interface TorqTextFieldProps extends UseTorqTextFieldProps {
  /** Tipo do input HTML */
  type?: 'text' | 'email' | 'tel' | 'url' | 'password' | 'search';
  /** Tamanho do input */
  size?: 'sm' | 'md' | 'lg';
  /** Nome do campo */
  name?: string;
  /** ID do campo */
  id?: string;
  /** Autocompletar */
  autocomplete?: string;
  /** Autofocus */
  autofocus?: boolean;
}

const props = withDefaults(defineProps<TorqTextFieldProps>(), {
  value: '',
  habilitado: false,
  readonly: false,
  label: '',
  persistentHint: false,
  type: 'text',
  size: 'md',
  validateOnBlur: true,
  validateOnInput: false,
  showDirty: false,
  variant: 'default',
});

const emit = defineEmits<{
  (e: 'update:modelValue', v: string | number | null): void;
  (e: 'input', v: string | number | null): void;
  (e: 'change', v: string | number | null): void;
  (e: 'alterouCampoRegras', v: string | number | null, atributo: unknown): void;
  (e: 'click', event?: MouseEvent): void;
  (e: 'clear', event?: MouseEvent): void;
  (e: 'blur', event?: FocusEvent): void;
  (e: 'focus', event?: FocusEvent): void;
  (e: 'validation-error', error: string): void;
  (e: 'validation-success'): void;
}>();

// Refs
const inputRef = ref<InstanceType<typeof TorqInput>>();

// Headless logic (state management)
const state = useTorqTextField(
  props,
  (_event: string, ..._args: unknown[]) => {
    // Eventos já são tratados pelos handlers abaixo
  }
);

// Computed
const inputType = computed(() => {
  if (props.numero || props.decimal) return 'text';
  return props.type || 'text';
});

const inputVariant = computed((): InputVariant => {
  if (state.error.value) return 'error';
  if (state.computedVariant.value === 'danger') return 'error';
  if (state.computedVariant.value === 'warning') return 'warning';
  if (state.computedVariant.value === 'success') return 'success';
  return 'default';
});

// Container classes (100% Tailwind)
const containerClasses = computed(() => {
  const baseClasses = [
    'relative',
    'flex',
    'items-center',
    'rounded-md',
    'border',
    'bg-white',
    'transition-all',
    'duration-200',
  ];

  const sizeClasses = {
    sm: 'h-8',
    md: 'h-10',
    lg: 'h-12',
  };

  const variantClasses: Record<InputVariant, string[]> = {
    default: [
      'border-gray-300',
      'focus-within:border-primary-500',
      'focus-within:ring-2',
      'focus-within:ring-primary-300',
    ],
    success: ['border-success-500', 'ring-2', 'ring-success-300'],
    warning: ['border-warning-500', 'ring-2', 'ring-warning-300'],
    error: ['border-danger-600', 'ring-2', 'ring-danger-300'],
  };

  const disabledClasses = state.isDisabled.value ? ['bg-gray-50', 'cursor-not-allowed'] : [];

  return [
    ...baseClasses,
    sizeClasses[props.size],
    ...variantClasses[inputVariant.value],
    ...disabledClasses,
  ];
});

// Watch modelValue prop
watch(
  () => props.modelValue,
  (newVal) => {
    if (newVal !== undefined && newVal !== state.internalValue.value) {
      state.internalValue.value = newVal;
    }
  }
);

// Handlers
function handleUpdate(value: string | number | null) {
  state.internalValue.value = value;
  emit('update:modelValue', value);
}

function handleInput(value: string | number | null) {
  state.handleInput({ target: { value } } as any);
  emit('input', value);
}

function handleChange(value: string | number | null) {
  state.handleChange();
  emit('change', value);
  if (props.atributoRegras) {
    emit('alterouCampoRegras', value, props.atributoRegras);
  }
}

function handleBlur(event: FocusEvent) {
  state.handleBlur(event);
  emit('blur', event);
}

function handleFocus(event: FocusEvent) {
  state.handleFocus(event);
  emit('focus', event);
}

function handleClick(event: MouseEvent) {
  state.handleClick(event);
  emit('click', event);
}

function handleClear() {
  state.handleClear();
  emit('clear');
}

function handleValidationError(error: string) {
  state.setError(error);
  emit('validation-error', error);
}

function handleValidationSuccess() {
  state.clearError();
  emit('validation-success');
}

// Expose methods
defineExpose({
  validate: state.validate,
  reset: state.reset,
  setError: state.setError,
  setWarning: state.setWarning,
  clearError: state.clearError,
  clearWarning: state.clearWarning,
  focus: () => inputRef.value?.focus(),
  blur: () => inputRef.value?.blur(),
});
</script>