import { computed, onMounted, type ComputedRef } from "vue";
import { z, type ZodSchema } from "zod";
import { generateId } from "@/utils/id-generator";

export interface SliderMark {
  value: number;
  label?: string;
}

export interface UseTorqSliderProps {
  modelValue?: number | [number, number];
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  readonly?: boolean;
  label?: string;
  description?: string;
  required?: boolean;
  showTooltip?: boolean;
  showValue?: boolean;
  marks?: SliderMark[];
  range?: boolean;
  zodSchema?: ZodSchema;
  /** Props controladas para tornar o componente stateless */
  error?: string;
  initialValue?: number | [number, number];
  isDragging?: boolean;
  tooltipVisible?: boolean;
}

export interface UseTorqSliderEmits {
  (e: "update:modelValue", value: number | [number, number]): void;
  (e: "update:error", value: string): void;
  (e: "update:initial-value", value: number | [number, number]): void;
  (e: "update:is-dragging", value: boolean): void;
  (e: "update:tooltip-visible", value: boolean): void;
  (e: "change", value: number | [number, number]): void;
  (e: "validation-error", error: string): void;
  (e: "validation-success"): void;
}

export interface UseTorqSliderReturn {
  id: string;
  value: ComputedRef<number | [number, number]>;
  initialValue: ComputedRef<number | [number, number]>;
  error: ComputedRef<string>;
  isDragging: ComputedRef<boolean>;
  showTooltip: ComputedRef<boolean>;
  isDirty: ComputedRef<boolean>;
  isPristine: ComputedRef<boolean>;
  isDisabled: ComputedRef<boolean>;
  isReadonly: ComputedRef<boolean>;
  isInteractive: ComputedRef<boolean>;
  minValue: ComputedRef<number>;
  maxValue: ComputedRef<number>;
  stepValue: ComputedRef<number>;
  percentage: ComputedRef<number | [number, number]>;
  updateValue: (newValue: number | [number, number]) => void;
  roundToStep: (val: number) => number;
  clamp: (val: number) => number;
  calculateValueFromPosition: (clientX: number, rect: DOMRect) => number;
  reset: () => void;
  validate: () => boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

export function useTorqSlider(
  props: UseTorqSliderProps,
  emit: (event: string, ...args: unknown[]) => void,
): UseTorqSliderReturn {
  // ===== estado controlado (stateless pattern) =====
  const id = generateId("torq-slider");

  const defaultValue = props.range ? [props.min ?? 0, props.max ?? 100] : (props.min ?? 0);

  const value = computed({
    get: () => props.modelValue ?? defaultValue,
    set: (v) => emit("update:modelValue", v),
  });

  const initialValue = computed({
    get: () => props.initialValue ?? props.modelValue ?? defaultValue,
    set: (v) => emit("update:initial-value", v),
  });

  const error = computed({
    get: () => props.error ?? "",
    set: (v) => emit("update:error", v),
  });

  const isDragging = computed({
    get: () => props.isDragging ?? false,
    set: (v) => emit("update:is-dragging", v),
  });

  const showTooltip = computed({
    get: () => props.tooltipVisible ?? false,
    set: (v) => emit("update:tooltip-visible", v),
  });

  // ===== computed =====
  const minValue = computed(() => props.min ?? 0);
  const maxValue = computed(() => props.max ?? 100);
  const stepValue = computed(() => props.step ?? 1);

  const isDirty = computed(() => {
    if (props.range) {
      const current = value.value as [number, number];
      const initial = initialValue.value as [number, number];
      return current[0] !== initial[0] || current[1] !== initial[1];
    }
    return value.value !== initialValue.value;
  });

  const isPristine = computed(() => !isDirty.value);

  const isDisabled = computed(() => !!props.disabled);

  const isReadonly = computed(() => !!props.readonly);

  const isInteractive = computed(() => !isDisabled.value && !isReadonly.value);

  // cálculos de percentual
  const percentage = computed<number | [number, number]>(() => {
    if (props.range) {
      const [start, end] = value.value as [number, number];
      const range = maxValue.value - minValue.value;
      return [((start - minValue.value) / range) * 100, ((end - minValue.value) / range) * 100];
    }
    const val = value.value as number;
    const range = maxValue.value - minValue.value;
    return ((val - minValue.value) / range) * 100;
  });

  // ===== Métodos =====
  function validate(): boolean {
    emit("update:error", "");

    // Validação obrigatório
    if (props.required) {
      if (props.range) {
        const [start, end] = value.value as [number, number];
        if (start === minValue.value && end === maxValue.value) {
          const errorMsg = `${props.label || "Este campo"} é obrigatório`;
          emit("update:error", errorMsg);
          emit("validation-error", errorMsg);
          return false;
        }
      }
    }

    // Validação Zod
    if (props.zodSchema) {
      try {
        props.zodSchema.parse(value.value);
      } catch (zodError) {
        if (zodError instanceof z.ZodError) {
          const errorMsg = zodError.issues[0]?.message || "Erro de validação";
          emit("update:error", errorMsg);
          emit("validation-error", errorMsg);
          return false;
        }
      }
    }

    emit("validation-success");
    return true;
  }

  function updateValue(newValue: number | [number, number]): void {
    if (!isInteractive.value) return;

    // arredondar para o step
    let finalValue: number | [number, number];
    if (props.range) {
      const [start, end] = newValue as [number, number];
      finalValue = [roundToStep(start), roundToStep(end)];
    } else {
      finalValue = roundToStep(newValue as number);
    }

    emit("update:modelValue", finalValue);
    emit("change", finalValue);
    validate();
  }

  // arredondar para o step mais próximo
  function roundToStep(val: number): number {
    const step = stepValue.value;
    return Math.round(val / step) * step;
  }

  // limitar valor entre min-max
  function clamp(val: number): number {
    return Math.max(minValue.value, Math.min(maxValue.value, val));
  }

  // calcular valor a partir da posição do mouse
  function calculateValueFromPosition(clientX: number, rect: DOMRect): number {
    const percent = (clientX - rect.left) / rect.width;
    const range = maxValue.value - minValue.value;
    return clamp(minValue.value + percent * range);
  }

  function reset(): void {
    emit("update:modelValue", initialValue.value);
    emit("update:error", "");
  }

  function onMouseEnter(): void {
    if (props.showTooltip) {
      emit("update:tooltip-visible", true);
    }
  }

  function onMouseLeave(): void {
    if (!isDragging.value) {
      emit("update:tooltip-visible", false);
    }
  }

  // ===== lifecycle =====
  onMounted(() => {
    validate();
  });

  return {
    // estado
    id,
    value,
    initialValue,
    error,
    isDragging,
    showTooltip,
    isDirty,
    isPristine,
    isDisabled,
    isReadonly,
    isInteractive,
    minValue,
    maxValue,
    stepValue,
    percentage,

    // métodos
    updateValue,
    roundToStep,
    clamp,
    calculateValueFromPosition,
    reset,
    validate,
    onMouseEnter,
    onMouseLeave,
  };
}

