import { ref, computed, watch, type Ref, type ComputedRef } from "vue";
import type { ProductConfig } from "../types/product-config";
import type { ConfiguratorStep, ValidationResult } from "../types/product-configurator";
import { useTorqNotifications } from "./useTorqNotifications";

export interface UseTorqProductConfiguratorOptions {
  /** Etapas do configurador */
  steps: ConfiguratorStep[];
  /** Dados iniciais do produto */
  initialData?: Partial<ProductConfig>;
  /** Se permite navegação livre entre etapas */
  allowFreeNavigation?: boolean;
  /** Validação automática ao avançar */
  validateOnNext?: boolean;
  /** Callback ao salvar */
  onSave?: (config: ProductConfig) => Promise<void>;
  /** Callback ao cancelar */
  onCancel?: () => void;
  /** Callback ao mudar de etapa */
  onStepChange?: (stepIndex: number, step: ConfiguratorStep) => void;
}

export interface UseTorqProductConfiguratorReturn {
  /** Etapa atual */
  currentStep: Ref<number>;
  /** Dados do produto */
  productData: Ref<ProductConfig>;
  /** Se configuração é válida */
  isValid: ComputedRef<boolean>;
  /** Se pode avançar */
  canProceed: ComputedRef<boolean>;
  /** Se pode voltar */
  canGoBack: ComputedRef<boolean>;
  /** Erros de validação */
  validationErrors: Ref<Record<string, string[]>>;
  /** Avisos de validação */
  validationWarnings: Ref<Record<string, string[]>>;
  /** Avançar para próxima etapa */
  nextStep: () => Promise<void>;
  /** Voltar para etapa anterior */
  previousStep: () => void;
  /** Ir para etapa específica */
  goToStep: (index: number) => void;
  /** Validar etapa */
  validateStep: (index: number) => ValidationResult;
  /** Validar configuração completa */
  validateAll: () => ValidationResult;
  /** Salvar configuração */
  save: () => Promise<void>;
  /** Cancelar configuração */
  cancel: () => void;
  /** Resetar configuração */
  reset: () => void;
  /** Calcular totais */
  calculateTotals: () => void;
  /** Calcular preço */
  calculatePrice: () => number;
  /** Calcular peso */
  calculateWeight: () => number;
  /** Calcular prazo de entrega */
  calculateDeliveryTime: () => number;
}

/**
 * Composable para gerenciar configurador de produto
 */
