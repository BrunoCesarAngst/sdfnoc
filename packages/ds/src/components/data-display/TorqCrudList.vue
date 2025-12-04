<script setup lang="ts">
import { computed, ref, watch } from "vue";
import TorqCard from "@/components/layout/TorqCard.vue";
import TorqToolbar from "@/components/overlay/TorqToolbar.vue";
import TorqTextField from "@/components/form/TorqTextField.vue";
import TorqDataTable from "@/components/data-display/TorqDataTable.vue";
import TorqDialog from "@/components/feedback/TorqDialog.vue";
import TorqBtn from "@/components/base/TorqBtn.vue";
import TorqIcon from "@/components/base/TorqIcon.vue";
import TorqMoneyField from "@/components/form/TorqMoneyField.vue";
import TorqDateField from "@/components/form/TorqDateField.vue";
import { useTorqCrudList } from "@/composables/data-display/useTorqCrudList";
import { useTorqConfirmDialog } from "@/composables/feedback/useTorqConfirmDialog";
import { crudListRecipe } from "@/recipes/data-display/crud-list";
import type { CrudField, UseTorqCrudListOptions } from "@/composables/data-display/useTorqCrudList";
import type { DataTableColumn } from "@/composables/data-display/useTorqDataTable";

defineOptions({
  name: "TorqCrudList",
});

interface Props extends UseTorqCrudListOptions {
  /** Colunas da tabela */
  columns: DataTableColumn[];
  /** Título da listagem */
  title: string;
  /** Subtítulo opcional */
  subtitle?: string;
  /** Ícone opcional */
  icon?: string;
  /** Placeholder da busca */
  searchPlaceholder?: string;
  /** Se mostra botão de novo */
  showNewButton?: boolean;
  /** Texto do botão novo */
  newButtonText?: string;
  /** Se mostra ações na tabela */
  showActions?: boolean;
  /** Largura do diálogo de formulário */
  dialogWidth?: string;
  /** Chave do item (padrão: 'id') */
  itemKey?: string;
}

const props = withDefaults(defineProps<Props>(), {
  novoAcao: true,
  editarAcao: true,
  excluirAcao: true,
  searchPlaceholder: "Buscar...",
  showNewButton: true,
  newButtonText: "Novo",
  showActions: true,
  dialogWidth: "600px",
  itemKey: "id",
  subtitle: undefined,
  icon: undefined,
  campos: () => [],
});

const emit = defineEmits<{
  (e: "create", item: Record<string, unknown>): void;
  (e: "update", item: Record<string, unknown>): void;
  (e: "delete", id: string | number): void;
  (e: "row-click", row: unknown): void;
  (e: "row-dblclick", row: unknown): void;
}>();

// i18n não usado diretamente aqui, mas pode ser usado no futuro
// const { t } = useI18n();

// ===== estados controlados (stateless pattern) =====
const registros = ref<unknown[]>([]);
const item = ref<Record<string, unknown>>({});
const filtro = ref("");
const dialog = ref(false);
const dialogConfirmacao = ref(false);
const loading = ref(false);
const totalItems = ref(0);
const page = ref(1);
const itemsPerPage = ref(50);

// Composable CRUD
const crud = useTorqCrudList({
  ...props,
  registros: registros.value,
  item: item.value,
  filtro: filtro.value,
  dialog: dialog.value,
  dialogConfirmacao: dialogConfirmacao.value,
  loading: loading.value,
  totalItems: totalItems.value,
  page: page.value,
  itemsPerPage: itemsPerPage.value,
  onUpdateRegistros: (value) => {
    registros.value = value;
  },
  onUpdateItem: (value) => {
    item.value = value;
  },
  onUpdateFiltro: (value) => {
    filtro.value = value;
  },
  onUpdateDialog: (value) => {
    dialog.value = value;
  },
  onUpdateDialogConfirmacao: (value) => {
    dialogConfirmacao.value = value;
  },
  onUpdateLoading: (value) => {
    loading.value = value;
  },
  onUpdateTotalItems: (value) => {
    totalItems.value = value;
  },
  onUpdatePage: (value) => {
    page.value = value;
  },
  onUpdateItemsPerPage: (value) => {
    itemsPerPage.value = value;
  },
});

// Composable de confirmação
const confirmDialog = useTorqConfirmDialog();

// Colunas com ações
const columnsWithActions = computed<DataTableColumn[]>(() => {
  if (!props.showActions || (!props.editarAcao && !props.excluirAcao)) {
    return props.columns;
  }

  return [
    ...props.columns,
    {
      key: "__actions__",
      label: "Ações",
      width: "120px",
      fixed: "right" as const,
      sortable: false,
    },
  ];
});

