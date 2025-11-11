<script setup lang="ts">
import { computed } from "vue";
import type { StepSection } from "../types/product-configurator";
import type { ProductConfig } from "../types/product-config";
import TorqSection from "./TorqSection.vue";
import TorqConfiguratorField from "./TorqConfiguratorField.vue";

defineOptions({
  name: "TorqConfiguratorSection",
});

export interface TorqConfiguratorSectionProps {
  /** Configuração da seção */
  section: StepSection;
  /** Dados do produto */
  modelValue: ProductConfig;
  /** Erros de validação por campo */
  fieldErrors?: Record<string, string[]>;
  /** Avisos de validação por campo */
  fieldWarnings?: Record<string, string[]>;
}

const props = withDefaults(defineProps<TorqConfiguratorSectionProps>(), {
  fieldErrors: () => ({}),
  fieldWarnings: () => ({}),
});

const emit = defineEmits<{
  (e: "update:modelValue", value: ProductConfig): void;
  (e: "field-change", value: unknown, fieldId: string): void;
}>();

// Layout da seção
const layoutClass = computed(() => {
  if (props.section.layout === "grid") {
    const columns = props.section.columns || 1;
    return `grid grid-cols-1 md:grid-cols-${columns} gap-4`;
  }
  if (props.section.layout === "column") {
    return "flex flex-col gap-4";
  }
  return "space-y-4";
});
</script>

<template>
  <TorqSection :title="section.title" :description="section.description">
    <div :class="layoutClass">
      <TorqConfiguratorField
        v-for="field in section.fields"
        :key="field.id"
        :field="field"
        :model-value="modelValue"
        :errors="fieldErrors[field.id]"
        :warnings="fieldWarnings[field.id]"
        @update:model-value="emit('update:modelValue', $event)"
        @change="(value, _field, fieldId) => emit('field-change', value, fieldId || field.id)"
      />
    </div>
  </TorqSection>
</template>
