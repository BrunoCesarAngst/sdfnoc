<script setup lang="ts">
import { computed } from "vue";
import {
  useTorqContextMenu,
  type TorqMenuItem,
  type UseTorqContextMenuProps,
} from "../composables/useTorqContextMenu";
import TorqIcon from "./TorqIcon.vue";

defineOptions({
  name: "TorqContextMenu",
});

interface Props extends UseTorqContextMenuProps {}

const props = withDefaults(defineProps<Props>(), {
  teleportTo: "body",
  maxWidth: 280,
  dense: false,
  closeOnScroll: true,
  closeOnBlur: true,
});

const emit = defineEmits<{
  (e: "update:modelValue", value: boolean): void;
  (e: "select", item: TorqMenuItem): void;
  (e: "open"): void;
  (e: "close"): void;
}>();

// lógica headless (gerenciamento de estado)
const state = useTorqContextMenu(props, (event: string, ...args: unknown[]) => {
  if (event === "update:modelValue") emit("update:modelValue", args[0] as boolean);
  if (event === "select") emit("select", args[0] as TorqMenuItem);
  if (event === "open") emit("open");
  if (event === "close") emit("close");
});

// computado para largura do menu
const menuWidth = computed(() => `${Math.min(props.maxWidth ?? 280, 320)}px`);

// computado para classes dos itens
const itemClasses = computed(() => {
  return (index: number, item: TorqMenuItem): string => {
    const baseClasses = [
      "flex",
      "items-center",
      "gap-3",
      "w-full",
      "border-0",
      "rounded-lg",
      "bg-transparent",
      "text-gray-900",
      "dark:text-gray-100",
      "text-left",
      "cursor-pointer",
      "transition-all",
      "duration-200",
      "outline-none",
    ];

    const sizeClasses = props.dense
      ? ["px-3", "py-1.5", "text-[13px]"]
      : ["px-3", "py-2.5", "text-sm"];

    const activeClasses =
      state.activeIndex.value === index && !item.disabled
        ? ["bg-primary-50", "dark:bg-primary-950", "text-primary-600", "dark:text-primary-400"]
        : [];

    const disabledClasses = item.disabled
      ? ["text-gray-400", "dark:text-gray-500", "cursor-not-allowed", "opacity-40"]
      : ["hover:bg-gray-50", "dark:hover:bg-gray-800", "active:scale-[0.98]"];

    const dangerClasses =
      item.danger && !item.disabled
        ? [
            "text-danger-600",
            "dark:text-danger-400",
            "hover:bg-danger-50",
            "dark:hover:bg-danger-950",
          ]
        : [];

    return [
      ...baseClasses,
      ...sizeClasses,
      ...activeClasses,
      ...disabledClasses,
      ...dangerClasses,
    ].join(" ");
  };
});
</script>

<template>
  <Teleport
    :to="teleportTo || 'body'"
    :disabled="teleportTo === null || teleportTo === undefined"
  >
    <div
      v-if="modelValue"
      :ref="(el) => (state.panel.value = el as HTMLElement)"
      class="torq-context-menu fixed z-[9999] overflow-hidden rounded-xl border border-gray-200 bg-white shadow-2xl backdrop-blur-sm outline-none dark:border-gray-700 dark:bg-gray-900"
      :data-width="menuWidth"
      :data-x="props.x"
      :data-y="props.y"
      data-testid="torq-context-menu"
      tabindex="-1"
      role="menu"
      @keydown="state.handleKeyDown"
    >
      <div
        :class="dense ? 'p-1' : 'p-2'"
        class="max-h-80 overflow-y-auto"
        data-testid="torq-context-menu-items"
      >
        <template
          v-for="(item, i) in items"
          :key="i"
        >
          <!-- Divider -->
          <div
            v-if="item.divider"
            class="my-2 h-px border-t border-gray-200 opacity-50 dark:border-gray-700"
            data-testid="torq-context-menu-divider"
            role="separator"
          />

          <!-- Menu Item -->
          <button
            v-else
            type="button"
            :class="itemClasses(i, item)"
            :disabled="item.disabled"
            :data-testid="`torq-context-menu-item-${i}`"
            role="menuitem"
            @click="state.trigger(i)"
            @mouseenter="state.activeIndex.value = i"
          >
            <!-- Icon -->
            <TorqIcon
              v-if="item.icon && typeof item.icon === 'string'"
              :icon="item.icon"
              :size="18"
              class="flex-shrink-0"
              data-testid="torq-context-menu-icon"
            />

            <component
              :is="item.icon"
              v-else-if="item.icon && typeof item.icon !== 'string'"
              class="h-[18px] w-[18px] flex-shrink-0"
              data-testid="torq-context-menu-icon"
            />

            <!-- Label -->
            <span
              class="flex-1 overflow-hidden font-medium text-ellipsis whitespace-nowrap"
              data-testid="torq-context-menu-label"
              >{{ item.label }}</span>

            <!-- Shortcut -->
            <span
              v-if="item.shortcut"
              class="font-mono text-xs text-gray-400 opacity-70 dark:text-gray-500"
              data-testid="torq-context-menu-shortcut"
            >
              {{ item.shortcut }}
            </span>
          </button>
        </template>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.torq-context-menu[data-width] {
  width: attr(data-width);
}

.torq-context-menu[data-x] {
  left: attr(data-x px);
}

.torq-context-menu[data-y] {
  top: attr(data-y px);
}
</style>