// Validar formulário
function validateForm(): boolean {
  if (!props.campos || props.campos.length === 0) return true;

  for (const field of props.campos) {
    if (field.obrigatorio) {
      const value = crud.item.value[field.value];
      if (value === undefined || value === null || value === "") {
        return false;
      }
    }
  }
  return true;
}

// Salvar com validação
async function handleSave() {
  if (!validateForm()) {
    await confirmDialog.abrirOkDialog(
      "Por favor, preencha todos os campos obrigatórios.",
      "Validação",
    );
    return;
  }

  const itemId = crud.item.value[props.itemKey];
  if (itemId) {
    emit("update", crud.item.value);
  } else {
    emit("create", crud.item.value);
  }

  await crud.salvar();
}

// Confirmar exclusão
async function handleDelete(item: unknown) {
  const itemObj = item as Record<string, unknown>;
  const itemId = itemObj[props.itemKey];
  const itemName = itemObj.nome || itemObj.name || itemId || "este item";

  const resposta = await confirmDialog.abrirGeneralDialog(
    `Tem certeza que deseja excluir ${itemName}?`,
    "Confirmar exclusão",
  );

  if (resposta === true) {
    emit("delete", itemId as string | number);
    crud.removerItem(item);
    await crud.confirmaExclusao();
  }
}

// Abrir para edição
async function handleEdit(item: unknown) {
  emit("row-click", item);
  await crud.abrirItem(item);
}

// Atualizar valor do campo
function updateFieldValue(field: CrudField, value: unknown) {
  crud.item.value[field.value] = value;
}

// Obter valor do campo
function getFieldValue(field: CrudField): string | number | null {
  const value = crud.item.value[field.value];

  if (value === undefined || value === null) {
    return field.tipo === "decimal" || field.tipo === "number" ? null : "";
  }

  if (field.tipo === "decimal" || field.tipo === "number") {
    return typeof value === "number" ? value : Number(value);
  }

  return typeof value === "string" ? value : String(value);
}

// Classes CSS geradas pelo recipe (ponto único de verdade)
const recipe = computed(() => crudListRecipe(false));

// Observar mudanças no filtro para atualizar a busca
watch(
  () => crud.filtro.value,
  () => {
    // A busca já é feita automaticamente pelo composable
  },
);
</script>

