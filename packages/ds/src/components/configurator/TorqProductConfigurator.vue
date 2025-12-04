<script setup lang="ts">
import { computed, ref, watch } from "vue";
import type { ConfiguratorStep } from "@/types/product-configurator";
import type { ProductConfig } from "@/types/product-config";
import { useTorqProductConfigurator } from "@/composables/configurator/useTorqProductConfigurator";
import type { StepperStep } from "@/composables/navigation/useTorqStepper";
import TorqStepper from "@/components/navigation/TorqStepper.vue";
import TorqConfiguratorStep from "@/components/configurator/TorqConfiguratorStep.vue";
import TorqCard from "@/components/layout/TorqCard.vue";
import TorqBtn from "@/components/base/TorqBtn.vue";
import TorqIcon from "@/components/base/TorqIcon.vue";
import TorqAlert from "@/components/feedback/TorqAlert.vue";
import { useI18n } from "@/i18n";
import { productConfiguratorRecipe } from "@/recipes/configurator/product-configurator";

defineOptions({
  name: "TorqProductConfigurator",
});

export interface TorqProductConfiguratorProps {
  /** Configuração de etapas */
  steps: ConfiguratorStep[];
  /** Dados do produto (v-model) */
  modelValue: ProductConfig;
  /** Modo: 'create' | 'edit' | 'view' */
  mode?: "create" | "edit" | "view";
  /** Se permite navegação livre entre etapas */
  allowFreeNavigation?: boolean;
  /** Validação automática ao avançar */
  validateOnNext?: boolean;
  /** Título do configurador */
  title?: string;
}

const props = withDefaults(defineProps<TorqProductConfiguratorProps>(), {
  mode: "create",
  allowFreeNavigation: false,
  validateOnNext: true,
  title: "Configurador de Produto",
});

const emit = defineEmits<{
  (e: "update:modelValue", value: ProductConfig): void;
  (e: "save", config: ProductConfig): void;
  (e: "cancel"): void;
  (e: "step-change", stepIndex: number, step: ConfiguratorStep): void;
}>();

const { t } = useI18n();

// ===== estados controlados (stateless pattern) =====
const currentStep = ref(0);
const productData = ref<ProductConfig>({ ...props.modelValue });
const validationErrors = ref<Record<string, string[]>>({});
const validationWarnings = ref<Record<string, string[]>>({});

// Composable do configurador
const configurator = useTorqProductConfigurator({
  steps: props.steps,
  initialData: props.modelValue,
  allowFreeNavigation: props.allowFreeNavigation,
  validateOnNext: props.validateOnNext,
  currentStep: currentStep.value,
  productData: productData.value,
  validationErrors: validationErrors.value,
  validationWarnings: validationWarnings.value,
  onUpdateCurrentStep: (value) => {
    currentStep.value = value;
  },
  onUpdateProductData: (value) => {
    productData.value = value;
    emit("update:modelValue", value);
  },
  onUpdateValidationErrors: (value) => {
    validationErrors.value = value;
  },
  onUpdateValidationWarnings: (value) => {
    validationWarnings.value = value;
  },
  onSave: async (config) => {
    emit("save", config);
  },
  onCancel: () => {
    emit("cancel");
  },
  onStepChange: (stepIndex, step) => {
    emit("step-change", stepIndex, step);
  },
});

// Sincronizar modelValue com productData
watch(
  () => props.modelValue,
  (newValue) => {
    if (JSON.stringify(newValue) !== JSON.stringify(productData.value)) {
      productData.value = { ...newValue };
    }
  },
  { deep: true },
);

// Converter steps para formato do stepper
const stepperSteps = computed<StepperStep[]>(() => {
  return props.steps.map((step) => ({
    id: step.id,
    nome: step.nome,
    icon: step.icon,
    disabled: step.disabled,
  }));
});

// Etapa atual
const currentStepConfig = computed(() => {
  return props.steps[configurator.currentStep.value];
});

// Erros da etapa atual
const currentStepErrors = computed(() => {
  if (!currentStepConfig.value) return [];
  return configurator.validationErrors.value[currentStepConfig.value.id] || [];
});

// Avisos da etapa atual
const currentStepWarnings = computed(() => {
  if (!currentStepConfig.value) return [];
  return configurator.validationWarnings.value[currentStepConfig.value.id] || [];
});

