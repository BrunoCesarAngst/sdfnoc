<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from "vue";
import type { TabItem } from "@/composables/navigation/useTorqTabs";
import TorqIcon from "@/components/base/TorqIcon.vue";
import { tabRecipe } from "@/recipes/navigation/tabs";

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

// Classes CSS geradas pelo recipe (ponto único de verdade) - base recipe para elementos estruturais
const baseRecipe = computed(() =>
  tabRecipe(props.variant, props.orientation, false, false, props.dense),
);

// Função helper para obter classes da tab usando recipe
const getTabClasses = (tab: TabItem, index: number): string[] => {
  const active = isTabActive(tab, index);
  const tabRecipeResult = tabRecipe(
    props.variant,
    props.orientation,
    active,
    tab.disabled || false,
    props.dense,
  );

  return [
    ...tabRecipeResult.tab,
    ...(active ? tabRecipeResult.tabActive : []),
    ...(tab.disabled ? tabRecipeResult.tabDisabled : []),
    ...(!tab.disabled && !active ? tabRecipeResult.tabHover : []),
  ];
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
    :class="baseRecipe.container"
    :aria-orientation="props.orientation"
    role="tablist"
    data-testid="torq-tabs"
  >
    <!-- Scroll Left Button -->
    <button
      v-if="showScrollButtons && canScrollLeft"
      :class="[
        ...baseRecipe.scrollButton,
        ...(props.orientation === 'vertical' ? baseRecipe.scrollButtonVertical : []),
      ]"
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
      :class="baseRecipe.tabsContainer"
      @scroll="updateScrollState"
    >
      <div :class="baseRecipe.tabsInner">
        <!-- Tab Items -->
        <div
          v-for="(tab, index) in tabs"
          :key="getTabKey(tab, index)"
          :class="getTabClasses(tab, index)"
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
            :class="baseRecipe.pinnedIndicator"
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
            :class="baseRecipe.tabIcon.join(' ')"
          />

          <!-- Tab Label -->
          <span
            :class="[...baseRecipe.tabLabel, dense ? 'torq-tab-label-dense' : 'torq-tab-label']"
          >
            {{ getTabLabel(tab) }}
          </span>

          <!-- Tab Badge -->
          <span
            v-if="tab.badge"
            :class="baseRecipe.tabBadge.join(' ')"
            :aria-label="`${tab.badge} notifications`"
          >
            {{ tab.badge }}
          </span>

          <!-- Modified indicator -->
          <span
            v-if="tab.modified"
            :class="baseRecipe.modifiedIndicator"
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
            :class="baseRecipe.closeButton"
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
          :class="baseRecipe.addButton"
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
      :class="baseRecipe.scrollButtonRight"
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
      :class="baseRecipe.scrollButtonRight"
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
        :class="baseRecipe.dropdown"
        data-testid="torq-tabs-dropdown"
      >
        <div
          v-for="(tab, index) in tabs"
          :key="getTabKey(tab, index)"
          :class="[
            ...baseRecipe.dropdownItem,
            {
              'bg-primary-50 dark:bg-primary-950 text-primary-600 dark:text-primary-400 font-medium':
                isTabActive(tab, index),
              'hover:bg-bg-secondary hover:text-fg': !isTabActive(tab, index),
            },
          ]"
          @click="handleDropdownItemClick(tab, index)"
        >
          <TorqIcon
            v-if="tab.icon"
            :icon="tab.icon"
            :size="16"
            :class="baseRecipe.tabIcon.join(' ')"
          />
          <span :class="baseRecipe.dropdownItemLabel">{{ getTabLabel(tab) }}</span>
          <span
            v-if="tab.badge"
            :class="baseRecipe.tabBadge.join(' ')"
          >
            {{ tab.badge }}
          </span>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.torq-tab-label {
  max-width: min(200px, max(150px, 30vw));
}

.torq-tab-label-dense {
  max-width: min(150px, max(120px, 25vw));
}

.torq-tabs-dropdown {
  position: fixed;
  z-index: 1000;
}
</style>