<template>
  <div :class="recipe.container">
    <!-- Toolbar com busca -->
    <TorqCard :class="recipe.card">
      <TorqToolbar
        :title="props.title"
        variant="elevated"
      >
        <template #title>
          <div :class="recipe.toolbarTitle">
            <div
              v-if="props.icon"
              :class="recipe.iconContainer"
            >
              <TorqIcon
                :icon="props.icon"
                size="lg"
              />
            </div>

            <div :class="recipe.titleContainer">
              <span :class="recipe.title">{{ props.title }}</span>
              <span
                v-if="props.subtitle"
                :class="recipe.subtitle"
                >{{ props.subtitle }}</span
              >
            </div>
          </div>
        </template>

        <template #search="{ dense: isDense }">
          <TorqTextField
            v-model="crud.filtro.value"
            :dense="isDense"
            :placeholder="props.searchPlaceholder"
            clearable
            data-testid="torq-crud-list-search"
          />
        </template>

        <template #actions="{ dense: isDense }">
          <div :class="crudListRecipe(isDense).actionsContainer">
            <slot
              name="toolbar-actions"
              :dense="isDense"
              :crud="crud"
            >
              <TorqBtn
                v-if="props.showNewButton && props.novoAcao"
                :size="isDense ? 'sm' : 'md'"
                variant="primary"
                @click="crud.novoItem"
              >
                <TorqIcon
                  icon="mdi:plus"
                  class="mr-2"
                />
                {{ props.newButtonText }}
              </TorqBtn>
            </slot>
          </div>
        </template>
      </TorqToolbar>

      <!-- Tabela -->
      <TorqDataTable
        :data="crud.registros.value as Record<string, unknown>[]"
        :columns="columnsWithActions"
        :loading="crud.loading.value"
        :item-key="props.itemKey"
        :page="crud.page.value"
        :items-per-page="crud.itemsPerPage.value"
        :total-items="crud.totalItems.value"
        :server-side="true"
        hide-toolbar
        hide-search
        class="border-border overflow-hidden rounded-b-xl border-x border-b"
        @update:page="
          (p: number) => {
            page = p;
          }
        "
        @update:items-per-page="
          (ipp: number) => {
            itemsPerPage = ipp;
          }
        "
        @row-dblclick="handleEdit"
      >
        <!-- Coluna de ações (slot passado para TorqDataTable) -->
        <template #cell-__actions__="{ row }">
          <div class="flex min-w-[100px] items-center justify-end gap-1">
            <slot
              name="row-actions"
              :row="row"
              :crud="crud"
            >
              <TorqBtn
                v-if="props.editarAcao"
                size="sm"
                variant="ghost"
                class="h-8 min-w-[32px]"
                :aria-label="`Editar ${(row as Record<string, unknown>)[props.itemKey]}`"
                @click.stop="handleEdit(row)"
              >
                <TorqIcon
                  icon="mdi:pencil"
                  size="18"
                />
              </TorqBtn>
              <TorqBtn
                v-if="props.excluirAcao"
                size="sm"
                variant="ghost"
                color="danger"
                class="h-8 min-w-[32px]"
                :aria-label="`Excluir ${(row as Record<string, unknown>)[props.itemKey]}`"
                @click.stop="handleDelete(row)"
              >
                <TorqIcon
                  icon="mdi:trash-can"
                  size="18"
                />
              </TorqBtn>
            </slot>
          </div>
        </template>
      </TorqDataTable>

      <!-- Estado vazio -->
      <div
        v-if="!crud.registros.value.length && !crud.loading.value"
        class="text-torq-neutral-500 border-border rounded-b-xl border-x border-b py-10 text-center text-sm"
        data-testid="torq-crud-list-empty"
      >
        <slot name="empty">Nenhum registro encontrado.</slot>
      </div>
    </TorqCard>

    <!-- Diálogo de criação/edição -->
    <TorqDialog
      v-model="crud.dialog.value"
      :title="
        crud.item.value[props.itemKey] ? `Editar ${props.placeholder}` : `Novo ${props.placeholder}`
      "
      :width="props.dialogWidth"
      :show-actions="true"
      @click:ok="handleSave"
      @click:cancelar="crud.dialog.value = false"
    >
      <div class="space-y-4">
        <slot
          name="form"
          :item="crud.item"
          :fields="props.campos"
        >
          <!-- Campo decimal -->
          <template
            v-for="field in props.campos"
            :key="field.id"
          >
            <TorqMoneyField
              v-if="field.tipo === 'decimal'"
              :id="`field-${field.id}`"
              :model-value="getFieldValue(field)"
              :label="field.text"
              :obrigatorio="field.obrigatorio"
              :decimais="field.decimais ?? 2"
              :maxlength="field.maxlength"
              @update:model-value="(val: unknown) => updateFieldValue(field, val)"
            />

            <!-- Campo data -->
            <TorqDateField
              v-else-if="field.tipo === 'date'"
              :id="`field-${field.id}`"
              :model-value="getFieldValue(field) as string"
              :label="field.text"
              :obrigatorio="field.obrigatorio"
              @update:model-value="(val: unknown) => updateFieldValue(field, val)"
            />

            <!-- Campo número -->
            <TorqTextField
              v-else-if="field.tipo === 'number'"
              :id="`field-${field.id}`"
              :model-value="getFieldValue(field)"
              :label="field.text"
              :obrigatorio="field.obrigatorio"
              :maxlength="field.maxlength"
              @update:model-value="(val: unknown) => updateFieldValue(field, val)"
            />

            <!-- Campo email -->
            <TorqTextField
              v-else-if="field.tipo === 'email'"
              :id="`field-${field.id}`"
              :model-value="getFieldValue(field)"
              :label="field.text"
              :obrigatorio="field.obrigatorio"
              type="email"
              :maxlength="field.maxlength"
              @update:model-value="(val: unknown) => updateFieldValue(field, val)"
            />

            <!-- Campo telefone -->
            <TorqTextField
              v-else-if="field.tipo === 'tel'"
              :id="`field-${field.id}`"
              :model-value="getFieldValue(field)"
              :label="field.text"
              :obrigatorio="field.obrigatorio"
              type="tel"
              :maxlength="field.maxlength"
              @update:model-value="(val: unknown) => updateFieldValue(field, val)"
            />

            <!-- Campo texto (padrão) -->
            <TorqTextField
              v-else
              :id="`field-${field.id}`"
              :model-value="getFieldValue(field)"
              :label="field.text"
              :obrigatorio="field.obrigatorio"
              :maxlength="field.maxlength"
              @update:model-value="(val: unknown) => updateFieldValue(field, val)"
            />
          </template>
        </slot>
      </div>
    </TorqDialog>

    <!-- Diálogo de confirmação de exclusão -->
    <TorqConfirmDialog
      v-model="confirmDialog.dialogOpen.value"
      :message="confirmDialog.dialogMessage.value"
      :title="confirmDialog.dialogTitle.value"
      :type="confirmDialog.dialogType.value"
      :width="confirmDialog.dialogWidth.value"
      @sim="confirmDialog.responderSim"
      @nao="confirmDialog.responderNao"
      @ok="confirmDialog.responderOk"
      @cancelar="confirmDialog.responderCancelar"
    />
  </div>
</template>
