import { computed, type ComputedRef } from "vue";

export interface StepperStep {
  /** ID único do passo */
  id: string | number;
  /** Nome do passo */
  nome: string;
  /** Ícone do passo (MDI) */
  icon?: string;
  /** Se o passo está desabilitado */
  disabled?: boolean;
  /** Dados customizados */
  [key: string]: unknown;
}

export interface UseTorqStepperProps {
  /** Passo atual (v-model) */
  modelValue: number;
  /** Se o stepper está habilitado */
  habilitado?: boolean;
  /** Se o passo atual está habilitado */
  passoHabilitado?: boolean;
  /** Total de passos completados */
  passoTotal?: number;
  /** Lista de passos */
  passos: StepperStep[];
  /** Se deve esconder o nome dos passos */
  escondeNome?: boolean;
}

export interface UseTorqStepperEmits {
  (e: "update:modelValue", value: number): void;
  (e: "proximoPasso", event: MouseEvent): void;
  (e: "step-click", step: StepperStep, index: number): void;
}

export interface UseTorqStepperReturn {
  /** Passo atual (controlado) */
  currentStep: ComputedRef<number>;
  /** Passo habilitado local (controlado) */
  passoHabilitadoLocal: ComputedRef<boolean>;
  /** Se pode avançar para o próximo passo */
  canProceed: ComputedRef<boolean>;
  /** Se deve mostrar o botão próximo */
  showNextButton: ComputedRef<boolean>;
  /** Verificar se passo está completo */
  isStepComplete: (index: number) => boolean;
  /** Verificar se passo está editável */
  isStepEditable: (index: number) => boolean;
  /** Verificar se passo está ativo */
  isStepActive: (index: number) => boolean;
  /** Avançar para próximo passo */
  proximoPasso: (event: MouseEvent) => void;
  /** Ir para passo específico */
  goToStep: (index: number) => void;
}

export function useTorqStepper(
  props: UseTorqStepperProps,
  emit: (event: string, ...args: unknown[]) => void,
): UseTorqStepperReturn {
  // ===== estado controlado (stateless pattern) =====
  const passoHabilitadoLocal = computed(() => props.passoHabilitado ?? true);
  const currentStep = computed(() => props.modelValue);

  // ===== computed =====
  const canProceed = computed(() => {
    return (
      props.habilitado !== false &&
      passoHabilitadoLocal.value &&
      currentStep.value === props.passoTotal &&
      props.passoTotal !== undefined &&
      props.passoTotal < props.passos.length
    );
  });

  const showNextButton = computed(() => {
    if (props.passoTotal === undefined) return false;
    return (
      (currentStep.value < props.passoTotal && props.passoTotal < props.passos.length) ||
      props.passoTotal < props.passos.length
    );
  });

  // ===== métodos =====
  const isStepComplete = (index: number): boolean => {
    if (props.passoTotal === undefined) return false;
    return props.passoTotal >= index + 1 && passoHabilitadoLocal.value;
  };

  const isStepEditable = (index: number): boolean => {
    if (props.passoTotal === undefined) return false;
    return (
      props.passoTotal >= index + 1 && currentStep.value !== index + 1 && passoHabilitadoLocal.value
    );
  };

  const isStepActive = (index: number): boolean => {
    return currentStep.value === index + 1;
  };

  const proximoPasso = (event: MouseEvent): void => {
    if (!canProceed.value) return;
    emit("proximoPasso", event);
  };

  const goToStep = (index: number): void => {
    if (!isStepEditable(index) && !isStepActive(index)) return;
    emit("update:modelValue", index + 1);
  };

  return {
    currentStep,
    passoHabilitadoLocal,
    canProceed,
    showNextButton,
    isStepComplete,
    isStepEditable,
    isStepActive,
    proximoPasso,
    goToStep,
  };
}
