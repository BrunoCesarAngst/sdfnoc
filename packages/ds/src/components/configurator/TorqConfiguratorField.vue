<script setup lang="ts">
import { computed, ref } from "vue";
import type { StepField } from "@/types/product-configurator";
import type { ProductConfig } from "@/types/product-config";
import TorqTextField from "@/components/form/TorqTextField.vue";
import TorqComboField from "@/components/form/TorqComboField.vue";
import TorqMoneyField from "@/components/form/TorqMoneyField.vue";
import TorqDateField from "@/components/form/TorqDateField.vue";
import TorqCheckbox from "@/components/form/TorqCheckbox.vue";
import TorqSwitch from "@/components/form/TorqSwitch.vue";
import TorqSlider from "@/components/form/TorqSlider.vue";
import TorqAlert from "@/components/feedback/TorqAlert.vue";
import TorqDataTable from "@/components/data-display/TorqDataTable.vue";
import TorqBtn from "@/components/base/TorqBtn.vue";
import TorqIcon from "@/components/base/TorqIcon.vue";
import TorqDialog from "@/components/feedback/TorqDialog.vue";
import TorqCard from "@/components/layout/TorqCard.vue";
import TorqToolbar from "@/components/overlay/TorqToolbar.vue";
import type { DataTableColumn } from "@/composables/data-display/useTorqDataTable";
import { getValueByPath, setValueByPath } from "@/utils/object-path";
import { configuratorFieldRecipe } from "@/recipes/configurator/configurator-field";

defineOptions({
  name: "TorqConfiguratorField",
});

export interface TorqConfiguratorFieldProps {
  /** Configuração do campo */
  field: StepField;
  /** Dados do produto */
  modelValue: ProductConfig;
  /** Erros de validação */
  errors?: string[];
  /** Avisos de validação */
  warnings?: string[];
}

const props = withDefaults(defineProps<TorqConfiguratorFieldProps>(), {
  errors: () => [],
  warnings: () => [],
});

const emit = defineEmits<{
  (e: "update:modelValue", value: ProductConfig): void;
  (e: "change", value: unknown, field: StepField, fieldId?: string): void;
}>();

// Classes CSS geradas pelo recipe (ponto único de verdade)
const recipe = computed(() => configuratorFieldRecipe());

// Obter valor do campo com type casting apropriado
const fieldValue = computed<unknown>({
  get: () => {
    const value = getNestedValue(props.modelValue, props.field.path);
    // Type casting baseado no tipo do campo
    if (
      props.field.type === "number" ||
      props.field.type === "money" ||
      props.field.type === "slider"
    ) {
      return typeof value === "number" ? value : (null as unknown);
    }
    if (props.field.type === "checkbox" || props.field.type === "switch") {
      return typeof value === "boolean" ? value : (false as unknown);
    }
    if (props.field.type === "date") {
      return typeof value === "string" ? value : (undefined as unknown);
    }
    if (props.field.type === "select") {
      return value ?? (null as unknown);
    }
    return typeof value === "string" || typeof value === "number" ? value : ("" as unknown);
  },
  set: (value: unknown) => {
    const newData = { ...props.modelValue };
    setNestedValue(newData, props.field.path, value);
    emit("update:modelValue", newData);
    emit("change", value, props.field, props.field.id);
    props.field.onChange?.(value, newData);
  },
});

// Verificar se campo está visível
const isVisible = computed(() => {
  if (props.field.visible === undefined) return true;
  if (typeof props.field.visible === "boolean") return props.field.visible;
  return props.field.visible(props.modelValue);
});

// Verificar se campo está desabilitado
const isDisabled = computed(() => {
  if (props.field.disabled) return true;
  if (props.field.rules?.disabledByRule) {
    return props.field.rules.disabledByRule(props.modelValue);
  }
  return false;
});

// Verificar se campo é obrigatório
const isRequired = computed(() => {
  if (props.field.required) return true;
  if (props.field.rules?.requiredByRule) {
    return props.field.rules.requiredByRule(props.modelValue);
  }
  return false;
});

