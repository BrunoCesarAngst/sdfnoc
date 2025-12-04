import { computed, watch, onMounted, type ComputedRef } from "vue";
import { generateId } from "@/utils/id-generator";

export interface UseTorqMoneyFieldProps {
  modelValue?: number | string | null;
  value?: number | string | null;
  label?: string;
  habilitado?: boolean;
  readonly?: boolean;
  visualizar?: string;
  editar?: string;
  obrigatorio?: boolean;
  clearable?: boolean;
  prefix?: string;
  suffix?: string;
  decimais?: number;
  separadorDecimal?: string;
  locale?: string;
  atributoRegras?: unknown;
  valorMaximo?: number | false;
  valorMinimo?: number | false;
  obrigaDirty?: boolean;
  /** Props controladas para tornar o componente stateless */
  display?: string;
  error?: string;
  visible?: boolean;
  editable?: boolean;
  focused?: boolean;
  touched?: boolean;
  hasInteracted?: boolean;
  onUpdateDisplay?: (value: string) => void;
  onUpdateError?: (value: string) => void;
  onUpdateVisible?: (value: boolean) => void;
  onUpdateEditable?: (value: boolean) => void;
  onUpdateFocused?: (value: boolean) => void;
  onUpdateTouched?: (value: boolean) => void;
  onUpdateHasInteracted?: (value: boolean) => void;
}

export interface UseTorqMoneyFieldEmits {
  (e: "update:modelValue", v: number | null): void;
  (e: "update:display", v: string): void;
  (e: "update:error", v: string): void;
  (e: "update:focused", v: boolean): void;
  (e: "update:touched", v: boolean): void;
  (e: "update:has-interacted", v: boolean): void;
  (e: "input", v: number | null): void;
  (e: "change", v: number | null): void;
  (e: "alterouCampoRegras", v: number | null, atributo: unknown): void;
  (e: "blur"): void;
  (e: "focus", focused: boolean): void;
  (e: "click", event?: MouseEvent): void;
  (e: "clear", event?: MouseEvent): void;
  (e: "validation-error", error: string): void;
  (e: "validation-success"): void;
}

