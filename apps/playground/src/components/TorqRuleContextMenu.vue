<script setup lang="ts">
import { TorqCard, TorqIcon } from "@torq/ds";

export interface RuleMenuAction {
  title: string;
  icon: string;
  action: "copiar" | "colar" | "editar" | "deletar" | "adicionar";
  type?: string;
  disabled?: boolean;
}

export interface RuleMenuGroup {
  title: string;
  items: RuleMenuAction[];
}

withDefaults(
  defineProps<{
    visible: boolean;
    x: number;
    y: number;
    actions?: RuleMenuAction[];
    groups?: RuleMenuGroup[];
  }>(),
  {
    actions: () => [],
    groups: () => [],
  }
);

const emit = defineEmits<{
  select: [value: RuleMenuAction];
  close: [];
}>();

function handleSelect(item: RuleMenuAction) {
  if (item.disabled) return;
  emit("select", item);
}
</script>

<template>
  <Teleport to="body">
    <div v-if="visible" class="fixed inset-0 z-40" @click="emit('close')" />

    <div v-if="visible" class="fixed z-50" :style="{ top: `${y}px`, left: `${x}px` }">
      <TorqCard class="w-64 space-y-3 border border-border bg-surface shadow-xl">
        <div v-if="actions.length" class="space-y-1">
          <button
            v-for="item in actions"
            :key="item.title"
            type="button"
            :disabled="item.disabled"
            class="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition hover:bg-surface-hover disabled:cursor-not-allowed disabled:text-fg-disabled"
            @click="handleSelect(item)"
          >
            <TorqIcon :name="item.icon" size="sm" class="text-fg-secondary" />
            <span>{{ item.title }}</span>
          </button>
        </div>

        <div
          v-for="group in groups"
          :key="group.title"
          class="space-y-1 border-t border-border pt-2"
        >
          <p class="px-3 text-xs font-semibold uppercase tracking-wide text-fg-muted">
            {{ group.title }}
          </p>
          <button
            v-for="item in group.items"
            :key="item.title"
            type="button"
            :disabled="item.disabled"
            class="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition hover:bg-surface-hover disabled:cursor-not-allowed disabled:text-fg-disabled"
            @click="handleSelect(item)"
          >
            <TorqIcon :name="item.icon" size="sm" class="text-primary-500" />
            <span class="capitalize">{{ item.title }}</span>
          </button>
        </div>
      </TorqCard>
    </div>
  </Teleport>
</template>