// Obter opções (pode ser dinâmico baseado em regras)
const fieldOptions = computed(() => {
  if (props.field.type !== "select") return props.field.options || [];
  if (props.field.rules?.optionsByRule) {
    return props.field.rules.optionsByRule(props.modelValue);
  }
  return props.field.options || [];
});

// Helper para obter valor aninhado
function getNestedValue(obj: unknown, path: string): unknown {
  return getValueByPath(obj, path);
}

// Helper para definir valor aninhado
function setNestedValue(obj: Record<string, unknown>, path: string, value: unknown): void {
  setValueByPath(obj, path, value);
}

// Configuração de colunas e campos para listas
const listColumns = computed<DataTableColumn[]>(() => {
  const itemType = (props.field.config?.itemType as string) || "generic";

  if (itemType === "mechanical") {
    return [
      { key: "nome", label: "Nome", sortable: true },
      { key: "material", label: "Material", sortable: true },
      { key: "acabamento", label: "Acabamento", sortable: true },
      { key: "pesoKg", label: "Peso (kg)", sortable: true, align: "right" },
      { key: "custoUnitarioBRL", label: "Custo Unit. (BRL)", sortable: true, align: "right" },
      { key: "fornecedor", label: "Fornecedor", sortable: true },
      { key: "prazoEntregaDias", label: "Prazo (dias)", sortable: true, align: "right" },
    ];
  } else if (itemType === "electrical") {
    return [
      { key: "nome", label: "Nome", sortable: true },
      { key: "tipo", label: "Tipo", sortable: true },
      { key: "tensaoV", label: "Tensão (V)", sortable: true, align: "right" },
      { key: "correnteA", label: "Corrente (A)", sortable: true, align: "right" },
      { key: "potenciaW", label: "Potência (W)", sortable: true, align: "right" },
      { key: "fase", label: "Fase", sortable: true },
      { key: "custoUnitarioBRL", label: "Custo Unit. (BRL)", sortable: true, align: "right" },
      { key: "fornecedor", label: "Fornecedor", sortable: true },
    ];
  } else if (itemType === "hydraulic") {
    return [
      { key: "nome", label: "Nome", sortable: true },
      { key: "tipo", label: "Tipo", sortable: true },
      { key: "pressaoNominalBar", label: "Pressão Nom. (bar)", sortable: true, align: "right" },
      { key: "pressaoMaxBar", label: "Pressão Máx. (bar)", sortable: true, align: "right" },
      { key: "vazaoLPM", label: "Vazão (LPM)", sortable: true, align: "right" },
      { key: "custoUnitarioBRL", label: "Custo Unit. (BRL)", sortable: true, align: "right" },
      { key: "fornecedor", label: "Fornecedor", sortable: true },
    ];
  }

  // Colunas genéricas
  return [
    { key: "nome", label: "Nome", sortable: true },
    { key: "id", label: "ID", sortable: true },
  ];
});

// Colunas com ações
const columnsWithActions = computed<DataTableColumn[]>(() => {
  const cols = listColumns.value;
  return [
    ...cols,
    {
      key: "__actions__",
      label: "Ações",
      width: "120px",
      fixed: "right" as const,
      sortable: false,
    },
  ];
});

