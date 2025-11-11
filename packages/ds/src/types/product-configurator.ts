import type { ProductConfig } from "./product-config";

/**
 * Tipo de campo no configurador
 */
export type FieldType =
  | "text"
  | "number"
  | "money"
  | "date"
  | "select"
  | "checkbox"
  | "switch"
  | "slider"
  | "list"
  | "tree";

/**
 * Opção para campos select
 */
export interface SelectOption {
  label: string;
  value: string | number;
  disabled?: boolean;
  group?: string;
}

/**
 * Resultado de validação
 */
export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

/**
 * Regra de compatibilidade entre componentes
 */
export interface CompatibilityRule {
  /** ID do componente que deve ser verificado */
  checkComponent: string;
  /** Função de validação de compatibilidade */
  validate: (value: unknown, data: ProductConfig) => ValidationResult;
  /** Mensagem de erro */
  errorMessage?: string;
  /** Mensagem de aviso */
  warningMessage?: string;
}

/**
 * Regras aplicadas a um campo/componente
 */
export interface FieldRules {
  /** ID da regra do Rules Engine a ser aplicada */
  ruleId?: string;
  /** Regras inline (funções de validação) */
  validators?: Array<(value: unknown, data: ProductConfig) => boolean | string>;
  /** Se campo é obrigatório baseado em regra */
  requiredByRule?: (data: ProductConfig) => boolean;
  /** Se campo está desabilitado baseado em regra */
  disabledByRule?: (data: ProductConfig) => boolean;
  /** Opções dinâmicas baseadas em regra (para select) */
  optionsByRule?: (data: ProductConfig) => SelectOption[];
  /** Mensagens de erro customizadas */
  errorMessages?: Record<string, string>;
}

/**
 * Configuração de compatibilidade
 */
export interface FieldCompatibility {
  /** IDs dos componentes que devem ser verificados */
  checkComponents?: string[];
  /** Função de validação de compatibilidade */
  validateCompatibility?: (value: unknown, data: ProductConfig) => ValidationResult;
  /** Regras de compatibilidade */
  rules?: CompatibilityRule[];
}

/**
 * Campo dentro de uma etapa
 */
export interface StepField {
  /** ID único do campo */
  id: string;
  /** Tipo do campo */
  type: FieldType;
  /** Label do campo */
  label: string;
  /** Hint/placeholder */
  hint?: string;
  /** Caminho no objeto de dados (ex: 'nome', 'modulos.mecanicos[0].material') */
  path: string;
  /** Validação básica */
  required?: boolean;
  min?: number;
  max?: number;
  pattern?: string;
  /** Opções (para select) */
  options?: SelectOption[];
  /** Configurações específicas do tipo */
  config?: Record<string, unknown>;
  /** Se campo está desabilitado */
  disabled?: boolean;
  /** Se campo está visível */
  visible?: boolean | ((data: ProductConfig) => boolean);
  /** Callback ao mudar valor */
  onChange?: (value: unknown, data: ProductConfig) => void;
  /** Sistema de regras aplicadas ao campo/componente */
  rules?: FieldRules;
  /** Compatibilidade com outros componentes */
  compatibility?: FieldCompatibility;
}

/**
 * Seção dentro de uma etapa
 */
export interface StepSection {
  /** ID único da seção */
  id: string;
  /** Título da seção */
  title: string;
  /** Descrição opcional */
  description?: string;
  /** Campos da seção */
  fields: StepField[];
  /** Layout: 'grid' | 'column' | 'custom' */
  layout?: "grid" | "column" | "custom";
  /** Colunas do grid (padrão: 1) */
  columns?: number;
}

/**
 * Validação de etapa
 */
export interface StepValidation {
  /** Função de validação da etapa completa */
  validate?: (data: ProductConfig) => ValidationResult;
  /** Campos obrigatórios da etapa */
  requiredFields?: string[];
  /** Mensagem de erro customizada */
  errorMessage?: string;
}

/**
 * Cálculo de etapa
 */
export interface StepCalculation {
  /** ID do cálculo */
  id: string;
  /** Caminho onde o resultado será salvo */
  targetPath: string;
  /** Função de cálculo */
  calculate: (data: ProductConfig) => number | string | boolean;
}

/**
 * Configuração de uma etapa do configurador
 */
export interface ConfiguratorStep {
  /** ID único da etapa */
  id: string;
  /** Nome da etapa */
  nome: string;
  /** Ícone da etapa (MDI) */
  icon?: string;
  /** Descrição da etapa */
  description?: string;
  /** Seções dentro da etapa (opcional, se não usar tabs) */
  sections?: StepSection[];
  /** Tabs dentro da etapa (opcional) - cada tab contém suas próprias seções */
  tabs?: Array<{ id: string; label: string; icon?: string; sections: StepSection[] }>;
  /** Validação da etapa */
  validation?: StepValidation;
  /** Cálculos da etapa */
  calculations?: StepCalculation[];
  /** Se etapa é obrigatória */
  required?: boolean;
  /** Se etapa está desabilitada */
  disabled?: boolean;
}
