<script setup lang="ts">
// computed não usado neste componente
import {
  useTorqStepper,
  type StepperStep,
  type UseTorqStepperProps,
} from "@/composables/navigation/useTorqStepper";
import { useI18n } from "@/i18n";
import TorqBtn from "@/components/base/TorqBtn.vue";
import TorqIcon from "@/components/base/TorqIcon.vue";
import TorqDivider from "@/components/layout/TorqDivider.vue";
import TorqCard from "@/components/layout/TorqCard.vue";
import { createEventMapper, type EmitFn } from "@/utils/event-mapper";
import { stepperStepRecipe } from "@/recipes/navigation/stepper";

defineOptions({
  name: "TorqStepper",
});

interface Props extends UseTorqStepperProps {}

const props = withDefaults(defineProps<Props>(), {
  modelValue: 0,
  habilitado: true,
  passoHabilitado: true,
  passoTotal: 0,
  passos: () => [],
  escondeNome: false,
});

const emit = defineEmits<{
  (e: "update:modelValue", value: number): void;
  (e: "proximoPasso", event: MouseEvent): void;
  (e: "step-click", step: StepperStep, index: number): void;
}>();

const { t } = useI18n();

// Lógica do stepper
const state = useTorqStepper(props, createEventMapper(emit as EmitFn));

// Classes para o passo - usa recipe (ponto único de verdade)
const getStepClasses = (index: number) => {
  const isActive = state.isStepActive(index);
  const isComplete = state.isStepComplete(index);
  const isEditable = state.isStepEditable(index);
  const isDisabled = props.habilitado === false;

  const recipe = stepperStepRecipe(isActive, isComplete, isDisabled);

  return {
    [recipe.step[0]]: true,
    [recipe.step[1] || ""]: recipe.step[1] ? true : false,
    [recipe.step[2] || ""]: recipe.step[2] ? true : false,
    "torq-stepper-step--editable": isEditable,
  };
};

// Cor do passo - usa recipe
const getStepColor = (index: number): string => {
  const isActive = state.isStepActive(index);
  const isComplete = state.isStepComplete(index);
  const recipe = stepperStepRecipe(isActive, isComplete, false);
  return recipe.stepColor.join(" ");
};

// Ícone do passo
const getStepIcon = (step: StepperStep, index: number): string | undefined => {
  if (step.icon) return step.icon;
  if (state.isStepComplete(index)) return "mdi:check-circle";
  return "mdi:circle";
};

// Handler de clique no passo
const handleStepClick = (step: StepperStep, index: number): void => {
  if (state.isStepEditable(index) || state.isStepActive(index)) {
    state.goToStep(index);
    emit("step-click", step, index);
  }
};
</script>

<template>
  <TorqCard
    class="torq-stepper overflow-hidden"
    variant="outlined"
    padding="none"
  >
    <div class="torq-stepper-header flex h-12 items-center gap-2 overflow-x-auto px-4">
      <template
        v-for="(passo, index) in passos"
        :key="passo.id"
      >
        <!-- Passo -->
        <button
          :class="getStepClasses(index)"
          :disabled="!state.isStepEditable(index) && !state.isStepActive(index)"
          :aria-label="`Passo ${index + 1}: ${passo.nome}`"
          :aria-current="state.isStepActive(index) ? 'step' : undefined"
          data-testid="torq-stepper-step"
          @click="handleStepClick(passo, index)"
        >
          <!-- Ícone do passo -->
          <div
            class="torq-stepper-step-icon flex h-8 w-8 items-center justify-center rounded-full transition-all"
            :class="[
              state.isStepActive(index)
                ? 'bg-secondary-100 dark:bg-secondary-900'
                : state.isStepComplete(index)
                  ? 'bg-primary-100 dark:bg-primary-900'
                  : 'bg-gray-100 dark:bg-gray-800',
              getStepColor(index),
            ]"
          >
            <TorqIcon
              :icon="getStepIcon(passo, index)"
              :size="20"
              :class="getStepColor(index)"
            />
          </div>

          <!-- Nome do passo -->
          <span
            v-if="!escondeNome"
            class="torq-stepper-step-label text-sm font-medium whitespace-nowrap"
            :class="getStepColor(index)"
          >
            {{ passo.nome }}
          </span>
        </button>

        <!-- Divisor entre passos -->
        <TorqDivider
          v-if="index < passos.length - 1"
          :key="`divider-${index}`"
          class="mx-2 min-w-[40px] flex-1"
        />
      </template>

      <!-- Botão Próximo -->
      <div
        v-if="state.showNextButton"
        class="torq-stepper-actions ml-auto flex items-center"
      >
        <TorqBtn
          variant="secondary"
          size="sm"
          :disabled="!state.canProceed"
          data-testid="torq-stepper-next"
          @click="state.proximoPasso"
        >
          <TorqIcon
            icon="mdi:chevron-right"
            size="16"
            class="sm:hidden"
          />
          <span class="hidden sm:inline">{{ t("common.next") }}</span>
        </TorqBtn>
      </div>
    </div>
  </TorqCard>
</template>

<style scoped>
.torq-stepper-header {
  min-height: 48px;
}

.torq-stepper-step {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.25rem 0.5rem;
  border-radius: 0.5rem;
  transition: all 0.2s;
  cursor: pointer;
}

.torq-stepper-step:hover {
  background-color: rgb(249 250 251);
}

.dark .torq-stepper-step:hover {
  background-color: rgb(31 41 55);
}

.torq-stepper-step:focus {
  outline: 2px solid transparent;
  outline-offset: 2px;
  box-shadow: 0 0 0 2px rgb(var(--color-primary-500));
}

.torq-stepper-step--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.torq-stepper-step--editable {
  cursor: pointer;
}

.torq-stepper-step--active {
  background-color: rgb(var(--color-secondary-50));
}

.dark .torq-stepper-step--active {
  background-color: rgba(var(--color-secondary-900), 0.2);
}

.torq-stepper-step-icon {
  flex-shrink: 0;
}

.torq-stepper-step-label {
  flex-shrink: 0;
}

.torq-stepper-actions {
  flex-shrink: 0;
  margin-left: auto;
}

/* Scrollbar personalizado para stepper horizontal */
.torq-stepper-header::-webkit-scrollbar {
  height: 4px;
}

.torq-stepper-header::-webkit-scrollbar-track {
  background: transparent;
}

.torq-stepper-header::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.2);
  border-radius: 2px;
}

.torq-stepper-header::-webkit-scrollbar-thumb:hover {
  background: rgba(0, 0, 0, 0.3);
}
</style>
