<script setup lang="ts">
import { computed, useAttrs, useSlots } from "vue";
import { TorqDataTable, type DataTableColumn } from "@torq/ds";
import TorqToolbarCard from "./TorqToolbarCard.vue";

const props = withDefaults(
  defineProps<{
    title: string;
    items: Record<string, unknown>[];
    columns: DataTableColumn[];
    modelValue?: string;
    searchPlaceholder?: string;
    searchableKeys?: string[];
    loading?: boolean;
    itemKey?: string;
    dense?: boolean;
  }>(),
  {
    modelValue: "",
    searchPlaceholder: "Buscar...",
    searchableKeys: undefined,
    loading: false,
    itemKey: "id",
    dense: false,
  },
);

const emit = defineEmits<{
  "update:modelValue": [value: string];
  search: [value: string];
  "row-dblclick": [row: Record<string, unknown>];
}>();

const attrs = useAttrs();
const slots = useSlots();

const searchTerm = computed({
  get: () => props.modelValue ?? "",
  set: (value: string) => {
    emit("update:modelValue", value);
    emit("search", value);
  },
});

const searchableKeys = computed(() => {
  if (props.searchableKeys?.length) return props.searchableKeys;
  return props.columns.map((col) => col.key).filter((key): key is string => Boolean(key));
});

const filteredItems = computed(() => {
  const termo = searchTerm.value.trim().toLowerCase();
  if (!termo) return props.items;

  return props.items.filter((item) => {
    return searchableKeys.value.some((key) => {
      const valor = key ? (item as Record<string, unknown>)[key] : undefined;
      if (valor === null || valor === undefined) return false;
      return String(valor).toLowerCase().includes(termo);
    });
  });
});

function handleRowDbClick(row: unknown) {
  emit("row-dblclick", row as Record<string, unknown>);
}
</script>

<template>
  <TorqToolbarCard
    v-model="searchTerm"
    :title="title"
    :search-placeholder="searchPlaceholder"
    :dense="dense"
  >
    <template
      v-if="$slots.actions"
      #actions="slotProps"
    >
      <slot
        name="actions"
        v-bind="slotProps"
      />
    </template>

    <TorqDataTable
      v-bind="attrs"
      :data="filteredItems"
      :columns="columns"
      :loading="loading"
      :item-key="itemKey"
      hide-toolbar
      hide-search
      class="border-border overflow-hidden rounded-b-xl border-x border-b"
      @row-dblclick="handleRowDbClick"
    >
      <template
        v-for="(_, name) in slots"
        #[name]="slotProps"
      >
        <slot
          :name="name"
          v-bind="slotProps"
        />
      </template>
    </TorqDataTable>

    <div
      v-if="!filteredItems.length && !loading"
      class="text-torq-neutral-500 py-10 text-center text-sm"
      data-testid="torq-table-empty"
    >
      <slot name="empty">Nenhum registro encontrado.</slot>
    </div>
  </TorqToolbarCard>
</template>
