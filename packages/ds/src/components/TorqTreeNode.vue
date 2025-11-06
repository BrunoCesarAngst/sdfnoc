<script setup lang="ts">
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore - componente recursivo com pass-through de slot causa erros de tipo
defineOptions({
  name: "TorqTreeNode",
});

import { computed } from "vue";
import TorqIcon from "./TorqIcon.vue";
import { iconRegistry } from "../utils/icon-registry";
import type { ColorToken } from "../types";

export interface TorqTreeItem {
  readonly [key: string]: unknown;
}

export interface TorqTreeItemType {
  readonly icon?: string;
  readonly color?: ColorToken;
  readonly class?: string | ((item: TorqTreeItem) => string);
  readonly muted?: boolean;
  readonly badge?: (item: TorqTreeItem) => string | number | null;
}

export interface TorqTreeTypes {
  readonly [key: string]: TorqTreeItemType;
}

export interface TorqTreeNodeSlotProps {
  item: TorqTreeItem;
  type: TorqTreeItemType | undefined;
}

export interface Props {
  item: TorqTreeItem;
  level: number;
  itemKey: string;
  itemText: string;
  itemChildren: string;
  openItems: Set<string | number>;
  activeItems: Set<string | number>;
  types?: TorqTreeTypes;
  dense?: boolean;
  activatable?: boolean;
  color?: ColorToken;
}

const props = withDefaults(defineProps<Props>(), {
  types: () => ({}),
  dense: false,
  activatable: true,
  color: "brand",
});

const emit = defineEmits<{
  (e: "toggle", item: TorqTreeItem): void;
  (e: "activate", item: TorqTreeItem): void;
  (e: "contextmenu", event: MouseEvent, item: TorqTreeItem): void;
}>();

// computado
const children = computed((): readonly TorqTreeItem[] | undefined => {
  const value = props.item[props.itemChildren];
  return Array.isArray(value) ? value : undefined;
});

const hasChildren = computed(
  (): boolean => children.value !== undefined && children.value.length > 0
);

const isOpen = computed((): boolean => props.openItems.has(getItemKey(props.item)));

const isActive = computed((): boolean => props.activeItems.has(getItemKey(props.item)));

const currentType = computed((): TorqTreeItemType | undefined => {
  const typeKey = props.item.type;
  return typeof typeKey === "string" && props.types ? props.types[typeKey] : undefined;
});

const defaultText = computed((): string => {
  const value = props.item[props.itemText];
  return typeof value === "string" ? value : "";
});

const badgeValue = computed((): string | number | null => {
  if (!currentType.value?.badge) return null;
  return typeof currentType.value.badge === "function" ? currentType.value.badge(props.item) : null;
});

const activeColorClass = computed((): string => {
  const colorMap: Readonly<Record<string, string>> = {
    // Tokens do Design System
    brand: "bg-brand/10 text-high font-medium",
    primary: "bg-primary/10 text-high font-medium",
    success: "bg-success/10 text-high font-medium",
    warning: "bg-warning/10 text-high font-medium",
    danger: "bg-danger/10 text-high font-medium",
    error: "bg-error/10 text-high font-medium",
    info: "bg-info/10 text-high font-medium",
    gray: "bg-gray/10 text-high font-medium",
    // Compatibilidade com nomes antigos (deprecated)
    blue: "bg-primary/10 text-high font-medium", // mapeia para primary/brand
    green: "bg-success/10 text-high font-medium",
    red: "bg-danger/10 text-high font-medium",
    yellow: "bg-warning/10 text-high font-medium",
    purple: "bg-primary/10 text-high font-medium", // mapeia para primary/brand
    orange: "bg-warning/10 text-high font-medium",
  };

  return colorMap[props.color] || colorMap.brand;
});

// verifica se o ícone está registrado no iconRegistry
const isRegisteredIcon = computed((): boolean => {
  return currentType.value?.icon ? iconRegistry.has(currentType.value.icon) : false;
});

// métodos (usando CSS variables para cores dinâmicas)
function getColorValue(color: string): string {
  const colorMap: Readonly<Record<string, string>> = {
    // Tokens do Design System
    brand: "var(--color-brand)",
    primary: "var(--color-primary)",
    success: "var(--color-success)",
    warning: "var(--color-warning)",
    danger: "var(--color-danger)",
    error: "var(--color-error)",
    info: "var(--color-info)",
    gray: "var(--color-gray)",
    // Compatibilidade com nomes antigos (deprecated)
    blue: "var(--color-primary)", // mapeia para primary/brand
    green: "var(--color-success)",
    red: "var(--color-danger)",
    yellow: "var(--color-warning)",
    purple: "var(--color-primary)", // mapeia para primary/brand
    orange: "var(--color-warning)",
  };

  return colorMap[color] || color;
}

