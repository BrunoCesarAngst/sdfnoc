<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from "vue";
import TorqIcon from "./TorqIcon.vue";
import { type TabItem } from "../composables/useTorqTabs";

defineOptions({
  name: "TorqTabs",
});

export interface TorqTabsProps {
  /** Lista de tabs */
  tabs?: TabItem[];
  /** Tab ativa (v-model) */
  modelValue?: string | number;
  /** Variante de visualização */
  variant?: "tabs" | "pills";
  /** Orientação */
  orientation?: "horizontal" | "vertical";
  /** Se pode fechar tabs */
  closable?: boolean;
  /** Se mostra o botão de fechar (X) nos tabs */
  showCloseButton?: boolean;
  /** Se pode adicionar tabs */
  addable?: boolean;
  /** Tamanho do ícone */
  iconSize?: number;
  /** Tamanho compacto */
  dense?: boolean;
  /** Mostrar botões de scroll */
  showScrollButtons?: boolean;
  /** Mostrar menu de overflow */
  showOverflowMenu?: boolean;
  /** Chave do label */
  labelKey?: string;
}

const props = withDefaults(defineProps<TorqTabsProps>(), {
  tabs: () => [],
  modelValue: undefined,
  variant: "tabs",
  orientation: "horizontal",
  labelKey: "label",
  closable: true,
  showCloseButton: true,
  addable: false,
  iconSize: 16,
  dense: false,
  showScrollButtons: true,
  showOverflowMenu: true,
});

const emit = defineEmits<{
  "update:modelValue": [value: string | number];
  "tab-click": [tab: TabItem, index: number];
  "tab-close": [tab: TabItem, index: number];
  "tab-add": [];
}>();

// refs
const tabsContainerRef = ref<HTMLElement>();
const overflowButtonRef = ref<HTMLElement>();
const overflowMenuRef = ref<HTMLElement>();
const overflowMenuOpen = ref(false);
const dropdownStyle = ref<Record<string, string>>({});
const canScrollLeft = ref(false);
const canScrollRight = ref(false);

// computado
const activeTabValue = computed({
  get: () => props.modelValue,
  set: (value) => emit("update:modelValue", value!),
});

// métodos
const getTabKey = (tab: TabItem, index: number): string | number => {
  return (tab.id ?? tab.key ?? index) as string | number;
};

const getTabLabel = (tab: TabItem): string => {
  return String(tab[props.labelKey] || tab.label || "");
};

const isTabActive = (tab: TabItem, index: number): boolean => {
  if (activeTabValue.value === undefined) {
    return index === 0;
  }
  const tabId = getTabKey(tab, index);
  return tabId === activeTabValue.value;
};

const handleTabClick = (tab: TabItem, index: number): void => {
  if (tab.disabled) return;
  const tabId = getTabKey(tab, index);
  activeTabValue.value = tabId;
  emit("tab-click", tab, index);
};

const handleTabClose = (tab: TabItem, index: number): void => {
  emit("tab-close", tab, index);
};

const handleAddTab = (): void => {
  emit("tab-add");
};

const handleTabKeydown = (event: KeyboardEvent, tab: TabItem, index: number): void => {
  if (tab.disabled) return;

  // navegação por setas
  if (event.key === "ArrowRight" || event.key === "ArrowDown") {
    event.preventDefault();
    focusNextTab(index);
  } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
    event.preventDefault();
    focusPreviousTab(index);
  } else if (event.key === "Home") {
    event.preventDefault();
    focusFirstTab();
  } else if (event.key === "End") {
    event.preventDefault();
    focusLastTab();
  } else if (event.key === "Delete" && props.closable && !tab.pinned) {
    event.preventDefault();
    handleTabClose(tab, index);
  }
};

const focusNextTab = (currentIndex: number): void => {
  const nextIndex = (currentIndex + 1) % props.tabs.length;
  focusTab(nextIndex);
};

const focusPreviousTab = (currentIndex: number): void => {
  const prevIndex = currentIndex === 0 ? props.tabs.length - 1 : currentIndex - 1;
  focusTab(prevIndex);
};

const focusFirstTab = (): void => {
  focusTab(0);
};

const focusLastTab = (): void => {
  focusTab(props.tabs.length - 1);
};

const focusTab = (index: number): void => {
  if (!tabsContainerRef.value) return;
  const tab = props.tabs[index];
  if (tab?.disabled) return;
  const tabElement = tabsContainerRef.value.querySelector(
    `[data-testid="torq-tab-${index}"]`,
  ) as HTMLElement;
  if (tabElement) {
    tabElement.focus();
    handleTabClick(tab, index);
  }
};

// rolagem
const updateScrollState = (): void => {
  if (!tabsContainerRef.value) return;
  const { scrollLeft, scrollWidth, clientWidth } = tabsContainerRef.value;
  canScrollLeft.value = scrollLeft > 0;
  canScrollRight.value = scrollLeft + clientWidth < scrollWidth - 1;
};

