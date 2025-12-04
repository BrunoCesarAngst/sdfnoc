/**
 * Exports centralizados de composables
 * Re-exporta todos os composables organizados por domínio
 */

// Composables base
export * from "@/composables/base";

// Composables de formulário
export * from "@/composables/form";

// Composables de exibição de dados
export * from "@/composables/data-display";

// Composables de feedback
export * from "@/composables/feedback";

// Composables de navegação
export * from "@/composables/navigation";

// Composables de sobreposição
export * from "@/composables/overlay";

// Composables de layout
export * from "@/composables/layout";

// Composables de skeleton
export * from "@/composables/skeleton";

// Composables de configuração
export * from "@/composables/configurator";

// Composables utilitários
export * from "@/composables/utility";

// Tipos de configuração
export type {
  ConfiguratorStep,
  StepField,
  StepSection,
  StepValidation,
  StepCalculation,
  FieldType,
  SelectOption,
  ValidationResult,
  FieldRules,
  FieldCompatibility,
  CompatibilityRule,
} from "@/types/product-configurator";
export type {
  ProductConfig,
  MechanicalPart,
  ElectricalModule,
  HydraulicModule,
  BomItem,
  ModuleType,
} from "@/types/product-config";