const listFields = computed(() => {
  const itemType = (props.field.config?.itemType as string) || "generic";

  if (itemType === "mechanical") {
    return [
      { id: "nome", value: "nome", text: "Nome", tipo: "text", obrigatorio: true },
      { id: "material", value: "material", text: "Material", tipo: "text", obrigatorio: true },
      { id: "acabamento", value: "acabamento", text: "Acabamento", tipo: "text" },
      {
        id: "pesoKg",
        value: "pesoKg",
        text: "Peso (kg)",
        tipo: "decimal",
        obrigatorio: true,
        decimais: 2,
      },
      {
        id: "custoUnitarioBRL",
        value: "custoUnitarioBRL",
        text: "Custo Unit. (BRL)",
        tipo: "decimal",
        obrigatorio: true,
        decimais: 2,
      },
      {
        id: "fornecedor",
        value: "fornecedor",
        text: "Fornecedor",
        tipo: "text",
        obrigatorio: true,
      },
      {
        id: "prazoEntregaDias",
        value: "prazoEntregaDias",
        text: "Prazo (dias)",
        tipo: "number",
        obrigatorio: true,
      },
    ];
  } else if (itemType === "electrical") {
    return [
      { id: "nome", value: "nome", text: "Nome", tipo: "text", obrigatorio: true },
      { id: "tipo", value: "tipo", text: "Tipo", tipo: "text", obrigatorio: true },
      { id: "tensaoV", value: "tensaoV", text: "Tensão (V)", tipo: "number", obrigatorio: true },
      {
        id: "correnteA",
        value: "correnteA",
        text: "Corrente (A)",
        tipo: "decimal",
        obrigatorio: true,
        decimais: 2,
      },
      {
        id: "potenciaW",
        value: "potenciaW",
        text: "Potência (W)",
        tipo: "decimal",
        obrigatorio: true,
        decimais: 2,
      },
      { id: "fase", value: "fase", text: "Fase", tipo: "text", obrigatorio: true },
      {
        id: "custoUnitarioBRL",
        value: "custoUnitarioBRL",
        text: "Custo Unit. (BRL)",
        tipo: "decimal",
        obrigatorio: true,
        decimais: 2,
      },
      {
        id: "fornecedor",
        value: "fornecedor",
        text: "Fornecedor",
        tipo: "text",
        obrigatorio: true,
      },
    ];
  } else if (itemType === "hydraulic") {
    return [
      { id: "nome", value: "nome", text: "Nome", tipo: "text", obrigatorio: true },
      { id: "tipo", value: "tipo", text: "Tipo", tipo: "text", obrigatorio: true },
      {
        id: "pressaoNominalBar",
        value: "pressaoNominalBar",
        text: "Pressão Nom. (bar)",
        tipo: "number",
        obrigatorio: true,
      },
      {
        id: "pressaoMaxBar",
        value: "pressaoMaxBar",
        text: "Pressão Máx. (bar)",
        tipo: "number",
        obrigatorio: true,
      },
      {
        id: "vazaoLPM",
        value: "vazaoLPM",
        text: "Vazão (LPM)",
        tipo: "decimal",
        obrigatorio: true,
        decimais: 1,
      },
      {
        id: "custoUnitarioBRL",
        value: "custoUnitarioBRL",
        text: "Custo Unit. (BRL)",
        tipo: "decimal",
        obrigatorio: true,
        decimais: 2,
      },
      {
        id: "fornecedor",
        value: "fornecedor",
        text: "Fornecedor",
        tipo: "text",
        obrigatorio: true,
      },
    ];
  }

  // Campos genéricos
  return [{ id: "nome", value: "nome", text: "Nome", tipo: "text", obrigatorio: true }];
});

// Estado para diálogo de edição/criação
const dialogOpen = ref(false);
const editingItem = ref<Record<string, unknown> | null>(null);
const formData = ref<Record<string, unknown>>({});

// Handlers para operações CRUD em listas
function handleListCreate(): void {
  editingItem.value = null;
  formData.value = {};
  dialogOpen.value = true;
}

function handleListEdit(item: Record<string, unknown>): void {
  editingItem.value = item;
  formData.value = { ...item };
  dialogOpen.value = true;
}

function handleListDelete(id: string | number): void {
  const currentList = Array.isArray(fieldValue.value)
    ? [...(fieldValue.value as Record<string, unknown>[])]
    : [];
  const updatedList = currentList.filter((i) => i.id !== id);
  const newData = { ...props.modelValue };
  setValueByPath(newData, props.field.path, updatedList);
  emit("update:modelValue", newData);
  emit("change", updatedList, props.field, props.field.id);
}

