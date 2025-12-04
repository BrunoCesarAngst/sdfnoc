<script setup lang="ts">
import { ref, computed, useAttrs } from "vue";
import TorqIcon from "@/components/base/TorqIcon.vue";
import { useTorqInput, type UseTorqInputProps } from "@/composables/form/useTorqInput";

defineOptions({
  name: "TorqInput",
  inheritAttrs: false,
});

export interface TorqInputProps extends UseTorqInputProps {}

const props = withDefaults(defineProps<TorqInputProps>(), {
  type: "text",
  variant: "default",
  size: "md",
  disabled: false,
  readonly: false,
  required: false,
  validateOnBlur: true,
  validateOnInput: false,
  label: undefined,
  hint: undefined,
  clearable: false,
  prefix: undefined,
  suffix: undefined,
  showCharacterCount: false,
  loading: false,
});

const emit = defineEmits<{
  "update:modelValue": [value: string | number | null];
  "update:focused": [value: boolean];
  "update:error": [value: string | null];
  "update:initial-value": [value: string | number | null];
  input: [value: string | number | null];
  change: [value: string | number | null];
  blur: [event: FocusEvent];
  focus: [event: FocusEvent];
  click: [event: MouseEvent];
  clear: [];
  "validation-error": [error: string];
  "validation-success": [];
}>();

// lógica headless
const state = useTorqInput(props, (event: string, ...args: unknown[]) => {
  // Type-safe emit
  if (
    event === "update:modelValue" &&
    (typeof args[0] === "string" || typeof args[0] === "number" || args[0] === null)
  ) {
    emit("update:modelValue", args[0]);
  } else if (event === "update:focused" && typeof args[0] === "boolean") {
    emit("update:focused", args[0]);
  } else if (
    event === "update:error" &&
    (typeof args[0] === "string" || args[0] === null)
  ) {
    emit("update:error", args[0]);
  } else if (
    event === "update:initial-value" &&
    (typeof args[0] === "string" || typeof args[0] === "number" || args[0] === null)
  ) {
    emit("update:initial-value", args[0]);
  } else if (
    event === "input" &&
    (typeof args[0] === "string" || typeof args[0] === "number" || args[0] === null)
  ) {
    emit("input", args[0]);
  } else if (
    event === "change" &&
    (typeof args[0] === "string" || typeof args[0] === "number" || args[0] === null)
  ) {
    emit("change", args[0]);
  } else if (event === "blur" && args[0] instanceof FocusEvent) {
    emit("blur", args[0]);
  } else if (event === "focus" && args[0] instanceof FocusEvent) {
    emit("focus", args[0]);
  } else if (event === "click" && args[0] instanceof MouseEvent) {
    emit("click", args[0]);
  } else if (event === "clear") {
    emit("clear");
  } else if (event === "validation-error" && typeof args[0] === "string") {
    emit("validation-error", args[0]);
  } else if (event === "validation-success") {
    emit("validation-success");
  }
});

// ref do input
const inputRef = ref<HTMLInputElement | null>(null);

// id único se não fornecido
const id = computed(() => props.id || state.id);

// atributos que não são props (para passar ao input)
const attrs = useAttrs();

// data testid: usa o passado via $attrs ou fallback para "torq-input"
const testId = computed(() => {
  return (attrs["data-testid"] as string) || "torq-input";
});

// role para acessibilidade: textbox para tipos de texto, undefined para outros
const inputRole = computed(() => {
  const textboxTypes = ["text", "email", "tel", "url", "search", "password"];
  return textboxTypes.includes(props.type) ? "textbox" : undefined;
});

// atributos filtrados (remove data-testid pois será usado explicitamente)
const filteredAttrs = computed(() => {
  const result = { ...attrs } as Record<string, unknown>;
  delete result["data-testid"];
  return result;
});

// aria-describedby: garante que seja sempre string | undefined
const ariaDescribedBy = computed((): string | undefined => {
  const fromAttrs = attrs["aria-describedby"];
  // Garante que o valor seja string ou undefined, nunca objeto vazio
  if (typeof fromAttrs === "string" && fromAttrs.length > 0) {
    return fromAttrs;
  }

  // Construir lista de IDs para aria-describedby
  const ids: string[] = [];

  if (state.hasError.value) {
    ids.push(`${id.value}-error`);
  }

  if (props.hint && !state.hasError.value) {
    ids.push(`${id.value}-hint`);
  }

  if (props.showCharacterCount && props.maxlength) {
    ids.push(`${id.value}-counter`);
  }

  return ids.length > 0 ? ids.join(" ") : undefined;
});

