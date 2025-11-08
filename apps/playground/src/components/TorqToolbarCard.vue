<script setup lang="ts">
import { computed, toRefs, useSlots } from "vue";
import { TorqCard, TorqIcon, TorqTextField, TorqToolbar } from "@torq/ds";

const props = withDefaults(
  defineProps<{
    title: string;
    subtitle?: string;
    icon?: string;
    modelValue?: string;
    searchPlaceholder?: string;
    dense?: boolean;
  }>(),
  {
    subtitle: undefined,
    icon: undefined,
    modelValue: "",
    searchPlaceholder: "Buscar...",
  }
);

const { title, subtitle, icon, dense, searchPlaceholder, modelValue } = toRefs(props);
const emit = defineEmits<{
  "update:modelValue": [value: string];
  search: [value: string];
}>();

const slots = useSlots();

const searchValue = computed({
  get: () => modelValue.value ?? "",
  set: (value: string) => {
    emit("update:modelValue", value);
    emit("search", value);
  },
});

const showSearch = computed(() => modelValue.value !== undefined && modelValue.value !== null);
</script>

<template>
  <TorqCard class="p-0 overflow-hidden">
    <TorqToolbar :title="title" :dense="dense" variant="elevated">
      <template #title>
        <div class="flex items-center gap-3">
          <div
            v-if="slots.icon || icon"
            class="flex items-center justify-center h-10 w-10 rounded-full bg-torq-primary-50 text-torq-primary-600"
          >
            <slot name="icon">
              <TorqIcon v-if="icon" :name="icon" size="lg" />
            </slot>
          </div>

          <div class="flex flex-col">
            <span class="text-lg font-semibold text-torq-neutral-900">{{ title }}</span>
            <span v-if="subtitle" class="text-sm text-torq-neutral-500">{{ subtitle }}</span>
          </div>
        </div>
      </template>

      <template v-if="showSearch" #search="{ dense: isDense }">
        <TorqTextField
          v-model="searchValue"
          :dense="isDense"
          :placeholder="searchPlaceholder"
          clearable
          data-testid="torq-toolbar-card-search"
        />
      </template>

      <template v-if="slots.actions" #actions="{ dense: isDense }">
        <div class="flex items-center" :class="isDense ? 'gap-2' : 'gap-3'">
          <slot name="actions" :dense="isDense" />
        </div>
      </template>
    </TorqToolbar>

    <div v-if="slots.default" class="bg-white px-6 py-5">
      <slot />
    </div>
  </TorqCard>
</template>
