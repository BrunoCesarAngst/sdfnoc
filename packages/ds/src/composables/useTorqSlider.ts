import { ref, watch, onMounted, computed } from "vue";
import type { Ref, ComputedRef } from "vue";
import { z, type ZodSchema } from "zod";
import { generateId } from "../utils/id-generator";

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
}

export interface UseTorqSliderEmits {
  (e: "update:modelValue", value: number | [number, number]): void;
  (e: "change", value: number | [number, number]): void;
}

export interface UseTorqSliderReturn {
  id: string;
  value: Ref<number | [number, number]>;
  initialValue: Ref<number | [number, number]>;
  error: Ref<string>;
  isDragging: Ref<boolean>;
  showTooltip: Ref<boolean>;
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
  // estado
  const id = generateId("torq-slider");
  const value = ref<number | [number, number]>(
    props.modelValue ?? (props.range ? [props.min ?? 0, props.max ?? 100] : (props.min ?? 0)),
  );
  const initialValue = ref<number | [number, number]>(value.value);
  const error = ref("");
  const isDragging = ref(false);
  const showTooltip = ref(false);

  // computado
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

  // Validação
  function validate(): boolean {
    error.value = "";

    // Validação obrigatório
    if (props.required) {
      if (props.range) {
        const [start, end] = value.value as [number, number];
        if (start === minValue.value && end === maxValue.value) {
          error.value = `${props.label || "Este campo"} é obrigatório`;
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
          error.value = zodError.issues[0]?.message || "Erro de validação";
          return false;
        }
      }
    }

    return true;
  }

  // atualizar valor
  function updateValue(newValue: number | [number, number]): void {
    if (!isInteractive.value) return;

    // arredondar para o step
    if (props.range) {
      const [start, end] = newValue as [number, number];
      value.value = [roundToStep(start), roundToStep(end)];
    } else {
      value.value = roundToStep(newValue as number);
    }

    validate();
    emit("update:modelValue", value.value);
    emit("change", value.value);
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

  // resetar
  function reset(): void {
    value.value = initialValue.value;
    error.value = "";
  }

  // manipuladores de mouse
  function onMouseEnter(): void {
    if (props.showTooltip) {
      showTooltip.value = true;
    }
  }

  function onMouseLeave(): void {
    if (!isDragging.value) {
      showTooltip.value = false;
    }
  }

  // observadores
  watch(
    () => props.modelValue,
    (newValue) => {
      if (newValue !== undefined) {
        value.value = newValue;
      }
    },
  );

  // ciclo de vida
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