const scrollLeft = (): void => {
  if (!tabsContainerRef.value) return;
  tabsContainerRef.value.scrollBy({ left: -200, behavior: "smooth" });
};

const scrollRight = (): void => {
  if (!tabsContainerRef.value) return;
  tabsContainerRef.value.scrollBy({ left: 200, behavior: "smooth" });
};

// menu de overflow
const toggleOverflowMenu = (): void => {
  overflowMenuOpen.value = !overflowMenuOpen.value;
  if (overflowMenuOpen.value) {
    nextTick(() => updateDropdownPosition());
  }
};

const updateDropdownPosition = (): void => {
  if (!overflowButtonRef.value) return;
  const rect = overflowButtonRef.value.getBoundingClientRect();
  dropdownStyle.value = {
    position: "fixed",
    top: `${rect.bottom + 4}px`,
    right: `${window.innerWidth - rect.right}px`,
    zIndex: "1000",
  };
};

const handleDropdownItemClick = (tab: TabItem, index: number): void => {
  handleTabClick(tab, index);
  overflowMenuOpen.value = false;
};

const handleClickOutside = (event: MouseEvent): void => {
  if (!overflowMenuOpen.value) return;
  const target = event.target as Node;
  if (
    overflowMenuRef.value &&
    !overflowMenuRef.value.contains(target) &&
    overflowButtonRef.value &&
    !overflowButtonRef.value.contains(target)
  ) {
    overflowMenuOpen.value = false;
  }
};

// ciclo de vida
onMounted(() => {
  document.addEventListener("click", handleClickOutside);
  if (tabsContainerRef.value) {
    updateScrollState();
  }
});

onUnmounted(() => {
  document.removeEventListener("click", handleClickOutside);
});

// observar mudanças nas tabs para atualizar scroll
watch(
  () => props.tabs.length,
  () => {
    nextTick(() => updateScrollState());
  },
);
</script>

