import { ref, computed, watch, onMounted, onUnmounted, nextTick, type Component } from "vue";

export interface TorqMenuItem {
  label?: string;
  icon?: string | Component;
  shortcut?: string;
  disabled?: boolean;
  danger?: boolean;
  divider?: boolean;
  action?: () => void;
}

export interface UseTorqContextMenuProps {
  modelValue: boolean;
  x: number;
  y: number;
  items: TorqMenuItem[];
  teleportTo?: string | null;
  maxWidth?: number;
  dense?: boolean;
  closeOnScroll?: boolean;
  closeOnBlur?: boolean;
  /** Props controladas para tornar o componente stateless */
  activeIndex?: number;
}

export interface UseTorqContextMenuEmits {
  (e: "update:modelValue", value: boolean): void;
  (e: "update:active-index", value: number): void;
  (e: "select", item: TorqMenuItem): void;
  (e: "open"): void;
  (e: "close"): void;
}

export interface UseTorqContextMenuReturn {
  panel: ReturnType<typeof ref<HTMLElement | null>>;
  activeIndex: ReturnType<typeof computed<number>>;
  updatePosition: () => void;
  close: () => void;
  trigger: (i: number) => void;
  move: (delta: number) => void;
  handleKeyDown: (e: KeyboardEvent) => void;
}

export function useTorqContextMenu(
  props: UseTorqContextMenuProps,
  emit: (event: string, ...args: unknown[]) => void,
): UseTorqContextMenuReturn {
  // estado
  const panel = ref<HTMLElement | null>(null);

  // ===== estado controlado (stateless pattern) =====
  const activeIndex = computed({
    get: () => props.activeIndex ?? 0,
    set: (value) => emit("update:active-index", value),
  });

  // Calcula e aplica o posicionamento do menu
  function updatePosition(): void {
    if (!panel.value) return;

    panel.value.style.left = `${props.x}px`;
    panel.value.style.top = `${props.y}px`;
  }

  // Fecha o menu
  function close(): void {
    emit("update:modelValue", false);
    emit("close");
  }

  // Executa ação do item
  function trigger(i: number): void {
    const it = props.items[i];
    if (!it || it.disabled || it.divider) return;

    it.action?.();
    emit("select", it);
    close();
  }

  // manipulador para cliques fora do menu
  function onDocClick(e: MouseEvent): void {
    if (!props.modelValue || props.closeOnBlur === false) return;
    if (panel.value && e.target instanceof Node && !panel.value.contains(e.target)) {
      close();
    }
  }

  // manipulador para scroll
  function onScroll(): void {
    if (props.modelValue && props.closeOnScroll !== false) close();
  }

  // Move o índice ativo (keyboard navigation)
  function move(delta: number): void {
    const len = props.items.length;
    if (!len) return;

    let i = activeIndex.value;
    const start = i;

    do {
      i = (i + delta + len) % len;
      // Para se encontrar um item válido ou voltar ao início
      if (!props.items[i]?.disabled && !props.items[i]?.divider) {
        emit("update:active-index", i);
        break;
      }
    } while (i !== start);
  }

  // manipulador de teclado
  function handleKeyDown(e: KeyboardEvent): void {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      move(1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      move(-1);
    } else if (e.key === "Enter") {
      e.preventDefault();
      trigger(activeIndex.value);
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "Home") {
      e.preventDefault();
      emit("update:active-index", 0);
    } else if (e.key === "End") {
      e.preventDefault();
      emit("update:active-index", props.items.length - 1);
    }
  }

  // ===== watchers =====
  watch(
    () => props.modelValue,
    async (v) => {
      if (v) {
        emit("open");
        // Aguarda 2 nextTicks para garantir que o DOM está totalmente pronto
        await nextTick();
        await nextTick();
        updatePosition();
        panel.value?.focus();
        // Define o primeiro item não desabilitado como ativo
        const firstValidIndex = props.items.findIndex((item) => !item.disabled && !item.divider);
        emit("update:active-index", firstValidIndex >= 0 ? firstValidIndex : 0);
      } else {
        emit("update:active-index", 0);
      }
    },
  );

  // Atualiza posição quando x ou y mudam (só se o menu estiver aberto)
  watch(
    () => [props.x, props.y],
    () => {
      if (props.modelValue) {
        nextTick(() => updatePosition());
      }
    },
    { immediate: false },
  );

  // ciclo de vida
  onMounted(() => {
    document.addEventListener("click", onDocClick, true);
    window.addEventListener("scroll", onScroll, true);
  });

  onUnmounted(() => {
    document.removeEventListener("click", onDocClick, true);
    window.removeEventListener("scroll", onScroll, true);
  });

  return {
    // estado
    panel,
    activeIndex,
    // métodos
    updatePosition,
    close,
    trigger,
    move,
    handleKeyDown,
  };
}
