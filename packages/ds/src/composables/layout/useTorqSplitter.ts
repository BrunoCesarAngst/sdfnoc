/* global TouchEvent */
import { ref, computed, onMounted, onUnmounted, type ComputedRef } from "vue";

export type SplitterOrientation = "horizontal" | "vertical";

export interface SplitterPanel {
  /** ID único do painel */
  id: string | number;
  /** Tamanho inicial (em porcentagem ou pixels) */
  size?: number | string;
  /** Tamanho mínimo (em porcentagem ou pixels) */
  minSize?: number | string;
  /** Tamanho máximo (em porcentagem ou pixels) */
  maxSize?: number | string;
  /** Se o painel pode ser redimensionado */
  resizable?: boolean;
  /** Se o painel está colapsado */
  collapsed?: boolean;
}

export interface UseTorqSplitterProps {
  /** Orientação do splitter */
  orientation?: SplitterOrientation;
  /** Painéis do splitter */
  panels?: SplitterPanel[];
  /** Tamanho do gutter (barra divisória) */
  gutterSize?: number;
  /** Se persiste os tamanhos no localStorage */
  persist?: boolean;
  /** Chave para persistência no localStorage */
  persistKey?: string;
  /** Props controladas para tornar o componente stateless */
  isResizing?: boolean;
  activePanelId?: string | number | null;
  panelSizes?: Map<string | number, number>;
  onUpdateIsResizing?: (value: boolean) => void;
  onUpdateActivePanelId?: (value: string | number | null) => void;
  onUpdatePanelSizes?: (value: Map<string | number, number>) => void;
}

export interface UseTorqSplitterEmits {
  (e: "resize", panelId: string | number, size: number): void;
  (e: "resize-start", panelId: string | number): void;
  (e: "resize-end", panelId: string | number): void;
}

export interface UseTorqSplitterReturn {
  containerRef: ReturnType<typeof ref<HTMLElement | null>>;
  isResizing: ComputedRef<boolean>;
  activePanelId: ComputedRef<string | number | null>;
  panelSizes: ComputedRef<Map<string | number, number>>;
  startResize: (panelId: string | number, event: MouseEvent | TouchEvent) => void;
  handleResize: (event: MouseEvent | TouchEvent) => void;
  endResize: () => void;
  togglePanel: (panelId: string | number) => void;
  resetSizes: () => void;
}

