/**
 * Tipos TypeScript para o Configurador Genérico
 */

export type ScalarType = "string" | "number" | "boolean" | "enum";

export interface AttributeDef {
  key: string;
  label: string;
  type: ScalarType;
  enumValues?: string[];
  unit?: string | null;
  min?: number;
  max?: number;
  readOnly?: boolean;
  default?: unknown;
}

export interface SlotDef {
  key: string; // exemplo: "motor", "bateria"
  accepts: string[]; // códigos de componentes aceitos
  multiple?: boolean;
  required?: boolean;
}

export interface ComponentDef {
  code: string; // ex: "motor", "porta", "bateria"
  name: string;
  attributes: AttributeDef[];
  slots?: SlotDef[]; // composição (ex.: quadro -> motor, bateria)
}

export interface Relation {
  from: { comp: string; slot?: string };
  to: { comp: string };
  rule?: string; // expressão booleana usando get("path")
}

export type ConstraintKind = "range" | "required" | "compatibility" | "custom";

export interface Constraint {
  kind: ConstraintKind;
  msg: string;
  path?: string; // para range/required
  min?: number;
  max?: number;
  expr?: string; // para compatibility/custom
}

export interface RuleCondition {
  expr: string;
}

export interface RuleAction {
  set?: { path: string; expr: string };
  addError?: { path?: string; msg: string };
}

export interface Rule {
  id: string;
  when: RuleCondition[];
  then: RuleAction[];
}

export interface ProductSchema {
  id: string;
  name: string;
  components: ComponentDef[];
  relations?: Relation[];
  constraints?: Constraint[];
  rules?: Rule[];
}

export interface ConfigError {
  path?: string;
  msg: string;
}

export interface ConfigState {
  values: Record<string, unknown>; // dotted paths: "motor.capacidade"
  links: Relation[]; // relações ativas
  errors: ConfigError[];
  meta: Record<string, unknown>;
}

