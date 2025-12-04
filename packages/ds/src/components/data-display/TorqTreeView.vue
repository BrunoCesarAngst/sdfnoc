<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { useTorqTreeKeyboard } from "@/composables/data-display/useTorqTreeKeyboard";
import {
  useTorqTreeView,
  type TorqTreeItem,
  type UseTorqTreeViewProps,
} from "@/composables/data-display/useTorqTreeView";
import {
  flattenTree,
  useTorqVirtualScroll,
} from "@/composables/data-display/useTorqVirtualScroll";
import { useTorqTreeSearch } from "@/composables/data-display/useTorqTreeSearch";
import { useTorqTreeValidation } from "@/composables/data-display/useTorqTreeValidation";
import TorqTreeNode from "@/components/data-display/TorqTreeNode.vue";
import TorqTreeViewPreview from "@/components/data-display/TorqTreeViewPreview.vue";
import TorqTreeViewInlineEdit from "@/components/data-display/TorqTreeViewInlineEdit.vue";
import TorqSkeletonText from "@/components/skeleton/TorqSkeletonText.vue";
import { treeViewRecipe } from "@/recipes/data-display/tree-view";

defineOptions({
  name: "TorqTreeView",
});

interface Props extends UseTorqTreeViewProps {
  /** Habilitar virtualização para listas grandes */
  virtual?: boolean;
  /** Altura do container quando virtual (px) */
  containerHeight?: number;
  /** Altura de cada item (px) quando virtual */
  itemHeight?: number;
  /** Habilitar drag & drop */
  draggable?: boolean;
  /** ⭐ NOVO: Keybinds customizados */
  keybinds?: Record<string, (item: TorqTreeItem) => void>;
  /** ⭐ NOVO: Highlight de busca */
  highlightSearch?: boolean;
  /** ⭐ NOVO: Duração do fade-out (segundos) */
  highlightFadeDuration?: number;
  /** ⭐ NOVO: Habilita edição inline */
  editable?: boolean;
  /** ⭐ NOVO: Callback de edição */
  onEdit?: (item: TorqTreeItem, newValue: string) => void | Promise<void>;
  /** ⭐ NOVO: Habilita preview lateral */
  showPreview?: boolean;
  /** ⭐ NOVO: Posição do preview */
  previewPosition?: "left" | "right" | "bottom";
  /** ⭐ NOVO: Largura do preview */
  previewWidth?: string;
}

const props = withDefaults(defineProps<Props>(), {
  itemKey: "id",
  itemText: "name",
  itemChildren: "children",
  open: () => [],
  openAll: false,
  search: "",
  activatable: true,
  active: () => [],
  returnObject: false,
  color: "brand",
  dense: false,
  types: () => ({}),
  virtual: false,
  containerHeight: 400,
  itemHeight: 32,
  draggable: false,
  searchDebounce: 300,
  keybinds: undefined,
  highlightSearch: false,
  highlightFadeDuration: 10,
  editable: false,
  onEdit: undefined,
  showPreview: false,
  previewPosition: "right",
  previewWidth: "400px",
});

const emit = defineEmits<{
  (e: "update:open", value: readonly (string | number)[]): void;
  (e: "update:active", value: readonly (string | number)[]): void;
  (e: "contextmenu", event: MouseEvent, item: TorqTreeItem): void;
  (e: "load-error", error: unknown, item: TorqTreeItem): void;
  /** ⭐ NOVO: Observações ao carregar filhos */
  (e: "observations-shown", item: TorqTreeItem, message: string): void;
  /** ⭐ NOVO: Item editado */
  (e: "node-edited", item: TorqTreeItem, oldValue: string, newValue: string): void;
  /** ⭐ NOVO: Preview aberto */
  (e: "preview-opened", item: TorqTreeItem): void;
  /** ⭐ NOVO: Preview fechado */
  (e: "preview-closed"): void;
  /** Estados controlados para stateless */
  (e: "update:loading-items", value: readonly (string | number)[]): void;
  (e: "update:debounced-search", value: string): void;
}>();

