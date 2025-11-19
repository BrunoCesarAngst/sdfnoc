import { ref, watch, onMounted, computed } from "vue";
import { useTorqFieldPermissions } from "./useTorqFieldPermissions";
import { z, type ZodSchema } from "zod";
import { generateId } from "../utils/id-generator";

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
}

export interface UseTorqDateFieldEmits {
  (e: "update:modelValue", v: string): void;
  (e: "input", v: string): void;
  (e: "change", v: string): void;
  (e: "alterouCampoRegras", v: string, atributo: unknown): void;
  (e: "click", event?: MouseEvent): void;
  (e: "clear", event?: MouseEvent): void;
}

export function useTorqDateField(
  props: UseTorqDateFieldProps,
  emit: (event: string, ...args: unknown[]) => void,
) {
  // estado
  const id = generateId("torq-date");
  const menu = ref(false);
  const date = ref(props.modelValue || props.value || "");
  const valorData = ref("");
  const locale = ref(props.locale || "pt-BR");
  const editavel = ref(false);
  const visivel = ref(true);
  const habilita = ref(props.habilitado);
  const erro = ref("");
  const adicionaDiasMenu = ref(false);
  const diasParaAdicionar = ref(0);
  const shortcutsMenu = ref(false);

  // computado
  const placeholder = computed(() => {
    return locale.value === "en-US" ? "mm/dd/yyyy" : "dd/mm/aaaa";
  });

  // Formata data conforme locale
  function formatDate(): void {
    if (!date.value) {
      valorData.value = "";
      return;
    }
    const [y, m, d] = date.value.split("-");
    valorData.value = locale.value === "en-US" ? `${m}/${d}/${y}` : `${d}/${m}/${y}`;
  }

  // Controla visibilidade do campo
  const { visible: permVisible, editable: permEditable } = useTorqFieldPermissions(
    props.visualizar as string | undefined,
    props.editar as string | undefined,
  );

  function visualizarCampo(): void {
    visivel.value = permVisible.value;
  }

  // Controla editabilidade do campo
  function editarCampo(): void {
    editavel.value = permEditable.value;
  }

  // Abre/fecha o menu de seleção de data
  function abrirMenu(): void {
    if (!editavel.value) return;
    emit("click");
    menu.value = !menu.value;
  }

  // Abre/fecha o menu de adicionar dias
  function toggleAdicionaDiasMenu(): void {
    if (!editavel.value) return;
    adicionaDiasMenu.value = !adicionaDiasMenu.value;
  }

  // manipulador de mudança de data
  function onDateChange(e: Event): void {
    const newVal = (e.target as HTMLInputElement).value;
    date.value = newVal;
    formatDate();
    emit("input", newVal);
    emit("update:modelValue", newVal);
    emit("change", newVal);
    if (props.atributoRegras) {
      emit("alterouCampoRegras", newVal, props.atributoRegras);
    }
    menu.value = false;
  }

  // Adiciona dias à data atual
  function adicionarDiasAData(): void {
    const dias = Number(diasParaAdicionar.value);
    if (isNaN(dias)) return;
    const base = date.value ? new Date(date.value) : new Date();
    base.setDate(base.getDate() + dias);
    const iso = base.toISOString().split("T")[0]!;
    date.value = iso;
    formatDate();
    emit("change", iso);
    emit("update:modelValue", iso);
    adicionaDiasMenu.value = false;
  }

  // Atalhos de data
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
    date.value = iso;
    formatDate();
    emit("change", iso);
    emit("update:modelValue", iso);
    shortcutsMenu.value = false;
    menu.value = false;
  }

  // Alternar menu de atalhos
  function toggleShortcutsMenu(): void {
    if (!editavel.value) return;
    shortcutsMenu.value = !shortcutsMenu.value;
  }

  // Validação de regras
  function configuraRegras(): void {
    erro.value = "";

    // Validação obrigatório
    if (props.obrigatorio && !date.value) {
      erro.value = `O campo ${props.label || "data"} é obrigatório`;
      return;
    }

    if (!date.value) return;

    // Validação Zod
    if (props.zodSchema) {
      try {
        props.zodSchema.parse(date.value);
      } catch (zodError) {
        if (zodError instanceof z.ZodError) {
          erro.value = zodError.issues[0]?.message || "Erro de validação";
          return;
        }
      }
    }

    // Validação minDate
    if (props.minDate && date.value < props.minDate) {
      const [y, m, d] = props.minDate.split("-");
      const minFormatted = locale.value === "en-US" ? `${m}/${d}/${y}` : `${d}/${m}/${y}`;
      erro.value = `Data mínima: ${minFormatted}`;
      return;
    }

    // Validação maxDate
    if (props.maxDate && date.value > props.maxDate) {
      const [y, m, d] = props.maxDate.split("-");
      const maxFormatted = locale.value === "en-US" ? `${m}/${d}/${y}` : `${d}/${m}/${y}`;
      erro.value = `Data máxima: ${maxFormatted}`;
      return;
    }
  }

  // Limpa o campo
  function clear(event?: MouseEvent): void {
    date.value = "";
    valorData.value = "";
    emit("update:modelValue", "");
    emit("change", "");
    emit("clear", event);
    configuraRegras();
  }

  // observadores
  watch(date, () => {
    formatDate();
    configuraRegras();
  });

  watch(
    () => props.habilitado,
    (v) => {
      habilita.value = v;
      if (!v) editavel.value = false;
      else {
        visualizarCampo();
        editarCampo();
      }
    },
  );

  watch(
    () => props.modelValue,
    (v) => {
      if (v !== undefined) {
        date.value = v;
        formatDate();
      }
    },
  );

  // ciclo de vida
  onMounted(() => {
    visualizarCampo();
    if (habilita.value) editarCampo();
    formatDate();
    configuraRegras();
  });

  watch(permVisible, () => {
    visivel.value = permVisible.value;
  });
  watch(permEditable, () => {
    if (habilita.value) editavel.value = permEditable.value;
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
