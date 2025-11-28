<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { TorqTreeView, TorqIcon } from "@torq/ds";
import TorqTreeViewSegmentedEdit from "./TorqTreeViewSegmentedEdit.vue";
import { buildNodeLabel, type ParsedFields } from "@/utils/treeNodeLabelParser";
import type { RuleTreeNode as ParserRuleTreeNode } from "@/utils/treeNodeLabelParser";

export interface TorqRuleTreeNode {
  id: string;
  label: string;
  icon?: string;
  comentario?: string | null;
  comentado?: boolean;
  tipo: string;
  children?: TorqRuleTreeNode[];
  // Metadados extras para edição segmentada
  atributoId?: number | string;
  atributoNome?: string;
  atributoNome2?: string; // Segundo atributo opcional para restrição
  atributoTipo?: string | null;
  valor?: string | { de?: string; ate?: string } | unknown;
  valores?: string[];
  operador?: string;
  estadoPadrao?: string | null;
  condicao?: string;
  tabelaId?: number | string;
  tabelaNome?: string;
  tabelaCodigo?: string | number;
  tabelaReferencia?: string | null;
  de?: string;
  ate?: string;
}

const props = withDefaults(
  defineProps<{
    items: TorqRuleTreeNode[];
    active?: string[];
    search?: string;
    editable?: boolean;
    highlightFadeDuration?: number;
  }>(),
  {
    active: () => [],
    search: "",
    editable: false,
    highlightFadeDuration: 10,
  },
);

const emit = defineEmits<{
  "update:active": [ids: string[]];
  context: [payload: { event: MouseEvent; item: TorqRuleTreeNode }];
  dblclick: [node: TorqRuleTreeNode];
  "node-edited": [node: TorqRuleTreeNode, oldValue: string, newValue: string];
  "node-segmented-edited": [node: TorqRuleTreeNode, fields: ParsedFields];
}>();

const atuantes = computed({
  get: () => props.active,
  set: (value: string[]) => emit("update:active", value),
});

// Estado de edição inline
const editingItemId = ref<string | null>(null);
const editingValue = ref("");

// Busca e highlight
const searchQueryRef = ref(props.search || "");
const isFading = ref(false);
let fadeTimeout: number | null = null;

// Sincronizar searchQueryRef com props.search
watch(
  () => props.search,
  (newSearch: string | undefined) => {
    searchQueryRef.value = newSearch || "";
  },
);

// Calcular total de itens encontrados para fade-out dinâmico
const spotlightTotalItems = ref(0);
const spotlightHighlightDuration = ref(props.highlightFadeDuration);

function contaSpotlightTotalItems() {
  spotlightTotalItems.value = 0;
  const percorrer = (nodes: TorqRuleTreeNode[]) => {
    for (const item of nodes) {
      const labelText = item.label + " " + (item.comentario ?? "");
      if (searchQueryRef.value && searchQueryRef.value.trim()) {
        const regex = new RegExp(`(${searchQueryRef.value})`, "gi");
        const matches = labelText.match(regex);
        if (matches) {
          spotlightTotalItems.value += matches.length;
        }
      }
      if (item.children?.length) {
        percorrer(item.children);
      }
    }
  };
  percorrer(props.items);

  // Calcular duração do fade-out: 10s base + 10s por item encontrado, máximo 300s
  spotlightHighlightDuration.value = 10 + spotlightTotalItems.value * 10;
  if (spotlightHighlightDuration.value > 300) {
    spotlightHighlightDuration.value = 300;
  }
}

watch(
  () => [searchQueryRef.value, props.items],
  () => {
    contaSpotlightTotalItems();
    // Resetar fade quando há nova busca
    if (fadeTimeout !== null) {
      clearTimeout(fadeTimeout);
      fadeTimeout = null;
    }
    isFading.value = false;

    // Iniciar fade-out após a duração calculada
    if (searchQueryRef.value && searchQueryRef.value.trim().length > 0) {
      fadeTimeout = window.setTimeout(() => {
        isFading.value = true;
        fadeTimeout = null;
      }, spotlightHighlightDuration.value * 1000);
    }
  },
  { immediate: true },
);

// Função para dividir texto com highlight
function splitText(text: string): Array<{ text: string; highlight: boolean }> {
  if (!searchQueryRef.value || !searchQueryRef.value.trim()) {
    return [{ text, highlight: false }];
  }
  const regex = new RegExp(`(${searchQueryRef.value})`, "gi");
  const parts = text.split(regex);
  return parts.map((part) => ({
    text: part,
    highlight: regex.test(part),
  }));
}

