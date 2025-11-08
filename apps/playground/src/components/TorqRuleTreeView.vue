<script setup lang="ts">
import { computed } from "vue";
import { TorqTreeView } from "@torq/ds";

export interface TorqRuleTreeNode {
  id: string;
  label: string;
  icon?: string;
  comentario?: string | null;
  comentado?: boolean;
  tipo: string;
  children?: TorqRuleTreeNode[];
}

const props = withDefaults(
  defineProps<{
    items: TorqRuleTreeNode[];
    active?: string[];
  }>(),
  {
    active: () => [],
  }
);

const emit = defineEmits<{
  "update:active": [ids: string[]];
  context: [payload: { event: MouseEvent; item: TorqRuleTreeNode }];
  dblclick: [node: TorqRuleTreeNode];
}>();

const atuantes = computed({
  get: () => props.active,
  set: (value: string[]) => emit("update:active", value),
});

function getChildren(node: TorqRuleTreeNode): TorqRuleTreeNode[] {
  return node.children ?? [];
}

function getLabel(node: TorqRuleTreeNode): string {
  const comentario = node.comentario ? ` // ${node.comentario}` : "";
  return `${node.label}${comentario}`;
}

function getKey(node: TorqRuleTreeNode): string {
  return node.id;
}

function handleContext(event: MouseEvent, node: TorqRuleTreeNode) {
  emit("context", { event, item: node });
}

function handleDblClick(node: TorqRuleTreeNode) {
  emit("dblclick", node);
}
</script>

<template>
  <TorqTreeView
    :items="props.items"
    :get-children="getChildren"
    :get-label="getLabel"
    :get-key="getKey"
    :active="atuantes"
    open-on-click
    @update:active="atuantes = $event"
  >
    <template #prepend="{ item }">
      <span class="mr-2 text-xs text-fg-muted">{{ item.id }}</span>
      <span v-if="item.icon" :class="['text-lg leading-none', 'text-primary-500']">
        <i :class="item.icon" />
      </span>
    </template>

    <template #label="{ item }">
      <span
        :class="[
          'text-sm rounded-md px-2 py-1 transition',
          'hover:bg-surface-hover focus:bg-surface-hover focus:outline-none',
          item.comentado ? 'italic text-fg-secondary' : 'text-fg',
        ]"
        tabindex="0"
        @contextmenu.prevent="handleContext($event, item)"
        @dblclick="handleDblClick(item)"
      >
        {{ item.label }}
        <span v-if="item.comentario" class="text-xs text-fg-muted"> // {{ item.comentario }} </span>
      </span>
    </template>
  </TorqTreeView>
</template>

<style scoped>
i {
  font-style: normal;
}
</style>
