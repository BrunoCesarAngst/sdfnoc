<script setup lang="ts">
import { computed } from "vue";
import type { ProductConfig } from "@/types/product-config";
import type { StepSection } from "@/types/product-configurator";
import TorqConfiguratorField from "@/components/configurator/TorqConfiguratorField.vue";
import TorqSection from "@/components/layout/TorqSection.vue";
import { configuratorSectionRecipe } from "@/recipes/configurator/configurator-section";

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

// Classes CSS geradas pelo recipe (ponto único de verdade)
const layoutClass = computed(() => {
  const layout = props.section.layout || "default";
  const columns = props.section.columns || 1;
  return configuratorSectionRecipe(layout, columns).join(" ");
});
</script>

<template>
  <TorqSection
    :title="section.title"
    :description="section.description"
  >
    <div
      :class="layoutClass"
      :data-columns="
        props.section.layout === 'grid' && props.section.columns && props.section.columns > 6
          ? props.section.columns
          : undefined
      "
      class="torq-configurator-grid"
    >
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

<style scoped>
.torq-configurator-grid[data-columns] {
  grid-template-columns: repeat(attr(data-columns number), minmax(0, 1fr));
}
</style>
