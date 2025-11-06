<script setup lang="ts">
import TorqInput from "./TorqInput.vue";
import { useTorqMoneyField, type UseTorqMoneyFieldProps } from "../composables/useTorqMoneyField";

interface Props extends UseTorqMoneyFieldProps {
  dense?: boolean;
  rounded?: boolean;
  hint?: string;
  persistentHint?: boolean;
  maxlength?: number;
}

const props = withDefaults(defineProps<Props>(), {
  value: null,
  habilitado: false,
  readonly: false,
  label: "",
  visualizar: "",
  editar: "",
  obrigatorio: false,
  clearable: false,
  prefix: "",
  suffix: "",
  decimais: 2,
  separadorDecimal: undefined,
  atributoRegras: undefined,
  valorMaximo: false,
  valorMinimo: false,
  obrigaDirty: false,
  dense: false,
  rounded: false,
  hint: "",
  persistentHint: false,
  maxlength: 18,
});

const emit = defineEmits<{
  (e: "update:modelValue", v: number | null): void;
  (e: "input", v: number | null): void;
  (e: "change", v: number | null): void;
  (e: "alterouCampoRegras", v: number | null, atributo: unknown): void;
  (e: "click", event?: MouseEvent): void;
  (e: "clear", event?: MouseEvent): void;
  (e: "blur"): void;
  (e: "focus", focused: boolean): void;
}>();

const state = useTorqMoneyField(props, (event: string, ...args: unknown[]) => {
  // Repassa eventos do composable
  if (event === "update:modelValue") emit("update:modelValue", args[0] as number | null);
  if (event === "input") emit("input", args[0] as number | null);
  if (event === "change") emit("change", args[0] as number | null);
  if (event === "alterouCampoRegras") emit("alterouCampoRegras", args[0] as number | null, args[1]);
  if (event === "click") emit("click", args[0] as MouseEvent | undefined);
  if (event === "clear") emit("clear", args[0] as MouseEvent | undefined);
  if (event === "blur") emit("blur");
  if (event === "focus") emit("focus", args[0] as boolean);
});

defineOptions({ name: "TorqMoneyField" });
</script>

<template>
  <div v-if="state.visible.value" class="w-full" data-testid="torq-moneyfield-wrapper">
    <div class="mb-1">
      <label v-if="label" :for="state.id" class="block text-sm font-medium text-fg mb-1">
        {{ label }}
        <span v-if="obrigatorio" class="text-danger-600">*</span>
      </label>
    </div>

    <div
      class="flex items-center rounded-md border bg-white transition-colors"
      :class="[
        state.error.value
          ? 'border-danger-600 ring-2 ring-danger-300'
          : 'border-gray-300 focus-within:border-primary-500 focus-within:ring-2 focus-within:ring-primary-300',
        state.editable.value ? '' : 'opacity-60',
        dense ? 'h-10' : 'h-12',
        rounded ? 'rounded-lg' : 'rounded-md',
      ]"
    >
      <span v-if="prefix" class="px-2 text-gray-400 select-none">{{ prefix }}</span>

      <TorqInput
        :id="state.id"
        :value="state.display.value"
        :placeholder="hint"
        :disabled="!state.editable.value"
        :readonly="readonly"
        :maxlength="maxlength"
        class="flex-1 border-none focus:ring-0"
        @input="(v: any) => state.handleInput({ target: { value: v } } as any)"
        @change="state.handleChange"
        @blur="state.handleBlur"
        @focus="state.handleFocus"
        @click="state.handleClick"
      />

      <span v-if="suffix" class="px-2 text-gray-400 select-none">{{ suffix }}</span>

      <button
        v-if="clearable && state.display.value && state.editable.value"
        type="button"
        class="flex items-center justify-center w-6 h-6 mr-2 p-0 border-none rounded bg-transparent text-gray-400 cursor-pointer transition-all hover:bg-gray-100 hover:text-gray-600 active:bg-gray-200"
        data-testid="torq-moneyfield-clear"
        @click="state.handleClear()"
      >
        ✕
      </button>
    </div>

    <div v-if="state.error.value" class="mt-1">
      <p :id="`${state.id}-error`" class="text-xs text-danger-600 flex items-start gap-1">
        <span>{{ state.error.value }}</span>
      </p>
    </div>

    <div v-if="persistentHint && hint && !state.error.value" class="mt-1">
      <p class="text-xs text-gray-500">{{ hint }}</p>
    </div>
  </div>
</template>
