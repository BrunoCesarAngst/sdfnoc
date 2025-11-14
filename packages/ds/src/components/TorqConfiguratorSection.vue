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

// Mapeamento de classes de grid para evitar interpolação de strings
const gridColsClasses: Record<number, string> = {
  1: "md:grid-cols-1",
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "md:grid-cols-4",
  5: "md:grid-cols-5",
  6: "md:grid-cols-6",
};

// Layout da seção
const layoutClass = computed(() => {
  if (props.section.layout === "grid") {
    const columns = Math.max(1, props.section.columns || 1); // Garantir valor mínimo de 1
    // Para valores comuns (1-6), usar classes Tailwind
    // Para valores maiores ou customizados, usar CSS Grid dinâmico
    if (columns >= 1 && columns <= 6 && gridColsClasses[columns]) {
      return `grid grid-cols-1 ${gridColsClasses[columns]} gap-4`;
    }
    // Para valores maiores ou inválidos, usar CSS Grid com auto-fit e minmax
    return "grid grid-cols-1 md:grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-4";
  }
  if (props.section.layout === "column") {
    return "flex flex-col gap-4";
  }
  return "space-y-4";
});

// Estilo dinâmico para grid com número de colunas customizado (> 6)
const gridStyle = computed(() => {
  if (props.section.layout === "grid" && props.section.columns) {
    const columns = Math.max(1, props.section.columns); // Garantir valor mínimo de 1
    if (columns > 6) {
      return {
        gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
      };
    }
  }
  return {};
});
</script>

<template>
  <TorqSection :title="section.title" :description="section.description">
    <div :class="layoutClass" :style="gridStyle">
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
