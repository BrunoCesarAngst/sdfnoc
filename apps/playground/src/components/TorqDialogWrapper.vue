<script setup lang="ts">
import { computed } from "vue";
import { TorqBtn, TorqDialog } from "@torq/ds";

const props = withDefaults(
  defineProps<{
    modelValue: boolean;
    title: string;
    description?: string;
    confirmLabel?: string;
    cancelLabel?: string;
    loading?: boolean;
    width?: string;
    persistent?: boolean;
    showCancel?: boolean;
    confirmVariant?: "primary" | "secondary" | "ghost" | "danger" | "success" | "warning" | "info";
    cancelVariant?: "primary" | "secondary" | "ghost" | "danger" | "success" | "warning" | "info";
  }>(),
  {
    description: undefined,
    confirmLabel: "Confirmar",
    cancelLabel: "Cancelar",
    loading: false,
    width: "540px",
    persistent: false,
    showCancel: true,
    confirmVariant: "primary",
    cancelVariant: "ghost",
  },
);

const emit = defineEmits<{
  "update:modelValue": [value: boolean];
  confirm: [];
  cancel: [];
}>();

const aberto = computed({
  get: () => props.modelValue,
  set: (valor: boolean) => emit("update:modelValue", valor),
});

function handleConfirm() {
  emit("confirm");
  if (!props.loading) {
    emit("update:modelValue", false);
  }
}

function handleCancel() {
  emit("cancel");
  emit("update:modelValue", false);
}
</script>

<template>
  <TorqDialog
    v-model="aberto"
    :title="title"
    :html="description"
    :show-actions="false"
    :width="width"
    :persistent="persistent"
  >
    <slot />

    <template #footer>
      <div class="flex flex-col-reverse items-center justify-end gap-3 sm:flex-row">
        <TorqBtn
          v-if="showCancel"
          :variant="cancelVariant"
          size="lg"
          class="min-w-[120px]"
          :disabled="loading"
          @click="handleCancel"
        >
          {{ cancelLabel }}
        </TorqBtn>

        <TorqBtn
          :variant="confirmVariant"
          size="lg"
          class="min-w-[140px]"
          :loading="loading"
          @click="handleConfirm"
        >
          {{ confirmLabel }}
        </TorqBtn>
      </div>
    </template>
  </TorqDialog>
</template>
