<script setup lang="ts">
import { computed } from "vue";
import { useTorqEnvironment } from "@/composables/configurator/useTorqEnvironment";
import { useI18n } from "@/i18n";
import { logger } from "@/utils/error/logger";
import TorqToolbarButton from "@/components/overlay/TorqToolbarButton.vue";

defineOptions({
  name: "TorqContextButton",
});

export interface TorqContextButtonProps {
  /** ID do contexto */
  value?: string | number;
  /** Se o botão deve ser mostrado (controla permissões externamente) */
  mostrar?: boolean;
  /** URL base para ambiente QA */
  qaUrl?: string;
  /** URL base para ambiente de produção */
  productionUrl?: string;
  /** Caminho do contexto (padrão: '/#/contexto/') */
  contextPath?: string;
}

const props = withDefaults(defineProps<TorqContextButtonProps>(), {
  value: undefined,
  mostrar: true,
  qaUrl: "https://rules-editor-qa.br.tkelevator.com",
  productionUrl: "https://rules-editor.br.tkelevator.com",
  contextPath: "/#/contexto/",
});

const emit = defineEmits<{
  (e: "click", event: MouseEvent): void;
}>();

const { t } = useI18n();
const { buildUrl } = useTorqEnvironment({
  qaUrl: props.qaUrl,
  productionUrl: props.productionUrl,
});

// Cor do botão baseado se tem contexto ou não
const buttonColor = computed(() => {
  return props.value ? "grey" : "danger";
});

// Abrir contexto no Rules Editor
const abrirContexto = (event: MouseEvent): void => {
  if (!props.value) {
    logger.warn("TorqContextButton: value não fornecido");
    return;
  }

  const url = buildUrl(`${props.contextPath}${props.value}`);
  window.open(url, "_blank", "noopener,noreferrer");

  emit("click", event);
};

// Texto do tooltip (traduzido)
const tooltipText = computed(() => {
  return t("common.context" as any);
});
</script>

<template>
  <TorqToolbarButton
    v-if="mostrar"
    :icon="'mdi:code-tags'"
    :color="buttonColor"
    :text="tooltipText"
    @click="abrirContexto"
  />
</template>
