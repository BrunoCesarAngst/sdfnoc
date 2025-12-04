<script setup lang="ts">
import { computed } from "vue";
import {
  useTorqContextMenu,
  type TorqMenuItem,
  type UseTorqContextMenuProps,
} from "@/composables/overlay/useTorqContextMenu";
import TorqIcon from "@/components/base/TorqIcon.vue";
import { createEventMapper, type EmitFn } from "@/utils/event-mapper";
import { contextMenuItemRecipe, contextMenuRecipe } from "@/recipes/overlay/context-menu";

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
const state = useTorqContextMenu(props, createEventMapper(emit as EmitFn));

// computado para largura do menu
const menuWidth = computed(() => `${Math.min(props.maxWidth ?? 280, 320)}px`);

// Classes CSS geradas pelo recipe (ponto único de verdade)
const recipe = computed(() => contextMenuRecipe(props.dense));

const itemClasses = computed(() => {
  return (index: number, item: TorqMenuItem): string => {
    return contextMenuItemRecipe(
      props.dense,
      state.activeIndex.value === index && !item.disabled,
      item.disabled || false,
      item.danger || false,
    ).join(" ");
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
      :class="recipe.container"
      :data-width="menuWidth"
      :data-x="props.x"
      :data-y="props.y"
      data-testid="torq-context-menu"
      tabindex="-1"
      role="menu"
      @keydown="state.handleKeyDown"
    >
      <div
        :class="recipe.itemsContainer(dense)"
        data-testid="torq-context-menu-items"
      >
        <template
          v-for="(item, i) in items"
          :key="i"
        >
          <!-- Divider -->
          <div
            v-if="item.divider"
            :class="recipe.divider"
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
              :class="recipe.icon"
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
              :class="recipe.label"
              data-testid="torq-context-menu-label"
              >{{ item.label }}</span
            >

            <!-- Shortcut -->
            <span
              v-if="item.shortcut"
              :class="recipe.shortcut"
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
