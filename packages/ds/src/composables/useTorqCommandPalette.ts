/**
 * useTorqCommandPalette - Composable Headless para Command Palette
 *
 * Lógica reutilizável para paleta de comandos (Cmd+K).
 */
import { ref, computed, watch, onMounted, onUnmounted, type Ref, type ComputedRef } from "vue";

// ==================== types ====================

export interface Command {
  /** ID único do comando */
  id: string;
  /** Nome do comando */
  name: string;
  /** Descrição do comando */
  description?: string;
  /** Ícone (opcional) */
  icon?: string;
  /** Grupo do comando */
  group?: string;
  /** Callback quando executado */
  handler: () => void;
  /** Atalho de teclado (opcional) */
  shortcut?: string;
  /** Se está disponível */
  available?: boolean;
}

export interface UseTorqCommandPaletteOptions {
  /** Se está aberto */
  open?: boolean;
  /** Comandos disponíveis */
  commands?: Command[];
  /** Hotkey para abrir (padrão: "meta+k" ou "ctrl+k") */
  hotkey?: string;
  /** Se deve fechar após executar comando */
  closeOnSelect?: boolean;
  /** Callback quando abre */
  onOpen?: () => void;
  /** Callback quando fecha */
  onClose?: () => void;
}

export interface UseTorqCommandPaletteState {
  // estado
  isOpen: Ref<boolean>;
  searchQuery: Ref<string>;
  selectedIndex: Ref<number>;

  // computado
  filteredCommands: ComputedRef<Command[]>;
  groupedCommands: ComputedRef<Record<string, Command[]>>;

  // métodos
  open: () => void;
  close: () => void;
  toggle: () => void;
  select: (command: Command) => void;
  selectIndex: (index: number) => void;
  navigate: (direction: "up" | "down") => void;
  execute: (command: Command) => void;
  register: (command: Command) => () => void;
  unregister: (commandId: string) => void;
}

// ==================== composable ====================

export function useTorqCommandPalette(
  options: UseTorqCommandPaletteOptions = {},
): UseTorqCommandPaletteState {
  // ===== estado =====

  const isOpen = ref(options.open || false);
  const searchQuery = ref("");
  const selectedIndex = ref(0);
  const commands = ref<Command[]>(options.commands || []);

  // ===== computed =====

  const filteredCommands = computed(() => {
    if (!searchQuery.value.trim()) {
      return commands.value.filter((cmd) => cmd.available !== false);
    }

    const query = searchQuery.value.toLowerCase();

    return commands.value.filter((cmd) => {
      if (cmd.available === false) return false;

      const nameMatch = cmd.name.toLowerCase().includes(query);
      const descMatch = cmd.description?.toLowerCase().includes(query);
      const groupMatch = cmd.group?.toLowerCase().includes(query);

      return nameMatch || descMatch || groupMatch;
    });
  });

  const groupedCommands = computed(() => {
    const groups: Record<string, Command[]> = {};

    for (const command of filteredCommands.value) {
      const group = command.group || "Outros";
      if (!groups[group]) {
        groups[group] = [];
      }
      groups[group].push(command);
    }

    return groups;
  });

  // ===== métodos =====

  function open(): void {
    isOpen.value = true;
    searchQuery.value = "";
    selectedIndex.value = 0;
    options.onOpen?.();
  }

  function close(): void {
    isOpen.value = false;
    searchQuery.value = "";
    selectedIndex.value = 0;
    options.onClose?.();
  }

  function toggle(): void {
    if (isOpen.value) {
      close();
    } else {
      open();
    }
  }

  function select(command: Command): void {
    execute(command);
  }

  function selectIndex(index: number): void {
    const commands = filteredCommands.value;
    if (index >= 0 && index < commands.length) {
      selectedIndex.value = index;
      execute(commands[index]);
    }
  }

  function navigate(direction: "up" | "down"): void {
    const commands = filteredCommands.value;
    if (commands.length === 0) return;

    if (direction === "up") {
      selectedIndex.value = selectedIndex.value > 0 ? selectedIndex.value - 1 : commands.length - 1;
    } else {
      selectedIndex.value = selectedIndex.value < commands.length - 1 ? selectedIndex.value + 1 : 0;
    }
  }

  function execute(command: Command): void {
    if (command.available === false) return;

    command.handler();

    if (options.closeOnSelect !== false) {
      close();
    }
  }

  function register(command: Command): () => void {
    commands.value.push(command);
    return () => {
      const index = commands.value.findIndex((c) => c.id === command.id);
      if (index > -1) {
        commands.value.splice(index, 1);
      }
    };
  }

  function unregister(commandId: string): void {
    const index = commands.value.findIndex((c) => c.id === commandId);
    if (index > -1) {
      commands.value.splice(index, 1);
    }
  }

  // ===== watchers =====

  watch(
    () => options.open,
    (open) => {
      if (open !== undefined) {
        isOpen.value = open;
      }
    },
  );

  watch(isOpen, (open) => {
    if (open) {
      selectedIndex.value = 0;
    }
  });

  // ===== lifecycle =====

  let handleKeydown: ((event: KeyboardEvent) => void) | null = null;

  onMounted(() => {
    // registrar hotkey padrão (Cmd+K ou Ctrl+K)
    handleKeydown = (event: KeyboardEvent) => {
      const isMac = navigator.platform.toUpperCase().indexOf("MAC") >= 0;
      const isMetaK = isMac && event.metaKey && event.key === "k";
      const isCtrlK = !isMac && event.ctrlKey && event.key === "k";

      if (isMetaK || isCtrlK) {
        event.preventDefault();
        toggle();
      }
    };

    document.addEventListener("keydown", handleKeydown);
  });

  onUnmounted(() => {
    if (handleKeydown) {
      document.removeEventListener("keydown", handleKeydown);
    }
  });

  // ===== retorno =====

  return {
    isOpen,
    searchQuery,
    selectedIndex,
    filteredCommands,
    groupedCommands,
    open,
    close,
    toggle,
    select,
    selectIndex,
    navigate,
    execute,
    register,
    unregister,
  };
}