// mostrar label apenas quando há foco ou valor
const showLabel = computed(() => {
  if (!props.label) return false;
  // Mostra o label se o campo está focado ou se tem valor
  return state.focused.value || !!state.displayValue.value;
});

// Classes CSS geradas pelo composable via recipe (ponto único de verdade)

// Ícone para cada variante
const variantIcon = computed(() => {
  switch (state.computedVariant.value) {
    case "success":
      return "mdi:check-circle";
    case "warning":
      return "mdi:alert";
    case "error":
      return "mdi:alert-circle";
    default:
      return null;
  }
});

const variantIconColor = computed(() => {
  switch (state.computedVariant.value) {
    case "success":
      return "text-success-600 dark:text-success-400";
    case "warning":
      return "text-warning-600 dark:text-warning-400";
    case "error":
      return "text-danger-600 dark:text-danger-400";
    default:
      return "";
  }
});

// Password visibility toggle
const showPassword = ref(false);
const isPasswordType = computed(() => props.type === "password");
const computedInputType = computed(() => {
  if (isPasswordType.value && showPassword.value) {
    return "text";
  }
  return props.type;
});

// Nota: rightPadding calculado mas não usado diretamente -
// padding é aplicado via classes condicionais no template

// expor métodos
defineExpose({
  ...state,
  focus: () => inputRef.value?.focus(),
  blur: () => inputRef.value?.blur(),
});
</script>

