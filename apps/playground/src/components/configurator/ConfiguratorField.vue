<script setup lang="ts">
import { computed } from "vue";
import type { AttributeDef } from "@/types/configurator";
import { TorqInput, TorqComboField, TorqCheckbox } from "@torq/ds";

interface Props {
  attr: AttributeDef;
  modelValue: unknown;
  disabled?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  disabled: false,
});

const emit = defineEmits<{
  (e: "update:modelValue", value: unknown): void;
}>();

const localValue = computed({
  get: () => props.modelValue,
  set: (v: unknown) => emit("update:modelValue", v),
});

// Para TorqComboField, precisa converter para o formato esperado
const comboValue = computed({
  get: () => {
    if (props.attr.type === "enum" && props.attr.enumValues) {
      const val = props.modelValue as string;
      return props.attr.enumValues.find((v: string) => v === val)
        ? { value: val, label: val }
        : null;
    }
    return null;
  },
  set: (v: { value: string; label: string } | null) => {
    emit("update:modelValue", v?.value ?? "");
  },
});

const comboItems = computed(() => {
  if (props.attr.type === "enum" && props.attr.enumValues) {
    return props.attr.enumValues.map((v: string) => ({ value: v, label: v }));
  }
  return [];
});
</script>

<template>
  <!-- Campo String -->
  <TorqInput
    v-if="attr.type === 'string'"
    :model-value="String(localValue ?? '')"
    :disabled="disabled || attr.readOnly"
    @update:model-value="localValue = $event"
  />

  <!-- Campo Number -->
  <TorqInput
    v-else-if="attr.type === 'number'"
    type="number"
    :model-value="String(localValue ?? 0)"
    :disabled="disabled || attr.readOnly"
    :min="attr.min"
    :max="attr.max"
    @update:model-value="localValue = $event ? Number($event) : 0"
  />

  <!-- Campo Enum (Select) -->
  <TorqComboField
    v-else-if="attr.type === 'enum'"
    :model-value="comboValue"
    :items="comboItems"
    item-text="label"
    item-value="value"
    :habilitado="!disabled && !attr.readOnly"
    @update:model-value="comboValue = $event"
  />

  <!-- Campo Boolean (Checkbox) -->
  <TorqCheckbox
    v-else-if="attr.type === 'boolean'"
    :model-value="Boolean(localValue ?? false)"
    :disabled="disabled || attr.readOnly"
    @update:model-value="localValue = $event"
  />
</template>