// Formatar ID para exibição (001, e-001, s-001, i-002)
function formatarId(id: string): string {
  // Se já tem prefixo (e-, s-, i-), manter
  if (id.startsWith("e-") || id.startsWith("s-") || id.startsWith("i-")) {
    return id;
  }
  // Tentar extrair número do ID
  const match = id.match(/\d+/);
  if (match) {
    const num = parseInt(match[0], 10);
    return num.toString().padStart(3, "0");
  }
  return id;
}

function getChildren(node: TorqRuleTreeNode): TorqRuleTreeNode[] {
  return node.children ?? [];
}

function getLabel(node: TorqRuleTreeNode): string {
  // Não incluir comentário no label quando há busca (será renderizado separadamente)
  return node.label;
}

function getKey(node: TorqRuleTreeNode): string {
  return node.id;
}

function handleContext(event: MouseEvent, node: TorqRuleTreeNode) {
  emit("context", { event, item: node });
}

function handleDblClick(node: TorqRuleTreeNode) {
  if (props.editable) {
    editingItemId.value = node.id;
    editingValue.value = node.label;
  } else {
    emit("dblclick", node);
  }
}

function handleEditSave(node: TorqRuleTreeNode) {
  const oldValue = node.label;
  node.label = editingValue.value;
  emit("node-edited", node, oldValue, editingValue.value);
  editingItemId.value = null;
  editingValue.value = "";
}

function handleEditCancel() {
  editingItemId.value = null;
  editingValue.value = "";
}

// Verificar se um nó suporta edição segmentada
function isNodeSegmentedEditable(node: TorqRuleTreeNode): boolean {
  // O tipo pode ser string genérico, então precisamos verificar diretamente
  const tipo = node.tipo;
  const tiposSuportados = [
    "Atribuicao",
    "ExpressaoCondicional",
    "Restricao",
    "DefinicaoEstadosPossiveis",
    "Iteracao",
  ];
  return tiposSuportados.includes(tipo);
}

// Handler para edição segmentada
function handleSegmentedEditSave(node: TorqRuleTreeNode, fields: ParsedFields): void {
  // Atualizar campos individuais do nó
  if (fields.atributoNome !== undefined) {
    node.atributoNome = fields.atributoNome;
  }
  if (fields.atributoNome2 !== undefined) {
    // Para restrição, o segundo atributo pode ser armazenado em um campo separado
    // ou podemos usar um campo genérico se necessário
    // Por enquanto, vamos apenas atualizar o label que já contém tudo
  }
  if (fields.operador !== undefined) {
    node.operador = fields.operador;
  }
  if (fields.valor !== undefined) {
    node.valor = fields.valor;
  }
  if (fields.valores !== undefined) {
    node.valores = fields.valores;
  }
  if (fields.de !== undefined) {
    node.de = fields.de;
  }
  if (fields.ate !== undefined) {
    node.ate = fields.ate;
  }

  // Reconstruir o label
  const oldLabel = node.label;
  node.label = buildNodeLabel(node as ParserRuleTreeNode, fields);

  // Emitir evento de edição segmentada
  emit("node-segmented-edited", node, fields);

  // Também emitir evento de edição normal para compatibilidade
  emit("node-edited", node, oldLabel, node.label);

  editingItemId.value = null;
}

function handleSegmentedEditCancel() {
  editingItemId.value = null;
}

// Verificar se item está selecionado
const itemSelecionado = computed(() => {
  return props.active.length > 0 ? props.active[0] : null;
});
</script>