// ===== estados controlados (stateless pattern) =====
const loadingItems = ref<readonly (string | number)[]>([]);
const debouncedSearch = ref<string>("");

// refs
const treeContainer = ref<globalThis.HTMLElement | null>(null);

// lógica headless (gerenciamento de estado)
const state = useTorqTreeView(
  {
    ...props,
    loadingItems: loadingItems.value,
    debouncedSearch: debouncedSearch.value,
    onUpdateLoadingItems: (value) => {
      loadingItems.value = value;
      emit("update:loading-items", value);
    },
    onUpdateDebouncedSearch: (value) => {
      debouncedSearch.value = value;
      emit("update:debounced-search", value);
    },
  },
  (event: string, ...args: unknown[]) => {
    if (event === "update:open") emit("update:open", args[0] as readonly (string | number)[]);
    if (event === "update:active") emit("update:active", args[0] as readonly (string | number)[]);
    if (event === "contextmenu") emit("contextmenu", args[0] as MouseEvent, args[1] as TorqTreeItem);
    if (event === "load-error") emit("load-error", args[0] as unknown, args[1] as TorqTreeItem);
    if (event === "observations-shown")
      emit("observations-shown", args[0] as TorqTreeItem, args[1] as string);
  },
);

// indicador de busca ativa
const isSearching = computed(() => {
  return props.search !== state.debouncedSearch.value && props.search !== "";
});

// Classes CSS geradas pelo recipe (ponto único de verdade)
const recipe = computed(() => treeViewRecipe(props.virtual));

// ⭐ NOVO: Highlight de busca
const isFading = ref(false);
const searchQueryRef = ref(props.search || "");
const {
  splitText,
  isFading: _isFading,
  highlightClass,
} = useTorqTreeSearch({
  searchQuery: searchQueryRef,
  highlightFadeDuration: props.highlightFadeDuration,
  isFading: isFading.value,
  onUpdateIsFading: (value) => {
    isFading.value = value;
  },
});

// Sincronizar searchQueryRef com props.search
watch(
  () => props.search,
  (newSearch) => {
    searchQueryRef.value = newSearch || "";
  },
);

// ⭐ NOVO: Validação
const validation = useTorqTreeValidation({
  onBeforeActivate: props.onBeforeActivate,
});

// ⭐ NOVO: Estado de edição inline
const editingItemId = ref<string | number | null>(null);
const editingItem = ref<TorqTreeItem | null>(null);

// ⭐ NOVO: Preview
const previewVisible = ref(false);
const selectedItemForPreview = computed(() => {
  if (!props.showPreview || !props.active || props.active.length === 0) {
    return null;
  }
  const activeKey = props.active[0];
  // Encontrar item ativo na árvore
  const findItem = (items: readonly TorqTreeItem[]): TorqTreeItem | null => {
    for (const item of items) {
      if (state.getItemKey(item) === activeKey) {
        return item;
      }
      const children = state.getItemChildren(item);
      if (children) {
        const found = findItem(children);
        if (found) return found;
      }
    }
    return null;
  };
  return findItem(props.items);
});

// Watch para preview
watch(
  () => selectedItemForPreview.value,
  (item) => {
    previewVisible.value = !!item;
  },
);

// virtualização (quando habilitada) - precisa estar antes de keyboardState
const flatNodes = computed(() => {
  if (!props.virtual || !state.filteredItems.value || state.filteredItems.value.length === 0) {
    return [];
  }

  return flattenTree(
    state.filteredItems.value,
    (item) => state.getItemChildren(item),
    (item) => state.getItemKey(item),
    state.openItemsSet.value,
  );
});

