<script setup lang="ts">
import { ref, computed } from "vue";
import { useI18n } from "../i18n";
import { useTorqNotifications } from "../composables/useTorqNotifications";
import TorqToolbarButton from "./TorqToolbarButton.vue";
import TorqTextField from "./TorqTextField.vue";
import TorqIcon from "./TorqIcon.vue";
import TorqDialog from "./TorqDialog.vue";
import TorqBtn from "./TorqBtn.vue";

defineOptions({
  name: "TorqComparadorContextoButton",
});

export interface TorqComparadorContextoButtonProps {
  /** ID do contexto */
  value?: string | number;
  /** Se o botão deve ser mostrado (controla permissões externamente) */
  mostrar?: boolean;
  /** URL da API para buscar contexto (padrão: '/api/contexto/') */
  apiUrl?: string;
  /** Função customizada para buscar contexto */
  fetchContexto?: (id: string | number) => Promise<unknown>;
  /** Largura do diálogo (padrão: '1800px') */
  dialogWidth?: string;
}

const props = withDefaults(defineProps<TorqComparadorContextoButtonProps>(), {
  value: undefined,
  mostrar: true,
  apiUrl: "/api/contexto",
  dialogWidth: "1800px",
});

const emit = defineEmits<{
  (e: "update:modelValue", value: unknown): void;
  (e: "contexto-loaded", contexto: unknown): void;
  (e: "error", error: Error): void;
}>();

const { t } = useI18n();
const notifications = useTorqNotifications();

const comparadorContexto = ref<unknown>(null);
const filtroContexto = ref("");
const ativar = ref(false);
const loading = ref(false);

// Texto do botão (traduzido)
const buttonText = computed(() => {
  return t("common.technicalChanges" as any);
});

// Buscar contexto do backend
const buscaContexto = async (): Promise<void> => {
  if (!props.value) {
    notifications.warning("ID do contexto não fornecido", "Aviso");
    return;
  }

  loading.value = true;
  notifications.info("Buscando contexto...", "Processando");

  try {
    let contexto: unknown;

    if (props.fetchContexto) {
      // Usar função customizada
      contexto = await props.fetchContexto(props.value);
    } else {
      // Usar fetch padrão
      const response = await globalThis.fetch(`${props.apiUrl}/${props.value}/comparaContextos`);
      if (!response.ok) {
        throw new Error(`Erro ao buscar contexto: ${response.statusText}`);
      }
      contexto = await response.json();
    }

    comparadorContexto.value = contexto;
    ativar.value = true;
    emit("contexto-loaded", contexto);
    emit("update:modelValue", contexto);
  } catch (error) {
    const err = error instanceof Error ? error : new Error(String(error));
    notifications.error(err.message || "Erro ao buscar alterações técnicas", "Erro");
    emit("error", err);
  } finally {
    loading.value = false;
  }
};

// Fechar diálogo
const fecharDialogo = (): void => {
  ativar.value = false;
  filtroContexto.value = "";
};
</script>

<template>
  <div class="flex justify-center">
    <TorqToolbarButton
      v-if="mostrar"
      icon="mdi:code-tags-check"
      color="teal"
      :text="buttonText"
      :disabled="loading"
      @click="buscaContexto"
    />

    <TorqDialog
      v-model="ativar"
      :title="buttonText"
      :width="dialogWidth"
      :persistent="true"
      :show-actions="false"
    >
      <!-- Campo de filtro -->
      <div class="mb-4 px-6">
        <div class="relative">
          <TorqIcon
            icon="mdi:magnify"
            size="20"
            class="pointer-events-none absolute top-1/2 left-3 z-10 -translate-y-1/2 text-gray-400"
          />
          <TorqTextField
            v-model="filtroContexto"
            label="Filtro"
            placeholder="Buscar..."
            clearable
            class="bg-gray-50 pl-10"
          />
        </div>
      </div>

      <!-- Comparador de contexto (slot para componente customizado) -->
      <div class="px-6 pb-6">
        <slot
          name="comparador"
          :contexto="comparadorContexto"
          :filtro="filtroContexto"
        >
          <!-- Componente padrão se não fornecido -->
          <div
            v-if="comparadorContexto"
            class="rounded-lg border p-4"
          >
            <pre class="max-h-[600px] overflow-auto text-sm">{{
              JSON.stringify(comparadorContexto, null, 2)
            }}</pre>
          </div>
          <div
            v-else
            class="py-8 text-center text-gray-500"
          >
            Nenhum contexto carregado
          </div>
        </slot>
      </div>

      <template #footer>
        <TorqBtn
          variant="ghost"
          size="lg"
          @click="fecharDialogo"
        >
          {{ t("common.close") }}
        </TorqBtn>
      </template>
    </TorqDialog>
  </div>
</template>
