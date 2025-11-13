/**
 * Engine Core do Configurador Genérico
 * Funções utilitárias para avaliação de expressões, validação de constraints, aplicação de regras e persistência
 */

import type { Constraint, ProductSchema, Rule, ConfigState, ConfigError } from "@/types/configurator";

// ==================== Helpers de Path ====================

export function get(state: Record<string, unknown>, path: string): unknown {
  return path.split(".").reduce<unknown>((acc, key) => {
    if (acc == null) return undefined;
    if (Array.isArray(acc)) {
      const idx = Number(key);
      return Number.isNaN(idx) ? undefined : (acc as unknown[])[idx];
    }
    return (acc as Record<string, unknown>)[key];
  }, state);
}

export function set(state: Record<string, unknown>, path: string, value: unknown): void {
  const parts = path.split(".");
  let cur: any = state;

  for (let i = 0; i < parts.length - 1; i++) {
    const k = parts[i];
    if (cur[k] == null || typeof cur[k] !== "object") {
      cur[k] = {};
    }
    cur = cur[k];
  }

  cur[parts[parts.length - 1]] = value;
}

// ==================== Avaliador de Expressão Controlado ====================

function safeEvalBoolean(expr: string, state: Record<string, unknown>): boolean {
  try {
    // Limita o escopo a get, state e Math.
    // eslint-disable-next-line no-new-func
    const fn = new Function("get", "state", "Math", `return Boolean(${expr});`);
    return !!fn(get, state, Math);
  } catch {
    return false;
  }
}

function safeEvalAny(expr: string, state: Record<string, unknown>): unknown {
  try {
    // eslint-disable-next-line no-new-func
    const fn = new Function("get", "state", "Math", `return (${expr});`);
    return fn(get, state, Math);
  } catch {
    return undefined;
  }
}

// ==================== Aplicação de Regras ====================

export function applyRules(schema: ProductSchema, cfg: ConfigState): void {
  const rules = schema.rules ?? [];
  for (const r of rules) {
    runRule(r, cfg);
  }
}

function runRule(rule: Rule, cfg: ConfigState): void {
  const ok = (rule.when ?? []).every((c) => safeEvalBoolean(c.expr, cfg.values));
  if (!ok) return;

  for (const act of rule.then) {
    if (act.set) {
      const v = safeEvalAny(act.set.expr, cfg.values);
      set(cfg.values, act.set.path, v);
    }
    if (act.addError) {
      cfg.errors.push({ path: act.addError.path, msg: act.addError.msg });
    }
  }
}

// ==================== Validação de Constraints ====================

export function validateConstraints(schema: ProductSchema, cfg: ConfigState): void {
  const out: ConfigError[] = [];

  for (const c of schema.constraints ?? []) {
    if (c.kind === "required" && c.path) {
      const v = get(cfg.values, c.path);
      if (v === undefined || v === null || v === "") {
        out.push({ path: c.path, msg: c.msg });
      }
    }

    if (c.kind === "range" && c.path) {
      const v = get(cfg.values, c.path);
      if (typeof v === "number") {
        if ((c.min != null && v < c.min) || (c.max != null && v > c.max)) {
          out.push({ path: c.path, msg: c.msg });
        }
      }
    }

    if ((c.kind === "compatibility" || c.kind === "custom") && c.expr) {
      const ok = safeEvalBoolean(c.expr, cfg.values);
      if (!ok) {
        out.push({ msg: c.msg });
      }
    }
  }

  cfg.errors.push(...out);
}

// ==================== Inicialização de Estado ====================

export function initEmptyState(schema: ProductSchema): ConfigState {
  const values: Record<string, unknown> = {};

  for (const comp of schema.components) {
    for (const a of comp.attributes) {
      const key = `${comp.code}.${a.key}`;
      values[key] =
        a.default ??
        (a.type === "number" ? 0 : a.type === "boolean" ? false : "");
    }
  }

  return { values, links: schema.relations ?? [], errors: [], meta: {} };
}

// ==================== Persistência ====================

export function persist(schemaId: string, cfg: ConfigState): void {
  localStorage.setItem(`cfg:${schemaId}`, JSON.stringify(cfg));
}

export function restore(schemaId: string): ConfigState | null {
  const raw = localStorage.getItem(`cfg:${schemaId}`);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as ConfigState;
  } catch {
    return null;
  }
}

