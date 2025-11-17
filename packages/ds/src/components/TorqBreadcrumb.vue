<!--
  TorqBreadcrumb - Navegação Hierárquica

  Mostra o caminho hierárquico até o item atual.
  Suporta clique para navegação e ícones customizados.
-->
<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, defineComponent, h, getCurrentInstance } from "vue";
import TorqIcon from "./TorqIcon.vue";
import type { TorqBreadcrumbProps, BreadcrumbItem } from "./breadcrumb-types";

defineOptions({ name: "TorqBreadcrumb" });

export type { BreadcrumbItem };

// Tentar obter o router do Vue Router (opcional)
// Usa getCurrentInstance para acessar o router injetado via globalProperties
const instance = getCurrentInstance();
const router =
  (instance?.appContext?.config?.globalProperties?.$router as {
    push: (
      to:
        | string
        | {
            name?: string;
            path?: string;
            params?: Record<string, unknown>;
            query?: Record<string, unknown>;
          },
    ) => void;
  } | null) || null;

const props = withDefaults(defineProps<TorqBreadcrumbProps>(), {
  items: () => [],
  separator: "/",
  itemLabel: "label",
  itemIcon: "icon",
  maxItems: Infinity,
  showIcon: true,
  iconSize: 16,
  dense: false,
  ariaLabel: "Breadcrumb",
});

const emit = defineEmits<{ "item-click": [item: BreadcrumbItem, index: number] }>();

const ellipsisMenuOpen = ref(false);
const ellipsisRef = ref<globalThis.HTMLElement | null>(null);
const menuRef = ref<globalThis.HTMLElement | null>(null);
const dropdownStyle = ref<Record<string, string>>({});

const showCollapsed = computed(() => props.maxItems < props.items.length && props.items.length > 0);

const visibleItems = computed(() => {
  if (!showCollapsed.value)
    return {
      first: null as BreadcrumbItem | null,
      collapsed: [] as BreadcrumbItem[],
      last: [] as BreadcrumbItem[],
    };
  const items = props.items as BreadcrumbItem[];
  const max = props.maxItems as number;
  const first = items[0];
  const lastCount = Math.floor((max - 1) / 2);
  const last = items.slice(-lastCount);
  const collapsed = items.slice(1, items.length - lastCount);
  return { first, collapsed, last };
});

const getItemLabel = (item: BreadcrumbItem): string => {
  const labelKey = props.itemLabel || "label";
  const itemRecord = item as Record<string, unknown>;
  return String(itemRecord[labelKey] || item.label || "");
};
const getItemKey = (item: BreadcrumbItem, index: number): string | number =>
  item.id || item.key || index;

const handleItemClick = (item: BreadcrumbItem, index: number) => {
  // Navegação automática se o item tiver a propriedade 'to'
  if (item.to && router) {
    try {
      if (typeof item.to === "string") {
        router.push(item.to);
      } else if (typeof item.to === "object" && item.to.path) {
        router.push(item.to);
      }
    } catch (error) {
      // Se a navegação falhar, apenas emite o evento
      // Erro silencioso - o evento item-click permite tratamento customizado
      if (import.meta.env.DEV) {
        // eslint-disable-next-line no-console
        console.warn("Erro ao navegar no breadcrumb:", error);
      }
    }
  }
  // Sempre emite o evento para permitir handlers customizados
  emit("item-click", item, index);
};

const handleCollapsedItemClick = (item: BreadcrumbItem, collapsedIndex: number) => {
  const actualIndex = 1 + collapsedIndex;
  // Navegação automática se o item tiver a propriedade 'to'
  if (item.to && router) {
    try {
      if (typeof item.to === "string") {
        router.push(item.to);
      } else if (typeof item.to === "object" && item.to.path) {
        router.push(item.to);
      }
    } catch (error) {
      // Se a navegação falhar, apenas emite o evento
      // Erro silencioso - o evento item-click permite tratamento customizado
      if (import.meta.env.DEV) {
        // eslint-disable-next-line no-console
        console.warn("Erro ao navegar no breadcrumb:", error);
      }
    }
  }
  // Sempre emite o evento para permitir handlers customizados
  emit("item-click", item, actualIndex);
  ellipsisMenuOpen.value = false;
};

const toggleEllipsisMenu = () => {
  ellipsisMenuOpen.value = !ellipsisMenuOpen.value;
  if (ellipsisMenuOpen.value) updateDropdownPosition();
};

const updateDropdownPosition = () => {
  if (!ellipsisRef.value) return;
  const rect = ellipsisRef.value.getBoundingClientRect();
  dropdownStyle.value = {
    position: "fixed",
    top: `${rect.bottom + 4}px`,
    left: `${rect.left}px`,
    zIndex: "1000",
  };
};

const handleClickOutside = (event: MouseEvent) => {
  if (!ellipsisMenuOpen.value) return;
  const target = event.target as globalThis.Node;
  if (
    menuRef.value &&
    !menuRef.value.contains(target) &&
    ellipsisRef.value &&
    !ellipsisRef.value.contains(target)
  ) {
    ellipsisMenuOpen.value = false;
  }
};