<template>
  <div
    class="w-full"
    data-testid="torq-input-wrapper"
  >
    <!-- Label - aparece quando há foco ou valor -->
    <label
      v-if="showLabel"
      :for="id"
      class="mb-1 block text-sm font-medium text-gray-900 transition-opacity duration-200 dark:text-gray-100"
    >
      {{ props.label }}
      <span
        v-if="state.isRequired.value"
        class="text-danger-600"
        >*</span
      >
    </label>

    <!-- Input Container com Prefix/Suffix/Ícones -->
    <div class="torq-input-container relative flex items-center">
      <!-- Prefix: Slot custom ou texto simples -->
      <span
        v-if="props.prefix || $slots.prefix"
        class="pointer-events-none absolute left-3 z-10 flex items-center text-sm text-gray-600 select-none dark:text-gray-400"
        data-testid="torq-input-prefix"
      >
        <slot name="prefix">
          {{ props.prefix }}
        </slot>
      </span>

      <!-- Input -->
      <input
        :id="id"
        ref="inputRef"
        :type="computedInputType"
        :value="state.displayValue.value"
        :placeholder="props.placeholder"
        :disabled="state.isDisabled.value"
        :readonly="state.isReadonly.value"
        :required="state.isRequired.value"
        :maxlength="props.maxlength"
        :minlength="props.minlength"
        :name="props.name"
        :autocomplete="props.autocomplete"
        :autofocus="props.autofocus"
        :aria-invalid="
          state.hasError.value || state.computedVariant.value === 'error' ? 'true' : 'false'
        "
        :aria-required="state.isRequired.value"
        :aria-readonly="state.isReadonly.value ? 'true' : undefined"
        :aria-disabled="state.isDisabled.value ? 'true' : undefined"
        :aria-describedby="ariaDescribedBy"
        :aria-label="props.label || undefined"
        :role="inputRole"
        :class="[
          state.classes.value,
          props.prefix || $slots.prefix ? 'pl-10' : '',
          // Padding direito: sempre que houver qualquer elemento no suffix
          variantIcon ||
          state.showClearButton ||
          isPasswordType ||
          props.suffix ||
          $slots.suffix ||
          props.loading
            ? 'pr-10'
            : '',
        ]"
        :data-testid="testId"
        v-bind="filteredAttrs"
        @input="state.handleInput"
        @change="state.handleChange"
        @blur="state.handleBlur"
        @focus="state.handleFocus"
        @click="state.handleClick"
      />

      <!-- Suffix Container (direita) -->
      <div class="pointer-events-none absolute right-3 flex items-center gap-2">
        <!-- Loading Spinner -->
        <div
          v-if="props.loading && !state.isDisabled.value"
          class="pointer-events-auto"
          data-testid="torq-input-loading"
        >
          <TorqIcon
            icon="mdi:loading"
            size="20"
            class="animate-spin text-gray-400"
            aria-label="Carregando"
          />
        </div>

        <!-- Password Visibility Toggle -->
        <button
          v-if="isPasswordType && !state.isDisabled.value && !state.isReadonly.value"
          type="button"
          class="focus:ring-primary-500 pointer-events-auto flex items-center justify-center rounded text-gray-400 transition-colors hover:text-gray-600 focus:ring-2 focus:ring-offset-1 focus:outline-none dark:hover:text-gray-300"
          :aria-label="showPassword ? 'Ocultar senha' : 'Mostrar senha'"
          data-testid="torq-input-password-toggle"
          @click.stop="showPassword = !showPassword"
        >
          <TorqIcon
            :icon="showPassword ? 'mdi:eye-off' : 'mdi:eye'"
            size="20"
          />
        </button>

        <!-- Clear Button -->
        <button
          v-if="state.showClearButton.value"
          type="button"
          class="focus:ring-primary-500 pointer-events-auto flex h-6 w-6 items-center justify-center rounded text-gray-400 transition-colors hover:text-gray-600 focus:ring-2 focus:ring-offset-1 focus:outline-none dark:hover:text-gray-300"
          aria-label="Limpar campo"
          data-testid="torq-input-clear"
          @click.stop="state.handleClear"
        >
          <TorqIcon
            icon="mdi:close-circle"
            size="20"
          />
        </button>

        <!-- Suffix: Slot custom ou texto simples -->
        <span
          v-if="props.suffix || $slots.suffix"
          class="pointer-events-auto text-sm text-gray-600 select-none dark:text-gray-400"
          data-testid="torq-input-suffix"
        >
          <slot name="suffix">
            {{ props.suffix }}
          </slot>
        </span>

        <!-- Ícone de Variante (sempre aparece quando há variante, exceto quando há loading) -->
        <div
          v-if="variantIcon && !state.isDisabled.value && !props.loading"
          :class="variantIconColor"
          data-testid="torq-input-variant-icon"
        >
          <TorqIcon
            :icon="variantIcon"
            size="20"
            :aria-label="
              state.computedVariant.value === 'success'
                ? 'Campo válido'
                : state.computedVariant.value === 'warning'
                  ? 'Atenção necessária'
                  : state.computedVariant.value === 'error'
                    ? 'Campo com erro'
                    : undefined
            "
          />
        </div>
      </div>
    </div>

    <!-- Helper Text / Error Message / Character Counter -->
    <!--
      Espaço fixo reservado para evitar jumps de layout:
      - Altura mínima baseada no tamanho da fonte (text-sm = 14px + line-height 1.5 = ~21px)
      - Adiciona padding para garantir espaço suficiente mesmo quando vazio
      - Usa flex para alinhar conteúdo verticalmente
    -->
    <div
      class="mt-1 flex min-h-[21px] items-start"
      :aria-live="state.hasError.value ? 'assertive' : 'polite'"
    >
      <!-- Error Message -->
      <p
        v-if="state.hasError.value"
        :id="`${id}-error`"
        class="text-danger-600 dark:text-danger-400 flex min-h-[21px] items-center gap-1 text-sm leading-tight"
        data-testid="torq-input-error"
        role="alert"
      >
        <TorqIcon
          icon="mdi:alert-circle"
          size="16"
          class="flex-shrink-0"
        />
        <span>{{ state.error.value }}</span>
      </p>

      <!-- Helper Text (apenas quando não há erro) -->
      <!-- Slot custom para helper ou texto simples -->
      <p
        v-else-if="props.hint || $slots.helper"
        :id="`${id}-hint`"
        class="min-h-[21px] text-sm leading-tight text-gray-500 dark:text-gray-400"
        data-testid="torq-input-hint"
      >
        <slot name="helper">
          {{ props.hint }}
        </slot>
      </p>

      <!-- Character Counter -->
      <div
        v-if="props.showCharacterCount && props.maxlength"
        :id="`${id}-counter`"
        class="ml-auto flex min-h-[21px] items-center justify-end gap-1 text-xs leading-tight text-gray-500 dark:text-gray-400"
        data-testid="torq-input-counter"
      >
        <span
          :class="{
            'text-danger-600 dark:text-danger-400': state.characterCount.value >= props.maxlength,
            'text-warning-600 dark:text-warning-400':
              state.characterCount.value >= props.maxlength * 0.9,
          }"
        >
          {{ state.characterCount.value }} / {{ props.maxlength }}
        </span>
      </div>
    </div>
  </div>
</template>