// navegação por teclado
const keyboardState = useTorqTreeKeyboard({
  containerRef: treeContainer,
  flatNodes: computed(() => {
    if (props.virtual) {
      return flatNodes.value || [];
    }
    if (!state.filteredItems.value || state.filteredItems.value.length === 0) {
      return [];
    }
    return flattenTree(
      state.filteredItems.value,
      (item) => state.getItemChildren(item),
      (item) => state.getItemKey(item),
      state.openItemsSet.value,
    );
  }),
  getItemKey: state.getItemKey,
  onToggle: (item) => state.handleToggle(item),
  onActivate: async (item) => {
    // ⭐ NOVO: Usar validação antes de ativar
    const canActivate = await validation.canActivate(item);
    if (canActivate) {
      await state.handleActivate(item);
    }
  },
  enabled: true,
});

// ⭐ NOVO: Handler de keybinds customizados
function handleKeydownWithKeybinds(event: KeyboardEvent): void {
  // Primeiro, deixar o handler padrão funcionar
  keyboardState.handleKeydown(event);

  // Depois, verificar keybinds customizados
  if (props.keybinds && keyboardState.focusedItem.value) {
    const focusedItem = keyboardState.focusedItem.value;
    const keybindKey = getKeybindKey(event);

    if (keybindKey && props.keybinds[keybindKey]) {
      event.preventDefault();
      event.stopPropagation();
      props.keybinds[keybindKey](focusedItem);
    }
  }
}

// ⭐ NOVO: Converter evento de teclado para string de keybind
function getKeybindKey(event: KeyboardEvent): string | null {
  const parts: string[] = [];
  if (event.ctrlKey) parts.push("ctrl");
  if (event.metaKey) parts.push("meta");
  if (event.altKey) parts.push("alt");
  if (event.shiftKey) parts.push("shift");

  const key = event.key.toLowerCase();
  if (key === " ") {
    parts.push("space");
  } else if (key.length === 1) {
    parts.push(key);
  } else {
    parts.push(key);
  }

  return parts.length > 0 ? parts.join("+") : null;
}

// ⭐ NOVO: Handler de edição inline
async function handleEdit(item: TorqTreeItem, newValue: string): Promise<void> {
  const oldValue = state.getItemText(item);
  if (props.onEdit) {
    await props.onEdit(item, newValue);
  }
  emit("node-edited", item, oldValue, newValue);
  editingItemId.value = null;
  editingItem.value = null;
}

function startEdit(item: TorqTreeItem): void {
  editingItemId.value = state.getItemKey(item);
  editingItem.value = item;
}

function cancelEdit(): void {
  editingItemId.value = null;
  editingItem.value = null;
}

const virtualScroll = useTorqVirtualScroll(flatNodes, {
  itemHeight: props.itemHeight,
  containerHeight: props.containerHeight,
  buffer: 5,
  enabled: props.virtual,
});

const visibleItems = computed(() => {
  if (
    !props.virtual ||
    !virtualScroll ||
    !virtualScroll.visibleItems ||
    !Array.isArray(virtualScroll.visibleItems.value)
  ) {
    return [];
  }
  const items = virtualScroll.visibleItems.value
    .map((node) => node?.item)
    .filter((item): item is TorqTreeItem => item !== undefined);
  return items;
});

const totalVirtualHeight = computed(() => {
  if (!props.virtual || !virtualScroll || !virtualScroll.totalHeight) {
    return 0;
  }
  return virtualScroll.totalHeight.value;
});

const virtualOffset = computed(() => {
  if (!props.virtual || !virtualScroll || !virtualScroll.offsetTop) {
    return 0;
  }
  return virtualScroll.offsetTop.value;
});

function handleScroll(event: Event): void {
  if (!props.virtual || !virtualScroll || !virtualScroll.handleScroll) {
    return;
  }
  virtualScroll.handleScroll(event);
}
</script>

