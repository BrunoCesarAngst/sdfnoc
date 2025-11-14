<script setup lang="ts">
import { computed, ref } from "vue";
import { useTorqDialog, type UseTorqDialogProps } from "../composables/useTorqDialog";
import { useI18n } from "../i18n";

defineOptions({
  name: "TorqDialog",
});

interface Props extends UseTorqDialogProps {
  height?: string | number;
  botaoExtra?: string | null;
  textoOk?: string;
  simNao?: boolean;
  somenteOk?: boolean;
  somenteCancelar?: boolean;
  disableButtons?: boolean;
  width?: string;
  html?: string;
  overlayOpacity?: number | string;
  showActions?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  titulo: "",
  persistent: false,
  height: undefined,
  botaoExtra: null,
  textoOk: "OK",
  simNao: false,
  somenteOk: false,
  somenteCancelar: false,
  disableButtons: false,
  width: "500px",
  html: "",
  overlayOpacity: 0.46,
  teleportTo: "body",
  showActions: true,
});

const emit = defineEmits<{
  (e: "update:modelValue", v: boolean): void;
  (e: "click:cancelar"): void;
  (e: "click:sim", v: true): void;
  (e: "click:nao", v: false): void;
  (e: "click:ok"): void;
  (e: "click:extra"): void;
  (e: "close"): void;
}>();

const { t } = useI18n();

const state = useTorqDialog(props, (event: string, ...args: unknown[]) => {
  if (event === "update:modelValue") emit("update:modelValue", args[0] as boolean);
  if (event === "close") emit("close");
});

const dialogEl = ref<globalThis.HTMLDivElement | null>(null);
const titleId = `torq-dialog-title-${Math.random().toString(36).slice(2)}`;

const dialogStyle = computed(() => {
  const h =
    props.height != null
      ? typeof props.height === "number"
        ? `${props.height}px`
        : props.height
      : undefined;

  // Usar largura fluida com clamp() se for o padrão, caso contrário usar o valor fornecido
  const defaultWidth = "500px";
  const isDefaultWidth = props.width === defaultWidth;
  const width = isDefaultWidth
    ? "min(500px, 90vw, calc(100vw - 2rem))"
    : props.width;

  return {
    width,
    maxWidth: isDefaultWidth ? "none" : "95vw",
    minWidth: "280px", // Suporte para telas muito pequenas
    overflowX: "hidden",
    ...(h
      ? {
          height: h,
          maxHeight: "90dvh", // Usar dvh para mobile (fallback para 90vh)
          overflowY: "auto"
        }
      : {}),
  } as Record<string, string>;
});

function handleSim(): void {
  emit("click:sim", true);
  state.close();
}

function handleNao(): void {
  emit("click:nao", false);
  state.close();
}

function handleOk(): void {
  emit("click:ok");
  state.close();
}
</script>

<template>
  <Teleport to="body">
    <div
      v-show="props.modelValue"
      data-testid="torq-dialog-overlay"
      class="fixed inset-0 z-40 bg-black"
      :style="{ opacity: props.overlayOpacity || 0.46 }"
      @click="state.handleOverlayClick"
    ></div>

    <div
      v-show="props.modelValue"
      data-testid="torq-dialog-container"
      class="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto"
    >
      <div
        ref="dialogEl"
        data-testid="torq-dialog"
        class="w-full bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-800 outline-none my-4 sm:my-8 animate-in fade-in zoom-in-95 duration-200"
        :style="dialogStyle"
        role="dialog"
        :aria-modal="true"
        :aria-labelledby="titleId"
        tabindex="-1"
      >
        <div
          class="flex items-center gap-3 sm:gap-4 px-4 sm:px-6 py-3 sm:py-4 bg-gray-50 dark:bg-gray-800 rounded-t-2xl w-full border-b border-gray-200 dark:border-gray-700"
        >
          <svg
            class="h-6 w-6 text-primary-600 dark:text-primary-400 flex-shrink-0"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M11 11V17M11 7H11.01M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10Z"
            />
          </svg>
          <h2
            :id="titleId"
            data-testid="torq-dialog-title"
            class="text-fluid-lg sm:text-fluid-xl font-semibold text-gray-900 dark:text-gray-100 flex-1"
          >
            {{ props.titulo }}
          </h2>
        </div>

        <div
          v-if="props.html"
          class="px-4 sm:px-6 py-4 sm:py-5 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300"
          v-html="props.html"
        ></div>

        <div
          data-testid="torq-dialog-content"
          class="px-4 sm:px-6 py-4 sm:py-5 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 overflow-y-auto"
          style="max-height: 60dvh;"
        >
          <slot />
        </div>

        <div
          v-if="props.showActions && !$slots.footer"
          class="flex flex-col-reverse sm:flex-row items-stretch sm:items-center gap-3 px-4 sm:px-6 py-3 sm:py-4 bg-gray-50 dark:bg-gray-800 rounded-b-2xl w-full border-t border-gray-200 dark:border-gray-700"
        >
          <div class="flex-grow"></div>

          <button
            v-if="props.botaoExtra"
            data-testid="torq-dialog-btn-extra"
            class="px-5 py-3 text-sm font-medium text-gray-900 dark:text-gray-100 rounded-lg border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 hover:border-gray-400 dark:hover:border-gray-500 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 min-h-[44px]"
            :disabled="props.disableButtons"
            @click="emit('click:extra')"
          >
            {{ props.botaoExtra }}
          </button>

          <template v-if="props.simNao">
            <button
              data-testid="torq-dialog-btn-nao"
              class="px-5 py-3 text-sm font-medium text-gray-900 dark:text-gray-100 rounded-lg border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 hover:border-gray-400 dark:hover:border-gray-500 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 min-h-[44px]"
              :disabled="props.disableButtons"
              @click="handleNao"
            >
              {{ t("common.no") }}
            </button>
            <button
              data-testid="torq-dialog-btn-sim"
              class="px-5 py-3 text-sm font-medium rounded-lg bg-primary-600 dark:bg-primary-500 text-white hover:bg-primary-700 dark:hover:bg-primary-600 hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 min-h-[44px]"
              :disabled="props.disableButtons"
              @click="handleSim"
            >
              {{ t("common.yes") }}
            </button>
          </template>

          <template v-else>
            <button
              v-if="!props.somenteOk"
              data-testid="torq-dialog-btn-cancelar"
              class="px-5 py-3 text-sm font-medium text-gray-900 dark:text-gray-100 rounded-lg border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 hover:border-gray-400 dark:hover:border-gray-500 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 min-h-[44px] w-full sm:w-auto"
              :disabled="props.disableButtons"
              @click="state.close"
            >
              {{ t("common.cancel") }}
            </button>

            <button
              v-if="!props.somenteCancelar"
              data-testid="torq-dialog-btn-ok"
              class="px-5 py-3 text-sm font-medium rounded-lg bg-primary-600 dark:bg-primary-500 text-white hover:bg-primary-700 dark:hover:bg-primary-600 hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 min-h-[44px] w-full sm:w-auto"
              :disabled="props.disableButtons"
              @click="handleOk"
            >
              {{ props.textoOk || t("common.ok") }}
            </button>
          </template>
        </div>

        <div
          v-if="$slots.footer"
          class="px-4 sm:px-6 py-3 sm:py-4 bg-gray-50 dark:bg-gray-800 rounded-b-2xl w-full border-t border-gray-200 dark:border-gray-700"
        >
          <slot name="footer" />
        </div>
      </div>
    </div>
  </Teleport>
</template>
