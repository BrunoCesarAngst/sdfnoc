<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { schemas } from "@/configurator/schemas";
import { useConfigurator } from "@/stores/configurator";
import type { ProductSchema } from "@/types/configurator";
import { TorqComboField } from "@torq/ds";
import ConfiguratorCanvas from "@/components/configurator/ConfiguratorCanvas.vue";
import ConstraintPanel from "@/components/configurator/ConstraintPanel.vue";
import ProposalSummary from "@/components/configurator/ProposalSummary.vue";

const schemaId = ref(schemas[0].id);

const schema = computed<ProductSchema>(
  () => schemas.find((s) => s.id === schemaId.value) as ProductSchema,
);

const { state } = useConfigurator(schema.value);

// Reinstancia a store quando troca schema
watch(
  () => schema.value,
  () => {
    const newStore = useConfigurator(schema.value);
    Object.assign(state, newStore.state);
  },
);

const schemaOptions = computed(() =>
  schemas.map((s: ProductSchema) => ({ value: s.id, label: s.name })),
);

const selectedSchemaOption = computed({
  get: () =>
    schemaOptions.value.find((o: { value: string; label: string }) => o.value === schemaId.value) ||
    null,
  set: (val: { value: string; label: string } | null) => {
    if (val) {
      schemaId.value = val.value;
    }
  },
});
</script>

<template>
  <main class="min-h-screen bg-gray-50 p-4 md:p-8 dark:bg-gray-900">
    <div class="mx-auto max-w-7xl space-y-6">
      <header class="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <h1 class="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Playground do Configurador Genérico
        </h1>
        <div class="flex items-center gap-2">
          <label class="text-sm text-gray-700 dark:text-gray-300">Schema:</label>
          <TorqComboField
            :model-value="selectedSchemaOption"
            :items="schemaOptions"
            item-text="label"
            item-value="value"
            class="w-64"
            @update:model-value="selectedSchemaOption = $event"
          />
        </div>
      </header>

      <ConfiguratorCanvas
        :schema="schema"
        :model-value="state.values"
        @update:model-value="state.values = $event"
      />

      <div class="grid gap-4 md:grid-cols-2">
        <ConstraintPanel :errors="state.errors" />
        <ProposalSummary
          :schema="schema"
          :state="state"
        />
      </div>
    </div>
  </main>
</template>
