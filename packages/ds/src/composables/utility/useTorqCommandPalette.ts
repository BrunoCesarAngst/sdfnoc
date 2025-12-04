/**
 * useTorqCommandPalette - Composable Headless para Command Palette
 *
 * Lógica reutilizável para paleta de comandos (Cmd+K).
 */
import { ref, computed, watch, onMounted, onUnmounted, type ComputedRef } from "vue";

// ==================== types ====================

export interface Command {
  id: string;
  name: string;
  description?: string;
  icon?: string;
  group?: string;
  handler: () => void;
  shortcut?: string;
  available?: boolean;
}

export interface UseTorqCommandPaletteOptions {
  open?: boolean;
  commands?: Command[];
  hotkey?: string;
  closeOnSelect?: boolean;
  onOpen?: () => void;
  onClose?: () => void;
  /** Props controladas para tornar o componente stateless */
  isOpen?: boolean;
  searchQuery?: string;
  selectedIndex?: number;
  registeredCommands?: Command[];
  onUpdateIsOpen?: (value: boolean) => void;
  onUpdateSearchQuery?: (value: string) => void;
  onUpdateSelectedIndex?: (value: number) => void;
  onUpdateCommands?: (value: Command[]) => void;
}

export interface UseTorqCommandPaletteState {
  isOpen: ComputedRef<boolean>;
  searchQuery: ComputedRef<string>;
  selectedIndex: ComputedRef<number>;
  filteredCommands: ComputedRef<Command[]>;
  groupedCommands: ComputedRef<Record<string, Command[]>>;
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
  // ===== estado controlado (stateless pattern) =====
  const isOpen = computed({
    get: () => options.isOpen ?? options.open ?? false,
    set: (v) => options.onUpdateIsOpen?.(v),
  });

  const searchQuery = computed({
    get: () => options.searchQuery ?? "",
    set: (v) => options.onUpdateSearchQuery?.(v),
  });

  const selectedIndex = computed({
    get: () => options.selectedIndex ?? 0,
    set: (v) => options.onUpdateSelectedIndex?.(v),
  });

  const commands = computed({
    get: () => options.registeredCommands ?? options.commands ?? [],
    set: (v) => options.onUpdateCommands?.(v),
  });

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
    options.onUpdateIsOpen?.(true);
    options.onUpdateSearchQuery?.("");
    options.onUpdateSelectedIndex?.(0);
    options.onOpen?.();
  }

  function close(): void {
    options.onUpdateIsOpen?.(false);
    options.onUpdateSearchQuery?.("");
    options.onUpdateSelectedIndex?.(0);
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
    const cmds = filteredCommands.value;
    if (index >= 0 && index < cmds.length) {
      options.onUpdateSelectedIndex?.(index);
      execute(cmds[index]);
    }
  }

  function navigate(direction: "up" | "down"): void {
    const cmds = filteredCommands.value;
    if (cmds.length === 0) return;

    if (direction === "up") {
      const newIndex = selectedIndex.value > 0 ? selectedIndex.value - 1 : cmds.length - 1;
      options.onUpdateSelectedIndex?.(newIndex);
    } else {
      const newIndex = selectedIndex.value < cmds.length - 1 ? selectedIndex.value + 1 : 0;
      options.onUpdateSelectedIndex?.(newIndex);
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
    const newCommands = [...commands.value, command];
    options.onUpdateCommands?.(newCommands);
    return () => {
      const filtered = commands.value.filter((c) => c.id !== command.id);
      options.onUpdateCommands?.(filtered);
    };
  }

  function unregister(commandId: string): void {
    const filtered = commands.value.filter((c) => c.id !== commandId);
    options.onUpdateCommands?.(filtered);
  }

  // ===== watchers =====
  watch(isOpen, (open) => {
    if (open) {
      options.onUpdateSelectedIndex?.(0);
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