<template>
  <TorqTreeView
    :items="props.items"
    :get-children="getChildren"
    :get-label="getLabel"
    :get-key="getKey"
    :active="atuantes"
    :search="props.search"
    :highlight-search="!!props.search"
    :highlight-fade-duration="spotlightHighlightDuration"
    :editable="false"
    open-on-click
    @update:active="atuantes = $event"
  >
    <template #prepend="{ item }">
      <span
        :class="[
          'item-id mr-2 flex min-w-[3rem] items-center justify-center font-mono text-xs font-semibold transition',
          itemSelecionado === item.id
            ? 'text-primary-600 dark:text-primary-400 blinking-green'
            : 'text-fg-muted',
        ]"
      >
        {{ formatarId(item.id) }}
      </span>
      <TorqIcon
        v-if="item.icon"
        :icon="item.icon"
        size="20"
        :class="[
          'ml-2 flex-shrink-0',
          // Cores baseadas no tipo de instrução
          item.tipo === 'Restricao'
            ? 'text-danger-600 dark:text-danger-400'
            : item.tipo === 'Atribuicao'
              ? 'text-success-600 dark:text-success-400'
              : item.tipo === 'ExpressaoCondicional'
                ? 'text-warning-600 dark:text-warning-400'
                : item.tipo === 'Iteracao'
                  ? 'text-primary-600 dark:text-primary-400'
                  : item.tipo === 'DefinicaoTabela'
                    ? 'text-info-600 dark:text-info-400'
                    : item.tipo === 'DefinicaoEstadosPossiveis'
                      ? 'text-primary-600 dark:text-primary-400'
                      : item.tipo === 'bloco'
                        ? 'text-warning-500 dark:text-warning-400'
                        : 'text-fg-muted',
        ]"
      />
    </template>

    <template #label="{ item }">
      <!-- Edição inline segmentada -->
      <div
        v-if="props.editable && editingItemId === item.id && isNodeSegmentedEditable(item)"
        class="flex w-full min-w-0 items-center gap-2"
      >
        <TorqTreeViewSegmentedEdit
          :node="item"
          @save="(fields: ParsedFields) => handleSegmentedEditSave(item, fields)"
          @cancel="handleSegmentedEditCancel"
        />
      </div>
      <!-- Edição inline simples (fallback) -->
      <div
        v-else-if="props.editable && editingItemId === item.id"
        class="flex items-center gap-2"
      >
        <input
          v-model="editingValue"
          type="text"
          class="border-primary-300 bg-surface text-fg focus:border-primary-500 dark:border-primary-700 flex-1 rounded-md border px-2 py-1 text-sm focus:outline-none"
          @keyup.enter="handleEditSave(item)"
          @keyup.escape="handleEditCancel"
          @blur="handleEditSave(item)"
        />
      </div>
      <!-- Label normal com highlight de busca -->
      <span
        v-else
        :class="[
          'rounded-md px-2 py-1 text-sm transition',
          'hover:bg-surface-hover focus:bg-surface-hover focus:outline-none',
          item.comentado ? 'text-fg-secondary italic' : 'text-fg',
          itemSelecionado === item.id ? 'blinking-green' : '',
        ]"
        tabindex="0"
        @contextmenu.prevent="handleContext($event, item)"
        @dblclick.stop="handleDblClick(item)"
        @keydown="
          (e: KeyboardEvent) => {
            // Enter ou F2: entrar em modo de edição
            if (props.editable && (e.key === 'Enter' || e.key === 'F2')) {
              e.preventDefault();
              handleDblClick(item);
            }
          }
        "
      >
        <!-- Highlight de busca -->
        <template v-if="props.search && searchQueryRef">
          <template
            v-for="(part, partIndex) in splitText(
              item.label + (item.comentario ? ' // ' + item.comentario : ''),
            )"
            :key="partIndex"
          >
            <span
              v-if="part.highlight"
              :class="[
                'highlight',
                isFading ? 'highlight-fade-out' : '',
                `transition-opacity duration-300`,
              ]"
            >
              {{ part.text }}
            </span>
            <span v-else>{{ part.text }}</span>
          </template>
        </template>
        <!-- Sem busca -->
        <template v-else>
          {{ item.label }}
          <span
            v-if="item.comentario"
            class="text-fg-muted text-xs"
          >
            // {{ item.comentario }}
          </span>
        </template>
      </span>
    </template>
  </TorqTreeView>
</template>

<style scoped>
i {
  font-style: normal;
}

.item-id {
  user-select: none;
}

/* Animação blinking-green para item selecionado */
.blinking-green {
  animation: blink-green 1.5s ease-in-out infinite;
}

@keyframes blink-green {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

/* Highlight de busca */
.highlight {
  background-color: var(--color-warning-200);
  color: var(--color-warning-900);
  padding: 0 2px;
  border-radius: 2px;
  transition: opacity 0.3s ease-out;
}

.highlight-fade-out {
  opacity: 0.3;
}

:global(.dark) .highlight {
  background-color: var(--color-warning-800);
  color: var(--color-warning-100);
}
</style>
