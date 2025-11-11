<script setup lang="ts">
import { computed } from "vue";
import { useI18n } from "../i18n";
import TorqDialog from "./TorqDialog.vue";
import type { DialogType } from "../composables/useTorqConfirmDialog";

defineOptions({
  name: "TorqConfirmDialog",
});

export interface TorqConfirmDialogProps {
  /** Se o diálogo está aberto */
  modelValue: boolean;
  /** Mensagem do diálogo */
  mensagem: string;
  /** Título do diálogo */
  titulo?: string;
  /** Tipo do diálogo */
  tipo: DialogType;
  /** Largura do diálogo */
  width?: string;
}

const props = withDefaults(defineProps<TorqConfirmDialogProps>(), {
  titulo: "",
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

const computedTitulo = computed(() => {
  return props.titulo || t("dialog.confirm");
});

// Configuração do diálogo baseado no tipo
const dialogConfig = computed(() => {
  switch (props.tipo) {
    case "simNao":
      return {
        simNao: true,
        somenteOk: false,
        somenteCancelar: false,
      };
    case "okCancelar":
      return {
        simNao: false,
        somenteOk: false,
        somenteCancelar: false,
      };
    case "somenteOk":
      return {
        simNao: false,
        somenteOk: true,
        somenteCancelar: false,
      };
    default:
      return {
        simNao: false,
        somenteOk: false,
        somenteCancelar: false,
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
    :titulo="computedTitulo"
    :html="mensagem"
    :width="width"
    :sim-nao="dialogConfig.simNao"
    :somente-ok="dialogConfig.somenteOk"
    :somente-cancelar="dialogConfig.somenteCancelar"
    @click:sim="handleSim"
    @click:nao="handleNao"
    @click:ok="handleOk"
    @click:cancelar="handleCancelar"
  />
</template>
