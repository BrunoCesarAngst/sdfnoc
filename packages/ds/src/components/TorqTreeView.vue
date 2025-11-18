<script setup lang="ts">
import { computed, ref } from "vue";
import { useTorqTreeKeyboard } from "../composables/useTorqTreeKeyboard";
import {
  useTorqTreeView,
  type TorqTreeItem,
  type UseTorqTreeViewProps,
} from "../composables/useTorqTreeView";
import { flattenTree, useTorqVirtualScroll } from "../composables/useTorqVirtualScroll";
import TorqTreeNode from "./TorqTreeNode.vue";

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
});

const emit = defineEmits<{
  (e: "update:open", value: readonly (string | number)[]): void;
  (e: "update:active", value: readonly (string | number)[]): void;
  (e: "contextmenu", event: MouseEvent, item: TorqTreeItem): void;
  (e: "load-error", error: unknown, item: TorqTreeItem): void;
}>();

// refs
const treeContainer = ref<globalThis.HTMLElement | null>(null);

// lógica headless (gerenciamento de estado)
const state = useTorqTreeView(props, (event: string, ...args: unknown[]) => {
  if (event === "update:open") emit("update:open", args[0] as readonly (string | number)[]);
  if (event === "update:active") emit("update:active", args[0] as readonly (string | number)[]);
  if (event === "contextmenu") emit("contextmenu", args[0] as MouseEvent, args[1] as TorqTreeItem);
  if (event === "load-error") emit("load-error", args[0] as unknown, args[1] as TorqTreeItem);
});

// indicador de busca ativa
const isSearching = computed(() => {
  return props.search !== state.debouncedSearch.value && props.search !== "";
});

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
  onActivate: (item) => state.handleActivate(item),
  enabled: true,
});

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
    class="focus-ring-primary relative w-full select-none"
    :class="{ 'overflow-hidden': virtual }"
    data-testid="torq-treeview"
    tabindex="0"
    role="tree"
    :aria-activedescendant="
      keyboardState.focusedItem.value
        ? `tree-item-${state.getItemKey(keyboardState.focusedItem.value)}`
        : undefined
    "
    @keydown="keyboardState.handleKeydown"
  >
    <!-- Loading indicator para search debounce -->
    <div
      v-if="isSearching"
      class="bg-primary/10 border-primary text-primary border-l-[3px] px-4 py-2 text-[13px]"
      data-testid="torq-treeview-search-loading"
    >
      <span class="animate-pulse">🔍 Buscando...</span>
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
        :aria-selected="state.activeItemsSet.value.has(state.getItemKey(item))"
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
          <slot
            name="label"
            v-bind="slotProps"
          />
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
              :aria-selected="state.activeItemsSet.value.has(state.getItemKey(item))"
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
                <slot
                  name="label"
                  v-bind="slotProps"
                />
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
</style>
