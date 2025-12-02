<script setup lang="ts">
import { computed } from "vue";
import type { ProductSchema } from "@/types/configurator";
import { TorqCard } from "@torq/ds";
import ConfiguratorField from "./ConfiguratorField.vue";

interface Props {
  schema: ProductSchema;
  modelValue: Record<string, unknown>;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  (e: "update:modelValue", v: Record<string, unknown>): void;
}>();

const local = computed({
  get: () => props.modelValue,
  set: (v) => emit("update:modelValue", v),
});

function getValue(compCode: string, attrKey: string): unknown {
  return local.value[`${compCode}.${attrKey}`];
}

function setValue(compCode: string, attrKey: string, value: unknown): void {
  const newValues = { ...local.value };
  newValues[`${compCode}.${attrKey}`] = value;
  emit("update:modelValue", newValues);
}
</script>

<template>
  <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
    <TorqCard
      v-for="comp in schema.components"
      :key="comp.code"
      class="p-4"
    >
      <h3 class="mb-3 text-lg font-semibold text-gray-900 dark:text-gray-100">
        {{ comp.name }}
      </h3>
      <div class="space-y-3">
        <div
          v-for="a in comp.attributes"
          :key="a.key"
          class="flex flex-col gap-1"
        >
          <label class="text-sm font-medium text-gray-700 dark:text-gray-300">
            {{ a.label }}
            <span
              v-if="a.required"
              class="text-danger-600"
              >*</span
            >
          </label>
          <ConfiguratorField
            :attr="a"
            :model-value="getValue(comp.code, a.key)"
            @update:model-value="setValue(comp.code, a.key, $event)"
          />
          <small
            v-if="a.unit"
            class="text-xs text-gray-500 dark:text-gray-400"
          >
            {{ a.unit }}
          </small>
        </div>
      </div>
    </TorqCard>
  </div>
</template>