export function useTorqProductConfigurator(
  options: UseTorqProductConfiguratorOptions,
): UseTorqProductConfiguratorReturn {
  const {
    steps,
    initialData,
    allowFreeNavigation = false,
    validateOnNext = true,
    onSave,
    onCancel,
    onStepChange,
  } = options;

  const notifications = useTorqNotifications();

  const currentStep = ref(0);
  const productData = ref<ProductConfig>({
    id: "",
    nome: "",
    sku: "",
    descricao: "",
    dataCriacao: new Date().toISOString(),
    dataAtualizacao: new Date().toISOString(),
    versao: "1.0.0",
    status: "rascunho",
    modulos: {
      mecanicos: [],
      eletricos: [],
      hidraulicos: [],
    },
    bom: [],
    custoTotalBRL: 0,
    pesoTotalKg: 0,
    prazoEntregaDias: 0,
    responsavel: {
      nome: "",
      email: "",
      departamento: "",
    },
    ...initialData,
  } as ProductConfig);

  const validationErrors = ref<Record<string, string[]>>({});
  const validationWarnings = ref<Record<string, string[]>>({});

  // Computed
  const canGoBack = computed(() => currentStep.value > 0);
  const canProceed = computed(() => {
    if (currentStep.value >= steps.length - 1) return false;
    const step = steps[currentStep.value];
    if (!step) return false;
    const validation = validateStep(currentStep.value);
    return validation.valid || !validateOnNext;
  });

  const isValid = computed(() => {
    const validation = validateAll();
    return validation.valid;
  });

  // Validar etapa específica
  const validateStep = (index: number): ValidationResult => {
    const step = steps[index];
    if (!step) {
      return { valid: true, errors: [], warnings: [] };
    }

    const errors: string[] = [];
    const warnings: string[] = [];

    // Validação customizada da etapa
    if (step.validation?.validate) {
      const result = step.validation.validate(productData.value);
      errors.push(...result.errors);
      warnings.push(...result.warnings);
    }

    // Validar campos obrigatórios
    if (step.validation?.requiredFields) {
      for (const fieldPath of step.validation.requiredFields) {
        const value = getNestedValue(productData.value, fieldPath);
        if (value === undefined || value === null || value === "") {
          errors.push(`Campo obrigatório não preenchido: ${fieldPath}`);
        }
      }
    }

    // Validar campos das seções
    const allSections = step.sections || [];
    for (const section of allSections) {
      for (const field of section.fields) {
        if (field.required) {
          const value = getNestedValue(productData.value, field.path);
          if (value === undefined || value === null || value === "") {
            errors.push(`Campo obrigatório: ${field.label}`);
          }
        }

        // Validar regras do campo
        if (field.rules?.validators) {
          const value = getNestedValue(productData.value, field.path);
          for (const validator of field.rules.validators) {
            const result = validator(value, productData.value);
            if (result !== true) {
              const message = typeof result === "string" ? result : `Campo ${field.label} inválido`;
              errors.push(message);
            }
          }
        }
      }
    }

    validationErrors.value[step.id] = errors;
    validationWarnings.value[step.id] = warnings;

    return {
      valid: errors.length === 0,
      errors,
      warnings,
    };
  };

  // Validar configuração completa
  const validateAll = (): ValidationResult => {
    const allErrors: string[] = [];
    const allWarnings: string[] = [];

    for (let i = 0; i < steps.length; i++) {
      const result = validateStep(i);
      allErrors.push(...result.errors);
      allWarnings.push(...result.warnings);
    }

    return {
      valid: allErrors.length === 0,
      errors: allErrors,
      warnings: allWarnings,
    };
  };

  // Calcular totais
  const calculateTotals = (): void => {
    productData.value.custoTotalBRL = calculatePrice();
    productData.value.pesoTotalKg = calculateWeight();
    productData.value.prazoEntregaDias = calculateDeliveryTime();
  };

  // Calcular preço
  const calculatePrice = (): number => {
    let total = 0;

    // Somar custos dos módulos mecânicos
    for (const mod of productData.value.modulos.mecanicos) {
      total += mod.custoUnitarioBRL;
    }

    // Somar custos dos módulos elétricos
    for (const mod of productData.value.modulos.eletricos) {
      total += mod.custoUnitarioBRL;
    }

    // Somar custos dos módulos hidráulicos
    for (const mod of productData.value.modulos.hidraulicos) {
      total += mod.custoUnitarioBRL;
    }

    return total;
  };

  // Calcular peso
  const calculateWeight = (): number => {
    let total = 0;

    // Somar pesos dos módulos mecânicos
    for (const mod of productData.value.modulos.mecanicos) {
      total += mod.pesoKg;
    }

    // Somar pesos dos módulos elétricos
    for (const mod of productData.value.modulos.eletricos) {
      total += mod.pesoKg;
    }

    // Somar pesos dos módulos hidráulicos
    for (const mod of productData.value.modulos.hidraulicos) {
      total += mod.pesoKg;
    }

    return total;
  };

  // Calcular prazo de entrega
  const calculateDeliveryTime = (): number => {
    let maxPrazo = 0;

    // Verificar prazos dos módulos mecânicos
    for (const mod of productData.value.modulos.mecanicos) {
      maxPrazo = Math.max(maxPrazo, mod.prazoEntregaDias);
    }

    // Verificar prazos dos módulos elétricos
    for (const mod of productData.value.modulos.eletricos) {
      maxPrazo = Math.max(maxPrazo, mod.prazoEntregaDias);
    }

    // Verificar prazos dos módulos hidráulicos
    for (const mod of productData.value.modulos.hidraulicos) {
      maxPrazo = Math.max(maxPrazo, mod.prazoEntregaDias);
    }

    return maxPrazo;
  };

  // Avançar para próxima etapa
  const nextStep = async (): Promise<void> => {
    if (validateOnNext) {
      const validation = validateStep(currentStep.value);
      if (!validation.valid) {
        notifications.error(
          `Etapa possui erros de validação: ${validation.errors.join(", ")}`,
          "Validação",
        );
        return;
      }
    }

    if (currentStep.value < steps.length - 1) {
      currentStep.value++;
      calculateTotals();
      onStepChange?.(currentStep.value, steps[currentStep.value]);
    }
  };

  // Voltar para etapa anterior
  const previousStep = (): void => {
    if (currentStep.value > 0) {
      currentStep.value--;
      onStepChange?.(currentStep.value, steps[currentStep.value]);
    }
  };

  // Ir para etapa específica
  const goToStep = (index: number): void => {
    if (index < 0 || index >= steps.length) return;
    if (!allowFreeNavigation && index > currentStep.value) return;

    currentStep.value = index;
    calculateTotals();
    onStepChange?.(currentStep.value, steps[currentStep.value]);
  };

  // Salvar configuração
  const save = async (): Promise<void> => {
    const validation = validateAll();
    if (!validation.valid) {
      notifications.error(
        `Configuração possui erros: ${validation.errors.join(", ")}`,
        "Erro ao salvar",
      );
      return;
    }

    calculateTotals();
    productData.value.dataAtualizacao = new Date().toISOString();

    try {
      if (onSave) {
        await onSave(productData.value);
      }
      notifications.success("Configuração salva com sucesso!", "Sucesso");
    } catch (error) {
      notifications.error(
        error instanceof Error ? error.message : "Erro ao salvar configuração",
        "Erro",
      );
    }
  };

  // Cancelar configuração
  const cancel = (): void => {
    if (onCancel) {
      onCancel();
    }
  };

  // Resetar configuração
  const reset = (): void => {
    currentStep.value = 0;
    productData.value = {
      id: "",
      nome: "",
      sku: "",
      descricao: "",
      dataCriacao: new Date().toISOString(),
      dataAtualizacao: new Date().toISOString(),
      versao: "1.0.0",
      status: "rascunho",
      modulos: {
        mecanicos: [],
        eletricos: [],
        hidraulicos: [],
      },
      bom: [],
      custoTotalBRL: 0,
      pesoTotalKg: 0,
      prazoEntregaDias: 0,
      responsavel: {
        nome: "",
        email: "",
        departamento: "",
      },
      ...initialData,
    } as ProductConfig;
    validationErrors.value = {};
    validationWarnings.value = {};
  };

  // Helper para obter valor aninhado
  const getNestedValue = (obj: unknown, path: string): unknown => {
    const keys = path.split(".");
    let value: unknown = obj;
    for (const key of keys) {
      if (value === null || value === undefined) return undefined;
      if (key.includes("[")) {
        const [arrayKey, indexStr] = key.split("[");
        const index = parseInt(indexStr.replace("]", ""), 10);
        value = (value as Record<string, unknown>)[arrayKey];
        if (Array.isArray(value)) {
          value = value[index];
        }
      } else {
        value = (value as Record<string, unknown>)[key];
      }
    }
    return value;
  };

  // Calcular totais inicialmente
  watch(
    () => productData.value,
    () => {
      calculateTotals();
    },
    { deep: true },
  );

  return {
    currentStep,
    productData,
    isValid,
    canProceed,
    canGoBack,
    validationErrors,
    validationWarnings,
    nextStep,
    previousStep,
    goToStep,
    validateStep,
    validateAll,
    save,
    cancel,
    reset,
    calculateTotals,
    calculatePrice,
    calculateWeight,
    calculateDeliveryTime,
  };
}
