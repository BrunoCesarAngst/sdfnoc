<script setup lang="ts">
import { ref, computed, watch } from "vue";
import type { OpportunityFilters, OpportunityStageId } from "../../types/opportunities";
import { TorqBtn, TorqComboField, TorqInput, TorqDateField } from "@torq/ds";

defineOptions({
  name: "OpportunityFilters",
});

interface Props {
  modelValue: OpportunityFilters;
  stages: Array<{ id: OpportunityStageId; name: string }>;
  owners: Array<{ id: string; name: string }>;
  origins: string[];
  campaigns: string[];
  cities: string[];
}

const props = defineProps<Props>();

const emit = defineEmits<{
  "update:modelValue": [filters: OpportunityFilters];
  filter: [];
}>();

const localFilters = ref<OpportunityFilters>({ ...props.modelValue });

// Sincronizar quando props mudarem
watch(
  () => props.modelValue,
  (newFilters: OpportunityFilters) => {
    localFilters.value = { ...newFilters };
  },
  { deep: true },
);

// Opções para os selects
const stageOptions = computed(() => [
  { value: "all", label: "TODAS" },
  ...props.stages.map((s: { id: OpportunityStageId; name: string }) => ({
    value: s.id,
    label: s.name,
  })),
]);

const ownerOptions = computed(() => [
  { value: "all", label: "TODOS" },
  ...props.owners.map((o: { id: string; name: string }) => ({ value: o.id, label: o.name })),
]);

const originOptions = computed(() => [
  { value: "all", label: "TODAS" },
  ...props.origins.map((origin: string) => ({ value: origin, label: origin })),
]);

const campaignOptions = computed(() => [
  { value: "all", label: "TODAS" },
  ...props.campaigns.map((campaign: string) => ({ value: campaign, label: campaign })),
]);

const cityOptions = computed(() => [
  { value: "all", label: "TODAS" },
  ...props.cities.map((city: string) => ({ value: city, label: city })),
]);

function handleFilterChange() {
  emit("update:modelValue", { ...localFilters.value });
  emit("filter");
}

function handleClearFilters() {
  localFilters.value = {
    stageId: "all",
    ownerId: "all",
    status: "all",
    origin: "all",
    campaign: "all",
    city: "all",
    name: "",
    company: "",
    dateFrom: undefined,
    dateTo: undefined,
  };
  handleFilterChange();
}
</script>

<template>
  <div class="space-y-1.5">
    <!-- Primeira linha: Dropdowns -->
    <div class="grid grid-cols-6 gap-2">
      <div>
        <TorqComboField
          v-model="localFilters.stageId"
          label="Etapa:"
          :itens="stageOptions"
          item-text="label"
          item-value="value"
          hint="TODAS"
          dense
          @update:model-value="handleFilterChange"
        />
      </div>
      <div>
        <TorqComboField
          v-model="localFilters.ownerId"
          label="Vendedor:"
          :itens="ownerOptions"
          item-text="label"
          item-value="value"
          hint="TODOS"
          dense
          @update:model-value="handleFilterChange"
        />
      </div>
      <div>
        <TorqComboField
          v-model="localFilters.status"
          label="Status:"
          :itens="[
            { value: 'all', label: 'TODOS' },
            { value: 'red', label: 'Tarefa Atrasada' },
            { value: 'yellow', label: 'Sem Tarefa Agendada' },
            { value: 'green', label: 'Agendada para Hoje' },
            { value: 'blue', label: 'Tarefa no Futuro' },
          ]"
          item-text="label"
          item-value="value"
          hint="TODOS"
          dense
          @update:model-value="handleFilterChange"
        />
      </div>
      <div>
        <TorqComboField
          v-model="localFilters.origin"
          label="Origem:"
          :itens="originOptions"
          item-text="label"
          item-value="value"
          hint="TODAS"
          dense
          @update:model-value="handleFilterChange"
        />
      </div>
      <div>
        <TorqComboField
          v-model="localFilters.campaign"
          label="Campanha:"
          :itens="campaignOptions"
          item-text="label"
          item-value="value"
          hint="TODAS"
          dense
          @update:model-value="handleFilterChange"
        />
      </div>
      <div>
        <TorqComboField
          v-model="localFilters.city"
          label="Cidade:"
          :itens="cityOptions"
          item-text="label"
          item-value="value"
          hint="TODAS"
          dense
          @update:model-value="handleFilterChange"
        />
      </div>
    </div>

    <!-- Segunda linha: Campos de texto e datas -->
    <div class="grid grid-cols-7 items-end gap-2">
      <div>
        <TorqInput
          v-model="localFilters.name"
          label="Nome:"
          placeholder="Nome:"
          size="sm"
          @input="handleFilterChange"
        />
      </div>
      <div>
        <TorqInput
          v-model="localFilters.company"
          label="Empresa:"
          placeholder="Empresa:"
          size="sm"
          @input="handleFilterChange"
        />
      </div>
      <div>
        <TorqDateField
          v-model="localFilters.dateFrom"
          label="De:"
          placeholder="De: dd/mm/aaaa"
          @update:model-value="handleFilterChange"
        />
      </div>
      <div>
        <TorqDateField
          v-model="localFilters.dateTo"
          label="até:"
          placeholder="até: dd/mm/aaaa"
          @update:model-value="handleFilterChange"
        />
      </div>
      <div class="col-span-3 flex items-end justify-end">
        <TorqBtn
          variant="secondary"
          size="sm"
          @click="handleClearFilters"
        >
          Limpar Filtros
        </TorqBtn>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Compactar campos de data */
:deep(div.w-full.py-1) {
  padding-top: 0;
  padding-bottom: 0;
}

:deep(div.w-full.py-1 label) {
  margin-bottom: 0.25rem;
  font-size: 0.875rem;
}

:deep(div.w-full.py-1 input) {
  padding-top: 0.375rem;
  padding-bottom: 0.375rem;
  height: 2rem;
  font-size: 0.875rem;
}

/* Compactar labels dos campos */
:deep(.torq-combofield-wrapper label),
:deep(.torq-input-wrapper label) {
  font-size: 0.875rem;
  margin-bottom: 0.25rem;
}

/* Garantir que todos os campos tenham a mesma altura */
:deep(.torq-combofield-wrapper),
:deep(.torq-input-wrapper) {
  display: flex;
  flex-direction: column;
}
</style>
