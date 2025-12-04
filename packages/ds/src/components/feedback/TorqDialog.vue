<script setup lang="ts">
import { computed, ref, useSlots } from "vue";
import { useTorqDialog, type UseTorqDialogProps } from "@/composables/feedback/useTorqDialog";
import { useI18n } from "@/i18n";
import { generateId } from "@/utils/id-generator";
import { createEventMapper, type EmitFn } from "@/utils/event-mapper";
import { dialogRecipe } from "@/recipes/feedback/dialog";

defineOptions({
  name: "TorqDialog",
});

interface Props extends UseTorqDialogProps {
  height?: string | number;
  extraButton?: string | null;
  okText?: string;
  yesNo?: boolean;
  onlyOk?: boolean;
  onlyCancel?: boolean;
  disableButtons?: boolean;
  width?: string;
  html?: string;
  overlayOpacity?: number | string;
  showActions?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  title: "",
  persistent: false,
  height: undefined,
  extraButton: null,
  okText: "OK",
  yesNo: false,
  onlyOk: false,
  onlyCancel: false,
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

const state = useTorqDialog(props, createEventMapper(emit as EmitFn));

const slots = useSlots();

const dialogEl = ref<globalThis.HTMLDivElement | null>(null);
const titleId = generateId("torq-dialog-title");

// Classes CSS geradas pelo recipe (ponto único de verdade)
const recipe = computed(() => dialogRecipe());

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
      :class="recipe.overlay"
      :data-opacity="props.overlayOpacity || 0.46"
      @click="state.handleOverlayClick"
    ></div>

    <div
      v-show="props.modelValue"
      data-testid="torq-dialog-container"
      :class="recipe.container"
    >
      <div
        ref="dialogEl"
        data-testid="torq-dialog"
        :class="[
          recipe.dialog,
          {
            'torq-dialog-default-width': props.width === '500px',
            'torq-dialog-custom-width': props.width !== '500px',
          },
        ]"
        :style="{
          '--dialog-width': props.width,
          '--dialog-height': props.height,
        }"
        :data-width="props.width"
        :data-height="props.height"
        role="dialog"
        :aria-modal="true"
        :aria-labelledby="titleId"
        tabindex="-1"
      >
        <div :class="recipe.header">
          <svg
            class="text-primary-600 dark:text-primary-400 h-6 w-6 flex-shrink-0"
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
            :class="recipe.title"
          >
            {{ props.title }}
          </h2>
        </div>

        <div
          v-if="props.html"
          :class="recipe.content"
          v-html="props.html"
        ></div>

        <div
          data-testid="torq-dialog-content"
          :class="recipe.content"
        >
          <slot />
        </div>

        <div
          v-if="props.showActions && !slots.footer"
          :class="recipe.actions"
        >
          <div class="flex-grow"></div>

          <button
            v-if="props.extraButton"
            data-testid="torq-dialog-btn-extra"
            :class="recipe.buttonSecondary"
            :disabled="props.disableButtons"
            @click="emit('click:extra')"
          >
            {{ props.extraButton }}
          </button>

          <template v-if="props.yesNo">
            <button
              data-testid="torq-dialog-btn-nao"
              :class="recipe.buttonSecondary"
              :disabled="props.disableButtons"
              @click="handleNao"
            >
              {{ t("common.no") }}
            </button>
            <button
              data-testid="torq-dialog-btn-sim"
              :class="recipe.buttonPrimary"
              :disabled="props.disableButtons"
              @click="handleSim"
            >
              {{ t("common.yes") }}
            </button>
          </template>

          <template v-else>
            <button
              v-if="!props.onlyOk"
              data-testid="torq-dialog-btn-cancelar"
              :class="recipe.buttonPrimaryFull"
              :disabled="props.disableButtons"
              @click="state.close"
            >
              {{ t("common.cancel") }}
            </button>

            <button
              v-if="!props.onlyCancel"
              data-testid="torq-dialog-btn-ok"
              class="bg-primary-600 dark:bg-primary-500 hover:bg-primary-700 dark:hover:bg-primary-600 min-h-[44px] w-full rounded-lg px-5 py-3 text-sm font-medium text-white transition-all duration-200 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              :disabled="props.disableButtons"
              @click="handleOk"
            >
              {{ props.okText || t("common.ok") }}
            </button>
          </template>
        </div>

        <div
          v-if="slots.footer"
          :class="recipe.footer"
        >
          <slot name="footer" />
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
/* Overlay deve começar abaixo do header com espaçamento adicional */
.torq-dialog-overlay {
  top: calc(var(--size-header-height, 4rem) + 3rem);
  right: 0;
  bottom: 0;
  left: 0;
  opacity: 0.46;
  /* z-index: 9998 - abaixo do header (9999) */
}

.torq-dialog-overlay[data-opacity] {
  opacity: var(--dialog-opacity, 0.46);
}

/* Container do diálogo deve começar abaixo do header com espaçamento adicional */
.torq-dialog-container {
  top: calc(var(--size-header-height, 4rem) + 3rem);
  right: 0;
  bottom: 0;
  left: 0;
  /* z-index: 9998 - abaixo do header (9999) */
}

.torq-dialog {
  min-width: 280px;
  overflow-x: hidden;
}

.torq-dialog-default-width {
  width: min(500px, 90vw, calc(100vw - 2rem));
  max-width: none;
}

.torq-dialog-custom-width {
  max-width: 95vw;
}

.torq-dialog[data-width] {
  width: var(--dialog-width);
}

.torq-dialog[data-height] {
  height: var(--dialog-height);
  max-height: calc(100dvh - var(--size-header-height, 4rem) - 3rem);
  overflow-y: auto;
}

.torq-dialog-content {
  max-height: calc(60dvh - var(--size-header-height, 4rem) - 1rem);
}
</style>