export function useTorqMoneyField(
  props: UseTorqMoneyFieldProps,
  emit: (event: string, ...args: unknown[]) => void,
) {
  const id = generateId("torq-money");

  // ===== estado controlado (stateless pattern) =====
  const internalNumber = computed(() => normalizeToNumber(props.modelValue ?? props.value));

  const display = computed({
    get: () => props.display ?? "",
    set: (v) => {
      emit("update:display", v);
      props.onUpdateDisplay?.(v);
    },
  });

  const error = computed({
    get: () => props.error ?? "",
    set: (v) => {
      emit("update:error", v);
      props.onUpdateError?.(v);
    },
  });

  const visible = computed({
    get: () => props.visible ?? true,
    set: (v) => props.onUpdateVisible?.(v),
  });

  const editable = computed({
    get: () => props.editable ?? false,
    set: (v) => props.onUpdateEditable?.(v),
  });

  const focused = computed({
    get: () => props.focused ?? false,
    set: (v) => {
      emit("update:focused", v);
      props.onUpdateFocused?.(v);
    },
  });

  const touched = computed({
    get: () => props.touched ?? false,
    set: (v) => {
      emit("update:touched", v);
      props.onUpdateTouched?.(v);
    },
  });

  const hasInteracted = computed({
    get: () => props.hasInteracted ?? false,
    set: (v) => {
      emit("update:has-interacted", v);
      props.onUpdateHasInteracted?.(v);
    },
  });

  const decimals = computed<number>(() => {
    const d = typeof props.decimais === "number" ? props.decimais : 2;
    return Math.max(0, Math.min(8, d));
  });

  const decimalSep = computed<string>(() => {
    if (props.separadorDecimal === "." || props.separadorDecimal === ",")
      return props.separadorDecimal;
    const loc = props.locale || navigator?.language || "pt-BR";
    return loc.startsWith("pt") ? "," : ".";
  });

  const thousandSep = computed<string>(() => (decimalSep.value === "," ? "." : ","));

  function formatNumberToDisplay(value: number | null): string {
    if (value === null || isNaN(value as number)) return "";
    const fixed = value.toFixed(decimals.value);
    const [intPartRaw, fracRaw] = fixed.split(".");
    const intPart = intPartRaw.replace(/\B(?=(\d{3})+(?!\d))/g, thousandSep.value);
    const frac = decimals.value > 0 ? decimalSep.value + fracRaw : "";
    return `${intPart}${frac}`;
  }

  function parseDisplayToNumber(text: string): number | null {
    if (!text) return null;
    const s = text
      .replace(new RegExp(`\\${thousandSep.value}`, "g"), "")
      .replace(decimalSep.value, ".")
      .replace(/[^0-9+\-.]/g, "");
    const num = Number(s);
    if (isNaN(num)) return null;
    return Number(num.toFixed(decimals.value));
  }

  function normalizeToNumber(v: unknown): number | null {
    if (v === null || v === undefined || v === "") return null;
    if (typeof v === "number") return v;
    if (typeof v === "string") return parseDisplayToNumber(v);
    return null;
  }

  function checkPermissions(type: "view" | "edit"): void {
    const permissionProp = type === "view" ? props.visualizar : props.editar;
    if (!permissionProp?.trim()) {
      if (type === "view") visible.value = true;
      if (type === "edit") editable.value = true;
      return;
    }
    const userPermissions = localStorage.getItem("permissions");
    if (!userPermissions) {
      if (type === "view") visible.value = false;
      if (type === "edit") editable.value = false;
      return;
    }
    const userProfiles = userPermissions.split(",").map((v) => v.trim());
    const allowedProfiles = permissionProp.split(",").map((v) => v.trim());
    const ok = allowedProfiles.some((v) => userProfiles.includes(v));
    if (type === "view") visible.value = ok;
    if (type === "edit") editable.value = ok;
  }

  function validate(): boolean {
    error.value = "";
    if (props.obrigatorio && (internalNumber.value === null || isNaN(internalNumber.value))) {
      error.value = `O campo ${props.label || "valor"} é obrigatório`;
      return false;
    }
    if (internalNumber.value === null) return true;

    if (props.valorMaximo !== false && typeof props.valorMaximo === "number") {
      if (internalNumber.value > props.valorMaximo) {
        error.value = `Valor máximo: ${props.valorMaximo}`;
        return false;
      }
    }
    if (props.valorMinimo !== false && typeof props.valorMinimo === "number") {
      if (internalNumber.value < props.valorMinimo) {
        error.value = `Valor mínimo: ${props.valorMinimo}`;
        return false;
      }
    }
    return true;
  }

  function handleInput(event: Event): void {
    const raw = (event.target as HTMLInputElement).value;
    hasInteracted.value = true;
    // Atualiza número a partir do texto digitado
    internalNumber.value = parseDisplayToNumber(raw);
    display.value = sanitizeAndFormat(raw);
    emit("input", internalNumber.value);
    emit("update:modelValue", internalNumber.value);
    if (props.atributoRegras)
      emit("alterouCampoRegras", internalNumber.value, props.atributoRegras);
  }

  // Formata mantendo no máximo um separador decimal e agrupando milhares
  function sanitizeAndFormat(text: string): string {
    if (!text) return "";
    // remove tudo exceto dígitos, separadores, sinal
    let s = text.replace(
      new RegExp(`[^0-9\\${decimalSep.value}\\${thousandSep.value}+-]`, "g"),
      "",
    );
    // substitui múltiplos separadores decimais por um
    const firstDec = s.indexOf(decimalSep.value);
    if (firstDec !== -1) {
      const left = s
        .slice(0, firstDec + 1)
        .replace(new RegExp(`\\${decimalSep.value}`, "g"), decimalSep.value);
      const right = s.slice(firstDec + 1).replace(new RegExp(`\\${decimalSep.value}`, "g"), "");
      s = left + right;
    }
    // remove agrupadores antigos
    s = s.replace(new RegExp(`\\${thousandSep.value}`, "g"), "");
    // reagrupa inteiros
    const parts = s.split(decimalSep.value);
    const intDigits = parts[0].replace(/[^0-9+-]/g, "");
    const sign = intDigits.startsWith("-") ? "-" : intDigits.startsWith("+") ? "+" : "";
    const intClean = intDigits.replace(/[+-]/g, "").replace(/^0+(?=\d)/, "");
    const grouped = intClean.replace(/\B(?=(\d{3})+(?!\d))/g, thousandSep.value);
    const frac = parts[1]?.replace(/[^0-9]/g, "").slice(0, decimals.value) || "";
    return (
      sign +
      grouped +
      (decimals.value > 0 && (firstDec !== -1 || frac) ? decimalSep.value + frac : "")
    );
  }

  function handleBlur(): void {
    focused.value = false;
    touched.value = true;
    // Reformatar display a partir do número interno
    display.value = formatNumberToDisplay(internalNumber.value);
    validate();
    emit("blur");
  }

  function handleFocus(): void {
    focused.value = true;
    emit("focus", true);
  }

  function handleClear(event?: MouseEvent): void {
    internalNumber.value = null;
    display.value = "";
    emit("update:modelValue", null);
    emit("change", null);
    emit("clear", event);
    validate();
  }

  function handleChange(): void {
    emit("change", internalNumber.value);
    validate();
  }

  function handleClick(event?: MouseEvent): void {
    emit("click", event);
  }

  watch(
    () => props.modelValue,
    (v) => {
      const nv = normalizeToNumber(v);
      if (nv !== internalNumber.value) {
        internalNumber.value = nv;
        display.value = formatNumberToDisplay(nv);
      }
    },
  );

  watch(
    () => props.habilitado,
    (enabled) => {
      if (!enabled) {
        editable.value = false;
      } else {
        checkPermissions("view");
        checkPermissions("edit");
      }
    },
  );

  onMounted(() => {
    checkPermissions("view");
    if (props.habilitado) checkPermissions("edit");
    display.value = formatNumberToDisplay(internalNumber.value);
    validate();
  });

  return {
    id,
    display,
    error,
    visible,
    editable,
    focused,
    touched,
    decimals,
    decimalSep,
    thousandSep,
    internalNumber,
    handleInput,
    handleBlur,
    handleFocus,
    handleClear,
    handleChange,
    handleClick,
    validate,
  } as const;
}
