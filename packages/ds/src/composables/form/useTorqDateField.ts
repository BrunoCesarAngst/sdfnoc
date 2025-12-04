import { computed, watch, onMounted, type ComputedRef } from "vue";
import { useTorqFieldPermissions } from "@/composables/utility/useTorqFieldPermissions";
import { z, type ZodSchema } from "zod";
import { generateId } from "@/utils/id-generator";

export interface UseTorqDateFieldProps {
  modelValue?: string;
  value?: string;
  habilitado?: boolean;
  somenteLeitura?: boolean;
  label?: string;
  visualizar?: string;
  editar?: string;
  obrigatorio?: boolean;
  atributoRegras?: unknown;
  clearable?: boolean;
  locale?: string;
  // Novos recursos
  showShortcuts?: boolean;
  minDate?: string;
  maxDate?: string;
  zodSchema?: ZodSchema;
  /** Props controladas para tornar o componente stateless */
  menu?: boolean;
  error?: string;
  adicionaDiasMenu?: boolean;
  diasParaAdicionar?: number;
  shortcutsMenu?: boolean;
  onUpdateMenu?: (value: boolean) => void;
  onUpdateError?: (value: string) => void;
  onUpdateAdicionaDiasMenu?: (value: boolean) => void;
  onUpdateDiasParaAdicionar?: (value: number) => void;
  onUpdateShortcutsMenu?: (value: boolean) => void;
}

export interface UseTorqDateFieldEmits {
  (e: "update:modelValue", v: string): void;
  (e: "update:menu", v: boolean): void;
  (e: "update:error", v: string): void;
  (e: "update:adiciona-dias-menu", v: boolean): void;
  (e: "update:dias-para-adicionar", v: number): void;
  (e: "update:shortcuts-menu", v: boolean): void;
  (e: "input", v: string): void;
  (e: "change", v: string): void;
  (e: "alterouCampoRegras", v: string, atributo: unknown): void;
  (e: "click", event?: MouseEvent): void;
  (e: "clear", event?: MouseEvent): void;
  (e: "validation-error", error: string): void;
  (e: "validation-success"): void;
}