function handleListSave(): void {
  const currentList = Array.isArray(fieldValue.value)
    ? [...(fieldValue.value as Record<string, unknown>[])]
    : [];
  const newData = { ...props.modelValue };

  if (editingItem.value) {
    // Atualizar item existente
    const index = currentList.findIndex((i) => i.id === editingItem.value?.id);
    if (index >= 0) {
      currentList[index] = { ...formData.value };
      setValueByPath(newData, props.field.path, currentList);
      emit("update:modelValue", newData);
      emit("change", currentList, props.field, props.field.id);
    }
  } else {
    // Criar novo item
    const newItem = { ...formData.value, id: `temp-${Date.now()}` };
    const updatedList = [...currentList, newItem];
    setValueByPath(newData, props.field.path, updatedList);
    emit("update:modelValue", newData);
    emit("change", updatedList, props.field, props.field.id);
  }

  dialogOpen.value = false;
  editingItem.value = null;
  formData.value = {};
}

function handleListCancel(): void {
  dialogOpen.value = false;
  editingItem.value = null;
  formData.value = {};
}

// Obter campos do formulário baseado no tipo de item
const formFields = computed(() => {
  return listFields.value;
});
</script>

<template>
  <div
    v-if="isVisible"
    class="torq-configurator-field"
  >
    <!-- Campo de texto -->
    <TorqTextField
      v-if="props.field.type === 'text'"
      v-model="fieldValue as string | number | null | undefined"
      :label="props.field.label"
      :hint="props.field.hint"
      :required="isRequired"
      :disabled="isDisabled"
      :pattern="props.field.pattern"
      :maxlength="props.field.max"
    />

    <!-- Campo numérico -->
    <TorqTextField
      v-else-if="props.field.type === 'number'"
      v-model="fieldValue as string | number | null | undefined"
      :label="props.field.label"
      :hint="props.field.hint"
      :required="isRequired"
      :disabled="isDisabled"
    />

    <!-- Campo monetário -->
    <TorqMoneyField
      v-else-if="props.field.type === 'money'"
      v-model="fieldValue as number | string | null | undefined"
      :label="props.field.label"
      :hint="props.field.hint"
      :required="isRequired"
      :disabled="isDisabled"
    />

    <!-- Campo de data -->
    <TorqDateField
      v-else-if="props.field.type === 'date'"
      v-model="fieldValue as string | undefined"
      :label="props.field.label"
      :hint="props.field.hint"
      :required="isRequired"
      :disabled="isDisabled"
    />

    <!-- Campo select -->
    <TorqComboField
      v-else-if="props.field.type === 'select'"
      v-model="fieldValue as any"
      :label="props.field.label"
      :hint="props.field.hint"
      :required="isRequired"
      :disabled="isDisabled"
      :itens="fieldOptions as any[]"
      item-text="label"
      item-value="value"
    />

    <!-- Campo checkbox -->
    <TorqCheckbox
      v-else-if="props.field.type === 'checkbox'"
      v-model="fieldValue as boolean | null | undefined"
      :label="props.field.label"
      :disabled="isDisabled"
    />

    <!-- Campo switch -->
    <TorqSwitch
      v-else-if="props.field.type === 'switch'"
      v-model="fieldValue as boolean | undefined"
      :label="props.field.label"
      :disabled="isDisabled"
    />

    <!-- Campo slider -->
    <TorqSlider
      v-else-if="props.field.type === 'slider'"
      v-model="fieldValue as number | [number, number] | undefined"
      :label="props.field.label"
      :hint="props.field.hint"
      :disabled="isDisabled"
      :min="props.field.min ?? 0"
      :max="props.field.max ?? 100"
    />

    <!-- Campo lista -->
    <div
      v-else-if="props.field.type === 'list'"
      :class="recipe.listContainer"
    >
      <TorqCard :class="recipe.listCard">
        <TorqToolbar
          :title="props.field.label"
          variant="elevated"
        >
          <template #title>
            <div :class="recipe.listHeader">
              <span :class="recipe.listTitle">{{ props.field.label }}</span>
              <span
                v-if="props.field.hint"
                :class="recipe.listHint"
                >{{ props.field.hint }}</span
              >
            </div>
          </template>
          <template #actions>
            <TorqBtn
              variant="primary"
              @click="handleListCreate"
            >
              <TorqIcon
                icon="mdi:plus"
                class="mr-2"
              />
              Adicionar
            </TorqBtn>
          </template>
        </TorqToolbar>

        <TorqDataTable
          v-if="Array.isArray(fieldValue)"
          :data="fieldValue as Record<string, unknown>[]"
          :columns="columnsWithActions"
          :item-key="'id'"
          hide-toolbar
          hide-search
          class="border-border overflow-hidden rounded-b-xl border-x border-b"
        >
          <template #cell-__actions__="{ row }">
            <div class="flex items-center justify-end gap-1">
              <TorqBtn
                size="sm"
                variant="ghost"
                class="h-8 min-w-[32px]"
                @click="handleListEdit(row as Record<string, unknown>)"
              >
                <TorqIcon
                  icon="mdi:pencil"
                  size="18"
                />
              </TorqBtn>
              <TorqBtn
                size="sm"
                variant="ghost"
                class="h-8 min-w-[32px]"
                @click="handleListDelete((row as Record<string, unknown>).id as string | number)"
              >
                <TorqIcon
                  icon="mdi:delete"
                  size="18"
                />
              </TorqBtn>
            </div>
          </template>
        </TorqDataTable>
      </TorqCard>

      <!-- Diálogo de criação/edição -->
      <TorqDialog
        v-model="dialogOpen"
        :title="editingItem ? 'Editar Item' : 'Novo Item'"
        width="600px"
      >
        <div class="space-y-4">
          <template
            v-for="formField in formFields"
            :key="formField.id"
          >
            <TorqTextField
              v-if="formField.tipo === 'text'"
              v-model="formData[formField.value] as string | number | null | undefined"
              :label="formField.text"
              :required="formField.obrigatorio"
            />
            <TorqTextField
              v-else-if="formField.tipo === 'number'"
              v-model="formData[formField.value] as string | number | null | undefined"
              :label="formField.text"
              :required="formField.obrigatorio"
            />
            <TorqMoneyField
              v-else-if="formField.tipo === 'decimal'"
              v-model="formData[formField.value] as number | string | null | undefined"
              :label="formField.text"
              :required="formField.obrigatorio"
              :decimais="formField.decimais ?? 2"
            />
          </template>
        </div>

        <template #footer>
          <div class="flex justify-end gap-2">
            <TorqBtn
              variant="ghost"
              @click="handleListCancel"
            >
              Cancelar
            </TorqBtn>
            <TorqBtn
              variant="primary"
              @click="handleListSave"
            >
              Salvar
            </TorqBtn>
          </div>
        </template>
      </TorqDialog>
    </div>

    <!-- Campo árvore (placeholder - será implementado depois) -->
    <div
      v-else-if="props.field.type === 'tree'"
      class="rounded-lg border p-4"
    >
      <p class="text-sm text-gray-600">{{ props.field.label }} (Árvore - em desenvolvimento)</p>
    </div>

    <!-- Erros de validação -->
    <div
      v-if="props.errors && props.errors.length > 0"
      class="mt-1"
    >
      <TorqAlert
        v-for="(error, index) in props.errors"
        :key="`error-${index}`"
        variant="error"
        class="text-xs"
      >
        {{ error }}
      </TorqAlert>
    </div>

    <!-- Avisos de validação -->
    <div
      v-if="props.warnings && props.warnings.length > 0"
      class="mt-1"
    >
      <TorqAlert
        v-for="(warning, index) in props.warnings"
        :key="`warning-${index}`"
        variant="warning"
        class="text-xs"
      >
        {{ warning }}
      </TorqAlert>
    </div>
  </div>
</template>

<style scoped>
.torq-configurator-field {
  @apply w-full;
}
</style>