const BreadcrumbItemComponent = defineComponent({
  name: "BreadcrumbItem",
  props: {
    item: { type: Object as () => BreadcrumbItem, required: true },
    isLast: { type: Boolean, default: false },
    separator: { type: String, default: "/" },
    showIcon: { type: Boolean, default: true },
    iconSize: { type: Number, default: 16 },
  },
  emits: ["click"],
  setup(props, { emit }) {
    const handleClick = () => {
      if (!props.isLast) emit("click");
    };

    return () => {
      const isClickable = !props.isLast;
      const itemRecord = props.item as Record<string, unknown>;
      const icon = itemRecord.icon as string | undefined;
      const label = (itemRecord.label || props.item.label || "") as string;

      return h("div", { class: "flex items-center gap-2" }, [
        h(
          isClickable ? "button" : "span",
          {
            class: [
              "inline-flex items-center gap-1.5 px-2 py-1.5 text-sm bg-transparent border-0 rounded-md cursor-default no-underline transition-all whitespace-nowrap",
              {
                "font-medium text-fg": props.isLast,
                "cursor-pointer text-primary-600 hover:bg-bg-secondary hover:text-primary-700 active:bg-bg-tertiary":
                  isClickable,
              },
            ],
            onClick: isClickable ? handleClick : undefined,
            "aria-current": props.isLast ? "page" : undefined,
            type: isClickable ? "button" : undefined,
          },
          [
            props.showIcon &&
              icon &&
              h(TorqIcon, { icon, size: props.iconSize, class: "flex-shrink-0" }),
            h("span", { class: "overflow-hidden text-ellipsis" }, label),
          ],
        ),
        !props.isLast &&
          h(
            "span",
            { class: "text-fg-tertiary text-sm select-none", "aria-hidden": "true" },
            props.separator,
          ),
      ]);
    };
  },
});

onMounted(() => document.addEventListener("click", handleClickOutside));
onUnmounted(() => document.removeEventListener("click", handleClickOutside));
</script>

<template>
  <nav
    class="flex items-center"
    :aria-label="ariaLabel"
    data-testid="torq-breadcrumb"
  >
    <ol class="m-0 flex list-none flex-wrap items-center gap-1 p-0">
      <template v-if="showCollapsed">
        <li
          v-if="visibleItems.first"
          class="flex items-center gap-1"
          data-testid="torq-breadcrumb-item"
        >
          <BreadcrumbItemComponent
            :item="visibleItems.first"
            :is-last="false"
            :separator="separator"
            :show-icon="showIcon"
            :icon-size="iconSize"
            @click="handleItemClick(visibleItems.first, 0)"
          />
        </li>

        <li class="relative flex items-center gap-1">
          <button
            ref="ellipsisRef"
            class="text-fg-secondary hover:bg-bg-secondary hover:text-fg inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border-0 bg-transparent p-0 font-medium transition-all"
            :class="dense ? 'h-7 w-7' : 'h-8 w-8'"
            :aria-label="`Mostrar ${visibleItems.collapsed.length} itens ocultos`"
            data-testid="torq-breadcrumb-ellipsis"
            type="button"
            @click="toggleEllipsisMenu"
          >
            <TorqIcon
              v-if="showIcon"
              icon="mdi:dots-horizontal"
              :size="iconSize"
            />
            <span v-else>...</span>
          </button>

          <Teleport to="body">
            <div
              v-if="ellipsisMenuOpen"
              ref="menuRef"
              class="bg-bg border-border max-w-[300px] min-w-[200px] overflow-hidden rounded-lg border shadow-lg"
              :style="dropdownStyle"
              data-testid="torq-breadcrumb-dropdown"
            >
              <div
                v-for="(collapsedItem, index) in visibleItems.collapsed"
                :key="getItemKey(collapsedItem, index)"
                class="text-fg hover:bg-bg-secondary active:bg-bg-tertiary flex cursor-pointer items-center gap-2 px-4 py-2.5 text-sm transition-[background] duration-150"
                @click="handleCollapsedItemClick(collapsedItem, index)"
              >
                <TorqIcon
                  v-if="showIcon && collapsedItem.icon"
                  :icon="collapsedItem.icon"
                  :size="iconSize"
                  class="flex-shrink-0"
                />
                <span>{{ getItemLabel(collapsedItem) }}</span>
              </div>
            </div>
          </Teleport>

          <span
            class="text-fg-tertiary text-sm select-none"
            aria-hidden="true"
            >{{ separator }}</span>
        </li>

        <li
          v-for="(lastItem, index) in visibleItems.last"
          :key="getItemKey(lastItem, index)"
          class="flex items-center gap-1"
          data-testid="torq-breadcrumb-item"
        >
          <BreadcrumbItemComponent
            :item="lastItem"
            :is-last="index === visibleItems.last.length - 1"
            :separator="separator"
            :show-icon="showIcon"
            :icon-size="iconSize"
            @click="handleItemClick(lastItem, items.length - visibleItems.last.length + index)"
          />
        </li>
      </template>

      <template v-else>
        <li
          v-for="(breadcrumbItem, index) in items"
          :key="getItemKey(breadcrumbItem, index)"
          class="flex items-center gap-1"
          data-testid="torq-breadcrumb-item"
        >
          <BreadcrumbItemComponent
            :item="breadcrumbItem"
            :is-last="index === items.length - 1"
            :separator="separator"
            :show-icon="showIcon"
            :icon-size="iconSize"
            @click="handleItemClick(breadcrumbItem, index)"
          />
        </li>
      </template>
    </ol>
  </nav>
</template>