export function useTorqDateField(
  props: UseTorqDateFieldProps,
  emit: (event: string, ...args: unknown[]) => void,
) {
  // ===== estado controlado (stateless pattern) =====
  const id = generateId("torq-date");

  const menu = computed({
    get: () => props.menu ?? false,
    set: (v) => {
      emit("update:menu", v);
      props.onUpdateMenu?.(v);
    },
  });

  const date = computed(() => props.modelValue || props.value || "");

  const locale = computed(() => props.locale || "pt-BR");

  const erro = computed({
    get: () => props.error ?? "",
    set: (v) => {
      emit("update:error", v);
      props.onUpdateError?.(v);
    },
  });

  const adicionaDiasMenu = computed({
    get: () => props.adicionaDiasMenu ?? false,
    set: (v) => {
      emit("update:adiciona-dias-menu", v);
      props.onUpdateAdicionaDiasMenu?.(v);
    },
  });

  const diasParaAdicionar = computed({
    get: () => props.diasParaAdicionar ?? 0,
    set: (v) => {
      emit("update:dias-para-adicionar", v);
      props.onUpdateDiasParaAdicionar?.(v);
    },
  });

  const shortcutsMenu = computed({
    get: () => props.shortcutsMenu ?? false,
    set: (v) => {
      emit("update:shortcuts-menu", v);
      props.onUpdateShortcutsMenu?.(v);
    },
  });

  // ===== computed =====
  const valorData = computed(() => {
    if (!date.value) return "";
    const [y, m, d] = date.value.split("-");
    return locale.value === "en-US" ? `${m}/${d}/${y}` : `${d}/${m}/${y}`;
  });

  const placeholder = computed(() => {
    return locale.value === "en-US" ? "mm/dd/yyyy" : "dd/mm/aaaa";
  });

  // Controla visibilidade e editabilidade do campo
  const { visible: permVisible, editable: permEditable } = useTorqFieldPermissions(
    props.visualizar as string | undefined,
    props.editar as string | undefined,
  );

  const visivel = computed(() => permVisible.value);
  const editavel = computed(() => permEditable.value && !props.somenteLeitura);
  const habilita = computed(() => props.habilitado ?? true);

  // ===== métodos =====
  function formatDate(): void {
    // Agora é computed, não precisa desse método
  }

  function visualizarCampo(): void {
    // Não precisa mais, é computed
  }

  function editarCampo(): void {
    // Não precisa mais, é computed
  }

  function abrirMenu(): void {
    if (!editavel.value) return;
    emit("click");
    props.onUpdateMenu?.(!menu.value);
  }

  function toggleAdicionaDiasMenu(): void {
    if (!editavel.value) return;
    props.onUpdateAdicionaDiasMenu?.(!adicionaDiasMenu.value);
  }

  function onDateChange(e: Event): void {
    const newVal = (e.target as HTMLInputElement).value;
    emit("input", newVal);
    emit("update:modelValue", newVal);
    emit("change", newVal);
    if (props.atributoRegras) {
      emit("alterouCampoRegras", newVal, props.atributoRegras);
    }
    props.onUpdateMenu?.(false);
    configuraRegras();
  }

  function adicionarDiasAData(): void {
    const dias = Number(diasParaAdicionar.value);
    if (isNaN(dias)) return;
    const base = date.value ? new Date(date.value) : new Date();
    base.setDate(base.getDate() + dias);
    const iso = base.toISOString().split("T")[0]!;
    emit("update:modelValue", iso);
    emit("change", iso);
    props.onUpdateAdicionaDiasMenu?.(false);
  }

  function applyShortcut(
    type: "today" | "tomorrow" | "yesterday" | "next-week" | "next-month",
  ): void {
    const now = new Date();
    let targetDate = new Date();

    switch (type) {
      case "today":
        targetDate = now;
        break;
      case "tomorrow":
        targetDate.setDate(now.getDate() + 1);
        break;
      case "yesterday":
        targetDate.setDate(now.getDate() - 1);
        break;
      case "next-week":
        targetDate.setDate(now.getDate() + 7);
        break;
      case "next-month":
        targetDate.setMonth(now.getMonth() + 1);
        break;
    }

    const iso = targetDate.toISOString().split("T")[0]!;
    emit("change", iso);
    emit("update:modelValue", iso);
    props.onUpdateShortcutsMenu?.(false);
    props.onUpdateMenu?.(false);
  }

  function toggleShortcutsMenu(): void {
    if (!editavel.value) return;
    props.onUpdateShortcutsMenu?.(!shortcutsMenu.value);
  }

  function configuraRegras(): void {
    props.onUpdateError?.("");

    // Validação obrigatório
    if (props.obrigatorio && !date.value) {
      const errorMsg = `O campo ${props.label || "data"} é obrigatório`;
      props.onUpdateError?.(errorMsg);
      emit("validation-error", errorMsg);
      return;
    }

    if (!date.value) {
      emit("validation-success");
      return;
    }

    // Validação Zod
    if (props.zodSchema) {
      try {
        props.zodSchema.parse(date.value);
      } catch (zodError) {
        if (zodError instanceof z.ZodError) {
          const errorMsg = zodError.issues[0]?.message || "Erro de validação";
          props.onUpdateError?.(errorMsg);
          emit("validation-error", errorMsg);
          return;
        }
      }
    }

    // Validação minDate
    if (props.minDate && date.value < props.minDate) {
      const [y, m, d] = props.minDate.split("-");
      const minFormatted = locale.value === "en-US" ? `${m}/${d}/${y}` : `${d}/${m}/${y}`;
      const errorMsg = `Data mínima: ${minFormatted}`;
      props.onUpdateError?.(errorMsg);
      emit("validation-error", errorMsg);
      return;
    }

    // Validação maxDate
    if (props.maxDate && date.value > props.maxDate) {
      const [y, m, d] = props.maxDate.split("-");
      const maxFormatted = locale.value === "en-US" ? `${m}/${d}/${y}` : `${d}/${m}/${y}`;
      const errorMsg = `Data máxima: ${maxFormatted}`;
      props.onUpdateError?.(errorMsg);
      emit("validation-error", errorMsg);
      return;
    }

    emit("validation-success");
  }

  function clear(event?: MouseEvent): void {
    emit("update:modelValue", "");
    emit("change", "");
    emit("clear", event);
    props.onUpdateError?.("");
  }

  // ===== lifecycle =====
  onMounted(() => {
    configuraRegras();
  });

  return {
    // estado
    id,
    menu,
    date,
    valorData,
    locale,
    editavel,
    visivel,
    habilita,
    erro,
    adicionaDiasMenu,
    diasParaAdicionar,
    shortcutsMenu,
    placeholder,

    // métodos
    formatDate,
    visualizarCampo,
    editarCampo,
    abrirMenu,
    toggleAdicionaDiasMenu,
    toggleShortcutsMenu,
    applyShortcut,
    onDateChange,
    adicionarDiasAData,
    configuraRegras,
    clear,
  };
}
