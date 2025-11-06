<script setup lang="ts">
import { computed } from "vue";
import { useTorqSwitch, type UseTorqSwitchProps } from "../composables/useTorqSwitch";

defineOptions({
  name: "TorqSwitch",
});

export interface TorqSwitchProps extends UseTorqSwitchProps {
  /**
   * Texto do label (estático)
   * Se você quiser labels dinâmicos, use labelOn e labelOff
   */
  label?: string;
  /**
   * Label quando o switch está ativado (ON)
   * Ex: "Ativado", "Habilitado", "Visível", "Publicado"
   */
  labelOn?: string;
  /**
   * Label quando o switch está desativado (OFF)
   * Ex: "Desativado", "Desabilitado", "Oculto", "Rascunho"
   */
  labelOff?: string;
  /**
   * Texto de descrição/hint abaixo do switch
   */
  description?: string;
  /**
   * Descrição quando o switch está ativado (ON)
   */
  descriptionOn?: string;
  /**
   * Descrição quando o switch está desativado (OFF)
   */
  descriptionOff?: string;
  /**
   * Se o campo é obrigatório
   */
  required?: boolean;
  /**
   * Se está em estado de loading
   */
  loading?: boolean;
}

const props = withDefaults(defineProps<TorqSwitchProps>(), {
  modelValue: false,
  disabled: false,
  readonly: false,
  required: false,
  loading: false,
  size: "md",
  label: "",
  labelOn: "",
  labelOff: "",
  description: "",
  descriptionOn: "",
  descriptionOff: "",
});

const emit = defineEmits<{
  /**
   * Emitido quando o valor muda
   */
  (e: "update:modelValue", value: boolean): void;
  /**
   * Emitido quando o valor muda (após update:modelValue)
   */
  (e: "change", value: boolean): void;
}>();

const state = useTorqSwitch(props, (event: string, ...args: unknown[]) => {
  if (event === "update:modelValue") emit("update:modelValue", args[0] as boolean);
  if (event === "change") emit("change", args[0] as boolean);
});

// computed para label inteligente
const displayLabel = computed(() => {
  // se há labelOn e labelOff, usa baseado no estado
  if (props.labelOn && props.labelOff) {
    return state.checked.value ? props.labelOn : props.labelOff;
  }

  // se há apenas labelOn, mostra quando ativado
  if (props.labelOn && !props.labelOff) {
    return state.checked.value ? props.labelOn : props.label;
  }

  // se há apenas labelOff, mostra quando desativado
  if (props.labelOff && !props.labelOn) {
    return state.checked.value ? props.label : props.labelOff;
  }

  // fallback para label estático
  return props.label;
});

// computed para descrição inteligente
const displayDescription = computed(() => {
  // se há descriptionOn e descriptionOff, usa baseado no estado
  if (props.descriptionOn && props.descriptionOff) {
    return state.checked.value ? props.descriptionOn : props.descriptionOff;
  }

  // se há apenas descriptionOn, mostra quando ativado
  if (props.descriptionOn && !props.descriptionOff) {
    return state.checked.value ? props.descriptionOn : props.description;
  }

  // se há apenas descriptionOff, mostra quando desativado
  if (props.descriptionOff && !props.descriptionOn) {
    return state.checked.value ? props.description : props.descriptionOff;
  }

  // fallback para descrição estática
  return props.description;
});

// expor métodos públicos
defineExpose({
  /**
   * Valida o campo (se houver validação)
   */
  validate: state.validate,
  /**
   * Reseta o campo para o valor inicial
   */
  reset: state.reset,
  /**
   * Define o valor do switch programaticamente
   */
  setValue: state.setValue,
  /**
   * Alterna o estado do switch
   */
  toggle: state.toggle,
});
</script>

<template>
  <div class="inline-flex flex-col gap-2">
    <div class="flex items-center gap-4">
      <!-- Switch Container -->
      <button
        :id="state.id"
        type="button"
        role="switch"
        :aria-checked="state.checked.value"
        :aria-disabled="state.isDisabled.value"
        :aria-readonly="state.isReadonly.value"
        :aria-required="required"
        :aria-describedby="description ? `${state.id}-description` : undefined"
        :aria-invalid="!!state.error.value"
        :disabled="state.isDisabled.value"
        :class="[
          // estilos base
          'relative inline-flex items-center rounded-full transition-all duration-300 ease-in-out',
          'focus:outline-none focus:ring-2 focus:ring-offset-2',
          state.sizeClasses.value.container,

          // estados
          {
            // estados marcados
            'bg-primary-600': state.checked.value && !state.isDisabled.value,
            'dark:bg-primary-500': state.checked.value && !state.isDisabled.value,
            'bg-primary-600/50': state.checked.value && state.isDisabled.value,
            'shadow-md': state.checked.value && !state.isDisabled.value,

            // estados desmarcados
            'bg-gray-200': !state.checked.value && !state.isDisabled.value,
            'dark:bg-gray-700': !state.checked.value && !state.isDisabled.value,
            'bg-gray-100': !state.checked.value && state.isDisabled.value,

            // interativo
            'cursor-pointer hover:opacity-90': state.isInteractive.value,
            'cursor-not-allowed': state.isDisabled.value,
            'cursor-default': state.isReadonly.value,

            // anel de foco
            'focus:ring-primary-300': !state.error.value,
            'focus:ring-danger-300': !!state.error.value,

            // erro
            'ring-2 ring-danger-300 ring-offset-2': !!state.error.value,
          },
        ]"
        @click="state.toggle"
        @keydown="state.onKeydown"
        @focus="state.onFocus"
        @blur="state.onBlur"
      >
        <!-- Thumb -->
        <span
          :class="[
            'inline-block rounded-full shadow-xl transform transition-all duration-300 ease-in-out',
            state.sizeClasses.value.thumb,

            {
              [state.sizeClasses.value.translate]: state.checked.value,
              'translate-x-1': !state.checked.value,
              'bg-white': true,
            },
          ]"
          aria-hidden="true"
        >
          <!-- Loading spinner -->
          <span v-if="loading" class="absolute inset-0 flex items-center justify-center">
            <svg
              class="animate-spin h-3 w-3"
              :class="state.checked.value ? 'text-primary-600' : 'text-gray-400'"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                class="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                stroke-width="4"
              />
              <path
                class="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
          </span>
        </span>
      </button>

      <!-- Label -->
      <label
        v-if="displayLabel || label || $slots.default"
        :for="state.id"
        :class="[
          'text-base font-medium select-none transition-all duration-200',
          {
            'text-fg': !state.isDisabled.value,
            'text-gray-500': state.isDisabled.value,
            'cursor-pointer hover:text-primary-600': state.isInteractive.value,
            'cursor-not-allowed': state.isDisabled.value,
            'cursor-default': state.isReadonly.value,
          },
        ]"
        @click="state.toggle"
      >
        <slot>{{ displayLabel }}</slot>
        <span v-if="required" class="text-danger-600 ml-1 text-lg">*</span>
        <span v-if="state.isDirty.value" class="text-xs text-gray-400 ml-2 font-normal"
          >(modificado)</span
        >
      </label>
    </div>

    <!-- Description -->
    <p
      v-if="displayDescription || description"
      :id="`${state.id}-description`"
      class="text-sm text-gray-600 ml-16 transition-colors duration-200 leading-relaxed"
    >
      {{ displayDescription }}
    </p>

    <!-- Error message -->
    <p
      v-if="state.error.value"
      class="text-sm text-danger-600 ml-16 font-medium flex items-center gap-1.5"
      data-testid="torq-switch-error"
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
