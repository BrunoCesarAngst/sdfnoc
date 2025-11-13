/**
 * useTorqHotkeys - Composable Headless para Hotkeys
 *
 * Lógica reutilizável para atalhos de teclado.
 */
import { ref, onMounted, onUnmounted, type Ref } from "vue";

// ==================== types ====================

export type HotkeyModifier = "ctrl" | "shift" | "alt" | "meta";
export type HotkeyKey = string;

export interface HotkeyConfig {
  /** Tecla principal */
  key: HotkeyKey;
  /** Modificadores */
  modifiers?: HotkeyModifier[];
  /** Callback quando pressionado */
  handler: (event: KeyboardEvent) => void;
  /** Se está ativo */
  active?: boolean;
  /** Se deve prevenir comportamento padrão */
  preventDefault?: boolean;
  /** Se deve parar propagação */
  stopPropagation?: boolean;
}

export interface UseTorqHotkeysOptions {
  /** Se está ativo globalmente */
  active?: boolean;
  /** Se deve escutar apenas quando o elemento está focado */
  scoped?: boolean;
}

export interface UseTorqHotkeysReturn {
  // estado
  isActive: Ref<boolean>;

  // métodos
  register: (config: HotkeyConfig) => () => void;
  unregister: (key: string) => void;
  pause: () => void;
  resume: () => void;
}

// ==================== helpers ====================

// Função mantida para uso futuro, mas atualmente não utilizada
// eslint-disable-next-line @typescript-eslint/no-unused-vars
// @ts-expect-error - Função mantida para uso futuro
function parseHotkey(hotkey: string): { key: string; modifiers: HotkeyModifier[] } {
  const parts = hotkey
    .toLowerCase()
    .split("+")
    .map((p) => p.trim());
  const modifiers: HotkeyModifier[] = [];
  let key = "";

  for (const part of parts) {
    if (part === "ctrl" || part === "control") {
      modifiers.push("ctrl");
    } else if (part === "shift") {
      modifiers.push("shift");
    } else if (part === "alt") {
      modifiers.push("alt");
    } else if (part === "meta" || part === "cmd") {
      modifiers.push("meta");
    } else {
      key = part;
    }
  }

  return { key, modifiers };
}

function matchesHotkey(event: KeyboardEvent, config: HotkeyConfig): boolean {
  const eventKey = event.key.toLowerCase();
  const configKey = config.key.toLowerCase();

  // verificar tecla
  if (eventKey !== configKey && event.code.toLowerCase() !== configKey) {
    return false;
  }

  // verificar modificadores
  if (config.modifiers) {
    for (const modifier of config.modifiers) {
      if (modifier === "ctrl" && !event.ctrlKey) return false;
      if (modifier === "shift" && !event.shiftKey) return false;
      if (modifier === "alt" && !event.altKey) return false;
      if (modifier === "meta" && !event.metaKey) return false;
    }
  } else {
    // se não há modificadores especificados, garantir que nenhum está pressionado
    if (event.ctrlKey || event.shiftKey || event.altKey || event.metaKey) {
      return false;
    }
  }

  return true;
}

// ==================== composable ====================

export function useTorqHotkeys(options: UseTorqHotkeysOptions = {}): UseTorqHotkeysReturn {
  // ===== estado =====

  const isActive = ref(options.active !== false);
  const hotkeys = new Map<string, HotkeyConfig>();

  // ===== métodos =====

  function handleKeydown(event: KeyboardEvent): void {
    if (!isActive.value) return;

    for (const [, config] of hotkeys.entries()) {
      if (config.active === false) continue;

      if (matchesHotkey(event, config)) {
        if (config.preventDefault) {
          event.preventDefault();
        }
        if (config.stopPropagation) {
          event.stopPropagation();
        }
        config.handler(event);
        break; // apenas um hotkey por evento
      }
    }
  }

  function register(config: HotkeyConfig): () => void {
    const id = `${config.key}-${config.modifiers?.join("+") || "none"}`;
    hotkeys.set(id, config);

    return () => {
      hotkeys.delete(id);
    };
  }

  function unregister(key: string): void {
    hotkeys.delete(key);
  }

  function pause(): void {
    isActive.value = false;
  }

  function resume(): void {
    isActive.value = true;
  }

  // ===== lifecycle =====

  onMounted(() => {
    if (!options.scoped) {
      document.addEventListener("keydown", handleKeydown);
    }
  });

  onUnmounted(() => {
    document.removeEventListener("keydown", handleKeydown);
    hotkeys.clear();
  });

  // ===== retorno =====

  return {
    isActive,
    register,
    unregister,
    pause,
    resume,
  };
}
