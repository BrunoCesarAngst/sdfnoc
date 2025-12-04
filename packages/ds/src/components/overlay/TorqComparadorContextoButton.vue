<script setup lang="ts">
import { computed, ref } from "vue";
import { useI18n } from "@/i18n";
import { useTorqNotifications } from "@/composables/feedback/useTorqNotifications";
import TorqToolbarButton from "@/components/overlay/TorqToolbarButton.vue";
import TorqTextField from "@/components/form/TorqTextField.vue";
import TorqIcon from "@/components/base/TorqIcon.vue";
import TorqDialog from "@/components/feedback/TorqDialog.vue";
import TorqBtn from "@/components/base/TorqBtn.vue";
import { comparadorContextoButtonRecipe } from "@/recipes/overlay/comparador-contexto-button";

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

// Classes CSS geradas pelo recipe (ponto único de verdade)
const recipe = computed(() => comparadorContextoButtonRecipe());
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
      <div :class="recipe.filterContainer">
        <div class="relative">
          <TorqIcon
            icon="mdi:magnify"
            size="20"
            :class="recipe.filterIcon"
          />
          <TorqTextField
            v-model="filtroContexto"
            label="Filtro"
            placeholder="Buscar..."
            clearable
            :class="recipe.filterInput"
          />
        </div>
      </div>

      <!-- Comparador de contexto (slot para componente customizado) -->
      <div :class="recipe.contentContainer">
        <slot
          name="comparador"
          :contexto="comparadorContexto"
          :filtro="filtroContexto"
        >
          <!-- Componente padrão se não fornecido -->
          <div
            v-if="comparadorContexto"
            :class="recipe.jsonContainer"
          >
            <pre :class="recipe.jsonPre">{{ JSON.stringify(comparadorContexto, null, 2) }}</pre>
          </div>
          <div
            v-else
            :class="recipe.emptyState"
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
