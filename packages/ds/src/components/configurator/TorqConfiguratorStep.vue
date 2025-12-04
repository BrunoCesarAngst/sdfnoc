<script setup lang="ts">
import { computed, ref } from "vue";
import type { ConfiguratorStep } from "@/types/product-configurator";
import type { ProductConfig } from "@/types/product-config";
import TorqTabs from "@/components/navigation/TorqTabs.vue";
import TorqConfiguratorSection from "@/components/configurator/TorqConfiguratorSection.vue";
import TorqCard from "@/components/layout/TorqCard.vue";
import { configuratorStepRecipe } from "@/recipes/configurator/configurator-step";

defineOptions({
  name: "TorqConfiguratorStep",
});

export interface TorqConfiguratorStepProps {
  /** Configuração da etapa */
  step: ConfiguratorStep;
  /** Dados do produto */
  modelValue: ProductConfig;
  /** Erros de validação por campo */
  fieldErrors?: Record<string, string[]>;
  /** Avisos de validação por campo */
  fieldWarnings?: Record<string, string[]>;
}

const props = withDefaults(defineProps<TorqConfiguratorStepProps>(), {
  fieldErrors: () => ({}),
  fieldWarnings: () => ({}),
});

const emit = defineEmits<{
  (e: "update:modelValue", value: ProductConfig): void;
  (e: "field-change", value: unknown, fieldId: string): void;
}>();

// Verificar se etapa usa tabs
const hasTabs = computed(() => props.step.tabs && props.step.tabs.length > 0);

// Tab ativa (quando usa tabs)
const activeTabId = ref<string | number | undefined>(
  hasTabs.value && props.step.tabs ? props.step.tabs[0]?.id : undefined,
);

// Tab ativa (objeto completo)
const activeTab = computed(() => {
  if (!hasTabs.value || !props.step.tabs) return null;
  return props.step.tabs.find((t) => t.id === activeTabId.value) || props.step.tabs[0] || null;
});

// Classes CSS geradas pelo recipe (ponto único de verdade)
const recipe = computed(() => configuratorStepRecipe());
</script>

<template>
  <div class="torq-configurator-step">
    <!-- Descrição da etapa -->
    <div
      v-if="step.description"
      class="mb-6"
    >
      <p :class="recipe.description">{{ step.description }}</p>
    </div>

    <!-- Etapa com tabs -->
    <div
      v-if="hasTabs && step.tabs"
      class="space-y-4"
    >
      <TorqTabs
        v-model="activeTabId"
        :items="step.tabs.map((t) => ({ id: t.id, label: t.label, icon: t.icon }))"
        :closable="false"
      />
      <!-- Conteúdo da tab ativa -->
      <div
        v-if="activeTab"
        class="space-y-6 pt-4"
      >
        <TorqConfiguratorSection
          v-for="section in activeTab.sections"
          :key="section.id"
          :section="section"
          :model-value="modelValue"
          :field-errors="fieldErrors"
          :field-warnings="fieldWarnings"
          @update:model-value="emit('update:modelValue', $event)"
          @field-change="(value, fieldId) => emit('field-change', value, fieldId)"
        />
      </div>
    </div>

    <!-- Etapa sem tabs (seções diretas) -->
    <div
      v-else-if="step.sections"
      class="space-y-6"
    >
      <TorqConfiguratorSection
        v-for="section in step.sections"
        :key="section.id"
        :section="section"
        :model-value="modelValue"
        :field-errors="fieldErrors"
        :field-warnings="fieldWarnings"
        @update:model-value="emit('update:modelValue', $event)"
        @field-change="(value, fieldId) => emit('field-change', value, fieldId)"
      />
    </div>

    <!-- Etapa vazia -->
    <TorqCard
      v-else
      padding="lg"
    >
      <p :class="recipe.emptyState">Esta etapa não possui configurações disponíveis.</p>
    </TorqCard>
  </div>
</template>

<style scoped>
.torq-configurator-step {
  @apply w-full;
}
</style>