function getItemKey(item: TorqTreeItem, index?: number): string | number {
  const value = item[props.itemKey];
  if (value !== undefined && (typeof value === "string" || typeof value === "number")) {
    return value;
  }
  return index ?? 0;
}

function handleClick(): void {
  if (props.activatable) {
    emit("activate", props.item);
  }
}
</script>

<template>
  <div class="torq-tree-node" :data-testid="`torq-tree-node-${getItemKey(item)}`">
    <!-- Node content -->
    <div
      :class="[
        'flex items-center gap-1 px-2 rounded cursor-pointer transition-colors',
        dense ? 'py-0.5 text-sm' : 'py-1.5',
        isActive ? activeColorClass : 'hover:bg-elevated',
        { 'opacity-60': currentType?.muted },
      ]"
      :style="{ paddingLeft: `${level * 16 + 8}px` }"
      @click="handleClick"
      @contextmenu.prevent="$emit('contextmenu', $event, item)"
    >
      <!-- Toggle icon -->
      <div
        v-if="hasChildren"
        class="w-4 h-4 flex items-center justify-center flex-shrink-0 text-low hover:text-high"
        data-testid="torq-tree-toggle"
        @click.stop="$emit('toggle', item)"
      >
        <svg
          :class="['w-3 h-3 transition-transform', { 'rotate-90': isOpen }]"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fill-rule="evenodd"
            d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
            clip-rule="evenodd"
          />
        </svg>
      </div>
      <div v-else class="w-4" />

      <!-- Prepend slot (icon) -->
      <div class="flex-shrink-0" data-testid="torq-tree-prepend">
        <slot name="prepend" :item="item" :type="currentType">
          <!-- MDI Icon (se registrado no iconRegistry) -->
          <TorqIcon
            v-if="currentType?.icon && isRegisteredIcon"
            :icon="currentType.icon"
            :size="dense ? 16 : 20"
            :color="currentType?.color ? getColorValue(currentType.color) : undefined"
            class="torq-tree-node-icon"
          />
          <!-- Emoji/Texto (fallback para compatibilidade) -->
          <span
            v-else-if="currentType?.icon"
            :class="[
              'text-sm',
              currentType?.color ? `text-${currentType.color}-600` : 'text-medium',
            ]"
          >
            {{ currentType.icon }}
          </span>
        </slot>
      </div>

      <!-- Label slot -->
      <div
        class="flex-1 flex items-center gap-2 min-w-0"
        :class="
          typeof currentType?.class === 'function' ? currentType.class(item) : currentType?.class
        "
        data-testid="torq-tree-label"
      >
        <slot name="label" :item="item" :type="currentType">
          <span class="truncate text-high">{{ defaultText }}</span>
        </slot>

        <!-- Badge -->
        <span
          v-if="badgeValue"
          class="ml-auto text-[11px] px-1.5 py-0.5 rounded bg-elevated text-medium flex-shrink-0"
          data-testid="torq-tree-badge"
        >
          {{ badgeValue }}
        </span>
      </div>

      <!-- Append slot -->
      <div v-if="$slots.append" class="flex-shrink-0" data-testid="torq-tree-append">
        <slot name="append" :item="item" :type="currentType" />
      </div>
    </div>

    <!-- Children (recursive) -->
    <div v-if="hasChildren && isOpen" class="torq-tree-children" data-testid="torq-tree-children">
      <TorqTreeNode
        v-for="(child, index) in children"
        :key="getItemKey(child, index)"
        :item="child"
        :level="level + 1"
        :item-key="itemKey"
        :item-text="itemText"
        :item-children="itemChildren"
        :open-items="openItems"
        :active-items="activeItems"
        :types="types"
        :dense="dense"
        :activatable="activatable"
        :color="color"
        @toggle="$emit('toggle', $event)"
        @activate="$emit('activate', $event)"
        @contextmenu="(event, item) => $emit('contextmenu', event, item)"
      >
        <!-- Pass through slots recursively -->
        <template v-if="$slots.prepend" #prepend="childSlotProps: TorqTreeNodeSlotProps">
          <slot name="prepend" v-bind="childSlotProps" />
        </template>
        <template v-if="$slots.label" #label="childSlotProps: TorqTreeNodeSlotProps">
          <slot name="label" v-bind="childSlotProps" />
        </template>
        <template v-if="$slots.append" #append="childSlotProps: TorqTreeNodeSlotProps">
          <slot name="append" v-bind="childSlotProps" />
        </template>
      </TorqTreeNode>
    </div>
  </div>
</template>