// Erros por campo (para passar para os componentes)
const fieldErrors = computed(() => {
  const errors: Record<string, string[]> = {};
  // Implementar mapeamento de erros por campo se necessário
  return errors;
});

// Avisos por campo
const fieldWarnings = computed(() => {
  const warnings: Record<string, string[]> = {};
  // Implementar mapeamento de avisos por campo se necessário
  return warnings;
});

// Classes CSS geradas pelo recipe (ponto único de verdade)
const recipe = computed(() => productConfiguratorRecipe());
</script>

<template>
  <div class="torq-product-configurator space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 :class="recipe.title">{{ title }}</h1>
        <p
          v-if="currentStepConfig"
          :class="recipe.subtitle"
        >
          {{ currentStepConfig.description }}
        </p>
      </div>
      <div
        v-if="mode === 'view'"
        :class="recipe.viewModeContainer"
      >
        <TorqIcon
          icon="mdi:eye"
          size="20"
          :class="recipe.viewModeIcon"
        />
        <span :class="recipe.viewModeText">Modo visualização</span>
      </div>
    </div>

    <!-- Stepper -->
    <TorqStepper
      :model-value="configurator.currentStep.value + 1"
      :passos="stepperSteps"
      :passo-total="configurator.currentStep.value + 1"
      :habilitado="mode !== 'view'"
      :passo-habilitado="true"
      @update:model-value="configurator.goToStep($event - 1)"
      @proximo-passo="configurator.nextStep"
    />

    <!-- Alertas de validação da etapa atual -->
    <div
      v-if="currentStepErrors.length > 0 || currentStepWarnings.length > 0"
      class="space-y-2"
    >
      <TorqAlert
        v-for="(error, index) in currentStepErrors"
        :key="`error-${index}`"
        variant="error"
      >
        {{ error }}
      </TorqAlert>
      <TorqAlert
        v-for="(warning, index) in currentStepWarnings"
        :key="`warning-${index}`"
        variant="warning"
      >
        {{ warning }}
      </TorqAlert>
    </div>

    <!-- Conteúdo da etapa atual -->
    <TorqCard padding="lg">
      <TorqConfiguratorStep
        v-if="currentStepConfig"
        :step="currentStepConfig"
        :model-value="productData"
        :field-errors="fieldErrors"
        :field-warnings="fieldWarnings"
        @update:model-value="
          (v) => {
            productData = v;
          }
        "
      />
    </TorqCard>

    <!-- Footer com botões de navegação -->
    <div :class="recipe.footer">
      <div :class="recipe.footerLeft">
        <TorqBtn
          variant="ghost"
          size="lg"
          :disabled="!configurator.canGoBack || mode === 'view'"
          @click="configurator.previousStep"
        >
          <TorqIcon
            icon="mdi:chevron-left"
            size="20"
            class="mr-2"
          />
          {{ t("common.previous" as any) || "Anterior" }}
        </TorqBtn>
        <TorqBtn
          v-if="mode !== 'view'"
          variant="ghost"
          size="lg"
          @click="configurator.cancel"
        >
          {{ t("common.cancel") }}
        </TorqBtn>
      </div>

      <div :class="recipe.footerRight">
        <!-- Informações de validação -->
        <div
          v-if="!configurator.isValid"
          class="text-warning-600 flex items-center gap-2 text-sm"
        >
          <TorqIcon
            icon="mdi:alert"
            size="16"
          />
          <span>Existem erros de validação</span>
        </div>

        <!-- Botão próximo -->
        <TorqBtn
          v-if="configurator.currentStep.value < steps.length - 1"
          variant="primary"
          size="lg"
          :disabled="!configurator.canProceed || mode === 'view'"
          @click="configurator.nextStep"
        >
          {{ t("common.next") }}
          <TorqIcon
            icon="mdi:chevron-right"
            size="20"
            class="ml-2"
          />
        </TorqBtn>

        <!-- Botão salvar -->
        <TorqBtn
          v-else
          variant="primary"
          size="lg"
          :disabled="!configurator.isValid || mode === 'view'"
          @click="configurator.save"
        >
          <TorqIcon
            icon="mdi:content-save"
            size="20"
            class="mr-2"
          />
          {{ t("common.save") }}
        </TorqBtn>
      </div>
    </div>
  </div>
</template>

<style scoped>
.torq-product-configurator {
  @apply w-full;
}
</style>