export function useTorqSplitter(
  props: UseTorqSplitterProps,
  emit: (event: string, ...args: unknown[]) => void,
): UseTorqSplitterReturn {
  const containerRef = ref<HTMLElement | null>(null);

  // ===== estado controlado (stateless pattern) =====
  const isResizing = computed({
    get: () => props.isResizing ?? false,
    set: (value) => props.onUpdateIsResizing?.(value),
  });

  const activePanelId = computed({
    get: () => props.activePanelId ?? null,
    set: (value) => props.onUpdateActivePanelId?.(value),
  });

  const panelSizes = computed({
    get: () => props.panelSizes ?? new Map(),
    set: (value) => props.onUpdatePanelSizes?.(value),
  });

  // Estado local temporário (usado durante resize)
  const startPos = ref(0);
  const startSize = ref(0);
  const nextPanelId = ref<string | number | null>(null);

  const orientation = props.orientation || "horizontal";
  const gutterSize = props.gutterSize || 8;

  // ===== métodos =====
  function initializeSizes(): void {
    if (!containerRef.value || !props.panels || props.panels.length === 0) return;

    const panels = props.panels;
    const containerSize =
      orientation === "horizontal"
        ? containerRef.value.clientWidth
        : containerRef.value.clientHeight;

    const totalGutterSize = (panels.length - 1) * gutterSize;
    const availableSize = containerSize - totalGutterSize;

    const newSizes = new Map(panelSizes.value);

    // Carregar tamanhos persistidos se disponível
    if (props.persist && props.persistKey) {
      const saved = localStorage.getItem(props.persistKey);
      if (saved) {
        try {
          const savedSizes = JSON.parse(saved) as Record<string, number>;
          panels.forEach((panel) => {
            if (savedSizes[panel.id] !== undefined) {
              newSizes.set(panel.id, savedSizes[panel.id]);
            }
          });
          props.onUpdatePanelSizes?.(newSizes);
          return;
        } catch {
          // Ignorar erro de parsing
        }
      }
    }

    // Distribuir tamanhos igualmente ou usar tamanhos definidos
    panels.forEach((panel) => {
      if (panel.size !== undefined) {
        const size =
          typeof panel.size === "string" && panel.size.endsWith("%")
            ? (parseFloat(panel.size) / 100) * availableSize
            : typeof panel.size === "number"
              ? panel.size
              : parseFloat(panel.size);
        newSizes.set(panel.id, size);
      } else {
        const defaultSize = availableSize / panels.length;
        newSizes.set(panel.id, defaultSize);
      }
    });

    props.onUpdatePanelSizes?.(newSizes);
  }

  function startResize(panelId: string | number, event: MouseEvent | TouchEvent): void {
    if (isResizing.value) return;

    event.preventDefault();
    props.onUpdateIsResizing?.(true);
    props.onUpdateActivePanelId?.(panelId);

    const container = containerRef.value;
    if (!container) return;

    // Encontrar o painel seguinte
    const panelIndex = props.panels?.findIndex((p) => p.id === panelId) ?? -1;
    if (panelIndex >= 0 && panelIndex < (props.panels?.length ?? 0) - 1) {
      nextPanelId.value = props.panels?.[panelIndex + 1]?.id ?? null;
    }

    const currentSize = panelSizes.value.get(panelId) || 0;
    startSize.value = currentSize;

    const pos =
      orientation === "horizontal"
        ? event instanceof MouseEvent
          ? event.clientX
          : event.touches[0].clientX
        : event instanceof MouseEvent
          ? event.clientY
          : event.touches[0].clientY;

    startPos.value = pos;

    emit("resize-start", panelId);

    document.addEventListener("mousemove", handleResize);
    document.addEventListener("touchmove", handleResize);
    document.addEventListener("mouseup", endResize);
    document.addEventListener("touchend", endResize);
  }

  function handleResize(event: MouseEvent | TouchEvent): void {
    if (!isResizing.value || !activePanelId.value || !containerRef.value) return;

    const container = containerRef.value;
    const containerSize =
      orientation === "horizontal" ? container.clientWidth : container.clientHeight;

    const pos =
      orientation === "horizontal"
        ? event instanceof MouseEvent
          ? event.clientX
          : event.touches[0].clientX
        : event instanceof MouseEvent
          ? event.clientY
          : event.touches[0].clientY;

    const delta = pos - startPos.value;
    const newSize = startSize.value + delta;

    // Aplicar limites mínimos e máximos
    const panel = props.panels?.find((p) => p.id === activePanelId.value);
    if (panel) {
      let finalSize = newSize;

      if (panel.minSize !== undefined) {
        const minSize =
          typeof panel.minSize === "string" && panel.minSize.endsWith("%")
            ? (parseFloat(panel.minSize) / 100) * containerSize
            : typeof panel.minSize === "number"
              ? panel.minSize
              : parseFloat(panel.minSize);
        finalSize = Math.max(finalSize, minSize);
      }

      if (panel.maxSize !== undefined) {
        const maxSize =
          typeof panel.maxSize === "string" && panel.maxSize.endsWith("%")
            ? (parseFloat(panel.maxSize) / 100) * containerSize
            : typeof panel.maxSize === "number"
              ? panel.maxSize
              : parseFloat(panel.maxSize);
        finalSize = Math.min(finalSize, maxSize);
      }

      // Ajustar o painel seguinte
      if (nextPanelId.value) {
        const nextPanel = props.panels?.find((p) => p.id === nextPanelId.value);
        const nextSize = panelSizes.value.get(nextPanelId.value) || 0;
        const nextNewSize = nextSize - (finalSize - newSize);

        if (nextPanel) {
          let nextFinalSize = nextNewSize;

          if (nextPanel.minSize !== undefined) {
            const minSize =
              typeof nextPanel.minSize === "string" && nextPanel.minSize.endsWith("%")
                ? (parseFloat(nextPanel.minSize) / 100) * containerSize
                : typeof nextPanel.minSize === "number"
                  ? nextPanel.minSize
                  : parseFloat(nextPanel.minSize);
            nextFinalSize = Math.max(nextFinalSize, minSize);
          }

          if (nextPanel.maxSize !== undefined) {
            const maxSize =
              typeof nextPanel.maxSize === "string" && nextPanel.maxSize.endsWith("%")
                ? (parseFloat(nextPanel.maxSize) / 100) * containerSize
                : typeof nextPanel.maxSize === "number"
                  ? nextPanel.maxSize
                  : parseFloat(nextPanel.maxSize);
            nextFinalSize = Math.min(nextFinalSize, maxSize);
          }

          const updatedSizes = new Map(panelSizes.value);
          updatedSizes.set(nextPanelId.value, nextFinalSize);
          updatedSizes.set(activePanelId.value, finalSize);
          props.onUpdatePanelSizes?.(updatedSizes);
        } else {
          const updatedSizes = new Map(panelSizes.value);
          updatedSizes.set(activePanelId.value, finalSize);
          props.onUpdatePanelSizes?.(updatedSizes);
        }
      }

      emit("resize", activePanelId.value, finalSize);
    }
  }

  function endResize(): void {
    if (!isResizing.value || !activePanelId.value) return;

    const currentActivePanelId = activePanelId.value;
    emit("resize-end", currentActivePanelId);

    // Persistir tamanhos se configurado
    if (props.persist && props.persistKey) {
      const sizes: Record<string, number> = {};
      panelSizes.value.forEach((size, id) => {
        sizes[String(id)] = size;
      });
      localStorage.setItem(props.persistKey, JSON.stringify(sizes));
    }

    props.onUpdateIsResizing?.(false);
    props.onUpdateActivePanelId?.(null);
    nextPanelId.value = null;

    document.removeEventListener("mousemove", handleResize);
    document.removeEventListener("touchmove", handleResize);
    document.removeEventListener("mouseup", endResize);
    document.removeEventListener("touchend", endResize);
  }

  function togglePanel(panelId: string | number): void {
    const panel = props.panels?.find((p) => p.id === panelId);
    if (!panel) return;

    // Implementação básica - pode ser expandida
    // Por enquanto, apenas emite evento
  }

  function resetSizes(): void {
    if (props.persist && props.persistKey) {
      localStorage.removeItem(props.persistKey);
    }
    initializeSizes();
  }

  onMounted(() => {
    initializeSizes();
    window.addEventListener("resize", initializeSizes);
  });

  onUnmounted(() => {
    window.removeEventListener("resize", initializeSizes);
    endResize();
  });

  return {
    containerRef,
    isResizing,
    activePanelId,
    panelSizes,
    startResize,
    handleResize,
    endResize,
    togglePanel,
    resetSizes,
  };
}