<template>
  <div
    class="bg-bg border-border relative flex items-center gap-1 border-b"
    :class="{
      'flex-col border-r border-b-0': props.orientation === 'vertical',
    }"
    :aria-orientation="props.orientation"
    role="tablist"
    data-testid="torq-tabs"
  >
    <!-- Scroll Left Button -->
    <button
      v-if="showScrollButtons && canScrollLeft"
      class="bg-bg border-border text-fg-secondary hover:bg-bg-secondary hover:text-fg inline-flex h-full w-8 cursor-pointer items-center justify-center border-r p-0 transition-all duration-200"
      :class="props.orientation === 'vertical' ? 'border-r-0 border-l' : ''"
      aria-label="Scroll left"
      type="button"
      @click="scrollLeft"
    >
      <TorqIcon
        icon="mdi:chevron-left"
        :size="16"
      />
    </button>

    <!-- Tabs Container -->
    <div
      ref="tabsContainerRef"
      class="torq-tabs-container flex-1 overflow-x-auto overflow-y-hidden"
      @scroll="updateScrollState"
    >
      <div class="flex min-w-min items-center gap-2 px-2 py-1">
        <!-- Tab Items -->
        <div
          v-for="(tab, index) in tabs"
          :key="getTabKey(tab, index)"
          class="text-fg-secondary relative inline-flex cursor-pointer items-center gap-2 rounded-t-lg border border-transparent bg-transparent px-4 py-2.5 text-sm whitespace-nowrap transition-all duration-200 select-none"
          :class="{
            'bg-bg border-border border-b-primary-600 text-primary-600 border-b-2 font-semibold shadow-sm':
              isTabActive(tab, index) && variant === 'tabs',
            'bg-primary-600 border-primary-600 rounded-full text-white shadow-md':
              isTabActive(tab, index) && variant === 'pills',
            'cursor-not-allowed opacity-50': tab.disabled,
            'hover:bg-bg-secondary hover:text-fg hover:border-border':
              !tab.disabled && !isTabActive(tab, index) && variant === 'tabs',
            'hover:bg-primary-50 dark:hover:bg-primary-950 hover:text-primary-600 dark:hover:text-primary-400':
              !tab.disabled && variant === 'pills' && !isTabActive(tab, index),
            'hover:bg-primary-700 hover:shadow-lg':
              isTabActive(tab, index) && variant === 'pills' && !tab.disabled,
            'focus:ring-primary-500 rounded-lg focus:ring-2 focus:ring-offset-2 focus:outline-none': true,
            'gap-1.5 px-3 py-1.5 text-[13px]': dense,
          }"
          :aria-selected="isTabActive(tab, index)"
          :aria-disabled="tab.disabled"
          :tabindex="isTabActive(tab, index) ? 0 : -1"
          role="tab"
          :data-testid="`torq-tab-${index}`"
          @click="handleTabClick(tab, index)"
          @keydown="handleTabKeydown($event, tab, index)"
        >
          <!-- Pinned indicator -->
          <span
            v-if="tab.pinned"
            class="text-fg-tertiary inline-flex"
            aria-label="Pinned"
          >
            <TorqIcon
              icon="mdi:pin"
              :size="12"
            />
          </span>

          <!-- Tab Icon -->
          <TorqIcon
            v-if="tab.icon"
            :icon="tab.icon"
            :size="iconSize"
            class="flex-shrink-0"
          />

          <!-- Tab Label -->
          <span
            class="overflow-hidden text-ellipsis"
            :style="{
              maxWidth: dense ? 'min(150px, max(120px, 25vw))' : 'min(200px, max(150px, 30vw))',
            }"
          >
            {{ getTabLabel(tab) }}
          </span>

          <!-- Tab Badge -->
          <span
            v-if="tab.badge"
            class="bg-danger-600 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-[5px] text-[11px] font-semibold text-white"
            :aria-label="`${tab.badge} notifications`"
          >
            {{ tab.badge }}
          </span>

          <!-- Modified indicator -->
          <span
            v-if="tab.modified"
            class="text-primary-600 inline-flex"
            aria-label="Modified"
          >
            <TorqIcon
              icon="mdi:circle"
              :size="8"
            />
          </span>

          <!-- Close Button -->
          <button
            v-if="closable && showCloseButton && !tab.pinned && !tab.disableClose"
            class="text-fg-tertiary hover:bg-bg-tertiary hover:text-fg ml-0.5 inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded border-0 bg-transparent p-0 transition-all duration-200"
            :aria-label="`Close ${getTabLabel(tab)}`"
            type="button"
            @click.stop="handleTabClose(tab, index)"
          >
            <TorqIcon
              icon="mdi:close"
              :size="14"
            />
          </button>
        </div>

        <!-- Add Button -->
        <button
          v-if="addable"
          class="border-border text-fg-secondary hover:bg-bg-secondary hover:border-primary-500 hover:text-primary-600 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border bg-transparent p-0 transition-all duration-200"
          aria-label="Add new tab"
          type="button"
          data-testid="torq-tabs-add"
          @click="handleAddTab"
        >
          <TorqIcon
            icon="mdi:plus"
            :size="16"
          />
        </button>
      </div>
    </div>

    <!-- Scroll Right Button -->
    <button
      v-if="showScrollButtons && canScrollRight"
      class="bg-bg border-border text-fg-secondary hover:bg-bg-secondary hover:text-fg inline-flex h-full w-8 cursor-pointer items-center justify-center border-0 border-l p-0 transition-all duration-200"
      aria-label="Scroll right"
      type="button"
      @click="scrollRight"
    >
      <TorqIcon
        icon="mdi:chevron-right"
        :size="16"
      />
    </button>

    <!-- Overflow Menu -->
    <button
      v-if="showOverflowMenu && tabs.length > 0"
      ref="overflowButtonRef"
      class="bg-bg border-border text-fg-secondary hover:bg-bg-secondary hover:text-fg inline-flex h-full w-8 cursor-pointer items-center justify-center border-0 border-l p-0 transition-all duration-200"
      aria-label="More tabs"
      type="button"
      data-testid="torq-tabs-overflow"
      @click="toggleOverflowMenu"
    >
      <TorqIcon
        icon="mdi:dots-horizontal"
        :size="16"
      />
    </button>

    <!-- Overflow Dropdown -->
    <Teleport to="body">
      <div
        v-if="overflowMenuOpen"
        ref="overflowMenuRef"
        class="bg-bg border-border max-h-[400px] max-w-[300px] min-w-[200px] overflow-y-auto rounded-lg border p-1 shadow-lg"
        :style="dropdownStyle"
        data-testid="torq-tabs-dropdown"
      >
        <div
          v-for="(tab, index) in tabs"
          :key="getTabKey(tab, index)"
          class="text-fg-secondary flex cursor-pointer items-center gap-2 rounded-md px-3 py-2 text-sm transition-all duration-200"
          :class="{
            'bg-primary-50 dark:bg-primary-950 text-primary-600 dark:text-primary-400 font-medium':
              isTabActive(tab, index),
            'hover:bg-bg-secondary hover:text-fg': !isTabActive(tab, index),
          }"
          @click="handleDropdownItemClick(tab, index)"
        >
          <TorqIcon
            v-if="tab.icon"
            :icon="tab.icon"
            :size="16"
            class="flex-shrink-0"
          />
          <span class="flex-1 overflow-hidden text-ellipsis whitespace-nowrap">{{
            getTabLabel(tab)
          }}</span>
          <span
            v-if="tab.badge"
            class="bg-danger-600 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-[5px] text-[11px] font-semibold text-white"
          >
            {{ tab.badge }}
          </span>
        </div>
      </div>
    </Teleport>
  </div>
</template>
