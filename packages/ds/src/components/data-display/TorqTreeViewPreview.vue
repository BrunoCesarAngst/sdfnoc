<script setup lang="ts">
import { computed, watch, onMounted, onUnmounted, ref, nextTick } from "vue";
import type { TorqTreeItem } from "@/composables/data-display/useTorqTreeView";
import TorqIcon from "@/components/base/TorqIcon.vue";
import { treeViewPreviewRecipe } from "@/recipes/data-display/tree-view-preview";

defineOptions({
  name: "TorqTreeViewPreview",
});

export interface TorqTreeViewPreviewProps {
  /** Item selecionado */
  selectedItem: TorqTreeItem | null;
  /** Se está visível */
  visible: boolean;
  /** Posição do preview */
  position?: "left" | "right" | "bottom";
  /** Largura (desktop) */
  width?: string;
  /** Altura (desktop) */
  height?: string;
  /** Fechar ao clicar fora */
  closeOnClickOutside?: boolean;
  /** Fechar ao pressionar Escape */
  closeOnEscape?: boolean;
  /** Título do preview */
  title?: string;
  /** Mostrar botão de fechar */
  showCloseButton?: boolean;
}

const props = withDefaults(defineProps<TorqTreeViewPreviewProps>(), {
  position: "right",
  width: "400px",
  height: "auto",
  closeOnClickOutside: true,
  closeOnEscape: true,
  title: undefined,
  showCloseButton: true,
});

const emit = defineEmits<{
  "preview-opened": [item: TorqTreeItem];
  "preview-closed": [];
  "update:visible": [visible: boolean];
}>();

// Ref do container
const previewRef = ref<HTMLElement | null>(null);
const isMobile = ref(false);

// Verificar se é mobile
function checkMobile(): void {
  isMobile.value = window.innerWidth < 768;
}

onMounted(() => {
  checkMobile();
  window.addEventListener("resize", checkMobile);

  if (props.closeOnEscape) {
    window.addEventListener("keydown", handleEscape);
  }
});

onUnmounted(() => {
  window.removeEventListener("resize", checkMobile);
  if (props.closeOnEscape) {
    window.removeEventListener("keydown", handleEscape);
  }
});

// Handler Escape
function handleEscape(event: KeyboardEvent): void {
  if (event.key === "Escape" && props.visible) {
    close();
  }
}

// Handler click outside
function handleClickOutside(event: MouseEvent): void {
  if (
    props.closeOnClickOutside &&
    props.visible &&
    previewRef.value &&
    !previewRef.value.contains(event.target as Node)
  ) {
    close();
  }
}

// Fechar preview
function close(): void {
  emit("update:visible", false);
  emit("preview-closed");
}

// Abrir preview
watch(
  () => props.visible,
  (newVisible) => {
    if (newVisible && props.selectedItem) {
      emit("preview-opened", props.selectedItem);
      if (props.closeOnClickOutside) {
        nextTick(() => {
          document.addEventListener("click", handleClickOutside);
        });
      }
    } else {
      document.removeEventListener("click", handleClickOutside);
    }
  },
);

// Classes do container - usa recipe (ponto único de verdade)
const containerClasses = computed(() =>
  treeViewPreviewRecipe(props.position, props.visible, isMobile.value).join(" "),
);

// Estilos inline
const containerStyle = computed(() => {
  if (isMobile.value) {
    return {};
  }

  const style: Record<string, string> = {};

  if (props.position === "left" || props.position === "right") {
    style.width = props.width;
    style.height = props.height === "auto" ? "100vh" : props.height;
  } else {
    style.width = "100%";
    style.height = props.height === "auto" ? "50vh" : props.height;
  }

  return style;
});

// Overlay para mobile
const showOverlay = computed(() => isMobile.value && props.visible);
</script>

<template>
  <!-- Overlay mobile -->
  <Teleport to="body">
    <div
      v-if="showOverlay"
      class="fixed inset-0 z-40 bg-black/50 transition-opacity duration-300"
      data-testid="torq-tree-preview-overlay"
      @click="close"
    />
  </Teleport>

  <!-- Preview container -->
  <Teleport to="body">
    <div
      v-if="visible || isMobile"
      ref="previewRef"
      :class="containerClasses"
      :style="containerStyle"
      data-testid="torq-tree-preview"
      role="complementary"
      :aria-label="title || 'Preview'"
    >
      <!-- Header -->
      <div
        v-if="title || showCloseButton || $slots['preview-header']"
        class="flex items-center justify-between border-b border-gray-200 px-4 py-3 dark:border-gray-700"
        data-testid="torq-tree-preview-header"
      >
        <div class="flex-1">
          <slot
            name="preview-header"
            :item="selectedItem"
          >
            <h3
              v-if="title"
              class="text-lg font-semibold text-gray-900 dark:text-gray-100"
            >
              {{ title }}
            </h3>
          </slot>
        </div>
        <button
          v-if="showCloseButton"
          class="ml-4 flex-shrink-0 rounded-md p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300"
          data-testid="torq-tree-preview-close"
          aria-label="Fechar preview"
          @click="close"
        >
          <TorqIcon
            icon="mdi:close"
            :size="20"
          />
        </button>
      </div>

      <!-- Content -->
      <div
        class="flex-1 overflow-y-auto px-4 py-4"
        data-testid="torq-tree-preview-content"
      >
        <slot
          name="preview-content"
          :item="selectedItem"
        >
          <slot
            name="preview"
            :item="selectedItem"
          >
            <p class="text-gray-600 dark:text-gray-400">Nenhum conteúdo disponível</p>
          </slot>
        </slot>
      </div>

      <!-- Footer -->
      <div
        v-if="$slots['preview-footer']"
        class="border-t border-gray-200 px-4 py-3 dark:border-gray-700"
        data-testid="torq-tree-preview-footer"
      >
        <slot
          name="preview-footer"
          :item="selectedItem"
        />
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.torq-tree-preview {
  /* Garantir que o preview fique acima de outros elementos */
  will-change: transform, opacity;
}
</style>
