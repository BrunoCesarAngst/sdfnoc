<script setup lang="ts">
import { computed } from "vue";
import { useI18n } from "@/i18n";
import TorqDialog from "@/components/feedback/TorqDialog.vue";
import type { DialogType } from "@/composables/feedback/useTorqConfirmDialog";

defineOptions({
  name: "TorqConfirmDialog",
});

export interface TorqConfirmDialogProps {
  /** Se o diálogo está aberto */
  modelValue: boolean;
  /** Mensagem do diálogo */
  message: string;
  /** Título do diálogo */
  title?: string;
  /** Tipo do diálogo */
  type: DialogType;
  /** Largura do diálogo */
  width?: string;
}

const props = withDefaults(defineProps<TorqConfirmDialogProps>(), {
  title: "",
  width: "500px",
});

const emit = defineEmits<{
  (e: "update:modelValue", value: boolean): void;
  (e: "sim"): void;
  (e: "nao"): void;
  (e: "ok"): void;
  (e: "cancelar"): void;
}>();

const { t } = useI18n();

const dialogOpen = computed({
  get: () => props.modelValue,
  set: (value: boolean) => emit("update:modelValue", value),
});

const computedTitle = computed(() => {
  return props.title || t("dialog.confirm");
});

// Configuração do diálogo baseado no tipo
const dialogConfig = computed(() => {
  switch (props.type) {
    case "simNao":
      return {
        yesNo: true,
        onlyOk: false,
        onlyCancel: false,
      };
    case "okCancelar":
      return {
        yesNo: false,
        onlyOk: false,
        onlyCancel: false,
      };
    case "somenteOk":
      return {
        yesNo: false,
        onlyOk: true,
        onlyCancel: false,
      };
    default:
      return {
        yesNo: false,
        onlyOk: false,
        onlyCancel: false,
      };
  }
});

function handleSim(): void {
  emit("sim");
  dialogOpen.value = false;
}

function handleNao(): void {
  emit("nao");
  dialogOpen.value = false;
}

function handleOk(): void {
  emit("ok");
  dialogOpen.value = false;
}

function handleCancelar(): void {
  emit("cancelar");
  dialogOpen.value = false;
}
</script>

<template>
  <TorqDialog
    v-model="dialogOpen"
    :title="computedTitle"
    :html="message"
    :width="width"
    :yes-no="dialogConfig.yesNo"
    :only-ok="dialogConfig.onlyOk"
    :only-cancel="dialogConfig.onlyCancel"
    @click:sim="handleSim"
    @click:nao="handleNao"
    @click:ok="handleOk"
    @click:cancelar="handleCancelar"
  />
</template>