<template>
  <div
    ref="treeContainer"
    :class="recipe.container"
    data-testid="torq-treeview"
    tabindex="0"
    role="tree"
    :aria-activedescendant="
      keyboardState.focusedItem.value
        ? `tree-item-${state.getItemKey(keyboardState.focusedItem.value)}`
        : undefined
    "
    @keydown="handleKeydownWithKeybinds"
  >
    <!-- Loading indicator para search debounce -->
    <div
      v-if="isSearching"
      :class="recipe.searchLoading"
      data-testid="torq-treeview-search-loading"
    >
      <TorqSkeletonText :lines="3" />
    </div>

    <!-- Normal rendering (sem virtualização) -->
    <template v-if="!virtual">
      <TorqTreeNode
        v-for="(item, index) in state.filteredItems.value"
        :id="`tree-item-${state.getItemKey(item)}`"
        :key="state.getItemKey(item, index)"
        :item="item"
        :level="0"
        :item-key="itemKey"
        :item-text="itemText"
        :item-children="itemChildren"
        :open-items="state.openItemsSet.value"
        :active-items="state.activeItemsSet.value"
        :types="types"
        :dense="dense"
        :activatable="activatable"
        :color="color"
        :data-tree-item-key="state.getItemKey(item)"
        :draggable="draggable"
        :aria-level="1"
        :aria-expanded="
          state.getItemChildren(item)?.length
            ? state.openItemsSet.value.has(state.getItemKey(item))
              ? 'true'
              : 'false'
            : undefined
        "
        :aria-selected="state.activeItemsSet.value.has(state.getItemKey(item)) ? 'true' : 'false'"
        @toggle="state.handleToggle"
        @activate="state.handleActivate"
        @contextmenu="state.handleContextMenu"
      >
        <template #prepend="slotProps">
          <slot
            name="prepend"
            v-bind="slotProps"
          />
        </template>
        <template #label="slotProps">
          <!-- ⭐ NOVO: Edição inline -->
          <TorqTreeViewInlineEdit
            v-if="editable && editingItemId === state.getItemKey(slotProps.item)"
            :value="state.getItemText(slotProps.item)"
            @save="(value) => handleEdit(slotProps.item, value)"
            @cancel="cancelEdit"
          />
          <!-- ⭐ NOVO: Highlight de busca ou slot padrão -->
          <span
            v-else-if="highlightSearch && searchQueryRef"
            @dblclick="editable ? startEdit(slotProps.item) : undefined"
          >
            <template
              v-for="(part, partIndex) in splitText(state.getItemText(slotProps.item))"
              :key="partIndex"
            >
              <span
                v-if="part.highlight"
                :class="highlightClass.value"
              >
                {{ part.text }}
              </span>
              <span v-else>{{ part.text }}</span>
            </template>
          </span>
          <!-- Slot padrão -->
          <span
            v-else
            @dblclick="editable ? startEdit(slotProps.item) : undefined"
          >
            <slot
              name="label"
              v-bind="slotProps"
            />
          </span>
        </template>
        <template #append="slotProps">
          <slot
            name="append"
            v-bind="slotProps"
          />
        </template>
      </TorqTreeNode>
    </template>

    <!-- Virtual rendering (com virtualização) -->
    <template v-else>
      <div
        class="torq-treeview-container relative overflow-x-hidden overflow-y-auto"
        :data-height="containerHeight"
        @scroll="handleScroll"
      >
        <div
          class="torq-treeview-virtual relative w-full"
          :data-height="totalVirtualHeight"
        >
          <div
            class="torq-treeview-transform absolute top-0 right-0 left-0 will-change-transform"
            :data-offset="virtualOffset"
          >
            <TorqTreeNode
              v-for="(item, index) in visibleItems"
              :id="`tree-item-${state.getItemKey(item, index)}`"
              :key="state.getItemKey(item, index)"
              :item="item"
              :level="0"
              :item-key="itemKey"
              :item-text="itemText"
              :item-children="itemChildren"
              :open-items="state.openItemsSet.value"
              :active-items="state.activeItemsSet.value"
              :types="types"
              :dense="dense"
              :activatable="activatable"
              :color="color"
              :data-tree-item-key="state.getItemKey(item)"
              :draggable="draggable"
              :aria-level="1"
              :aria-expanded="
                state.getItemChildren(item)?.length
                  ? state.openItemsSet.value.has(state.getItemKey(item))
                    ? 'true'
                    : 'false'
                  : undefined
              "
              :aria-selected="
                state.activeItemsSet.value.has(state.getItemKey(item)) ? 'true' : 'false'
              "
              @toggle="state.handleToggle"
              @activate="state.handleActivate"
              @contextmenu="state.handleContextMenu"
            >
              <template #prepend="slotProps">
                <slot
                  name="prepend"
                  v-bind="slotProps"
                />
              </template>
              <template #label="slotProps">
                <!-- ⭐ NOVO: Edição inline -->
                <TorqTreeViewInlineEdit
                  v-if="editable && editingItemId === state.getItemKey(slotProps.item)"
                  :value="state.getItemText(slotProps.item)"
                  @save="(value) => handleEdit(slotProps.item, value)"
                  @cancel="cancelEdit"
                />
                <!-- ⭐ NOVO: Highlight de busca ou slot padrão -->
                <span
                  v-else-if="highlightSearch && searchQueryRef"
                  @dblclick="editable ? startEdit(slotProps.item) : undefined"
                >
                  <template
                    v-for="(part, partIndex) in splitText(state.getItemText(slotProps.item))"
                    :key="partIndex"
                  >
                    <span
                      v-if="part.highlight"
                      :class="highlightClass.value"
                    >
                      {{ part.text }}
                    </span>
                    <span v-else>{{ part.text }}</span>
                  </template>
                </span>
                <!-- Slot padrão -->
                <span
                  v-else
                  @dblclick="editable ? startEdit(slotProps.item) : undefined"
                >
                  <slot
                    name="label"
                    v-bind="slotProps"
                  />
                </span>
              </template>
              <template #append="slotProps">
                <slot
                  name="append"
                  v-bind="slotProps"
                />
              </template>
            </TorqTreeNode>
          </div>
        </div>
      </div>
    </template>

    <!-- ⭐ NOVO: Preview lateral -->
    <TorqTreeViewPreview
      v-if="showPreview"
      :selected-item="selectedItemForPreview"
      :visible="previewVisible"
      :position="previewPosition"
      :width="previewWidth"
      @preview-opened="(item) => emit('preview-opened', item)"
      @preview-closed="() => emit('preview-closed')"
      @update:visible="(visible) => (previewVisible = visible)"
    >
      <template #preview-header="{ item }">
        <slot
          name="preview-header"
          :item="item"
        />
      </template>
      <template #preview-content="{ item }">
        <slot
          name="preview-content"
          :item="item"
        />
      </template>
      <template #preview="{ item }">
        <slot
          name="preview"
          :item="item"
        />
      </template>
      <template #preview-footer="{ item }">
        <slot
          name="preview-footer"
          :item="item"
        />
      </template>
    </TorqTreeViewPreview>
  </div>
</template>

<style scoped>
/* Drag & drop styles - Tailwind v4 */
:deep(.drop-before) {
  border-top: 2px solid var(--color-primary-600);
}

:deep(.drop-after) {
  border-bottom: 2px solid var(--color-primary-600);
}

:deep(.drop-inside) {
  background-color: var(--color-primary-50);
  border: 2px dashed var(--color-primary-600);
}

/* Dark mode usando classe .dark (Tailwind v4) */
:global(.dark) :deep(.drop-before) {
  border-top-color: var(--color-primary-500);
}

:global(.dark) :deep(.drop-after) {
  border-bottom-color: var(--color-primary-500);
}

:global(.dark) :deep(.drop-inside) {
  background-color: var(--color-primary-950);
  border-color: var(--color-primary-500);
}

.torq-treeview-container[data-height] {
  height: attr(data-height px);
}

.torq-treeview-virtual[data-height] {
  height: attr(data-height px);
}

.torq-treeview-transform[data-offset] {
  transform: translateY(attr(data-offset px));
}

/* ⭐ NOVO: Highlight de busca */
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
