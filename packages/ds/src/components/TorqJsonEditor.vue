<script setup lang="ts">
import { computed } from "vue";
import {
  useTorqJsonEditor,
  type UseTorqJsonEditorEmits,
  type UseTorqJsonEditorProps,
} from "../composables/useTorqJsonEditor";
import TorqBtn from "./TorqBtn.vue";
import TorqCard from "./TorqCard.vue";
import TorqChip from "./TorqChip.vue";
import TorqIcon from "./TorqIcon.vue";
import TorqToolbar from "./TorqToolbar.vue";

defineOptions({
  name: "TorqJsonEditor",
});

interface Props extends UseTorqJsonEditorProps {
  label?: string;
  hint?: string;
  height?: number | string;
  placeholder?: string;
  lineNumbers?: boolean;
  wrapLines?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  label: undefined,
  hint: undefined,
  modelValue: undefined,
  value: undefined,
  indent: 2,
  autoValidate: true,
  validateDebounce: 250,
  height: 280,
  placeholder: "Cole ou escreva um JSON válido",
  lineNumbers: true,
  wrapLines: false,
});

type TorqJsonEditorEmit = UseTorqJsonEditorEmits & {
  (e: "blur", event: FocusEvent): void;
  (e: "focus", event: FocusEvent): void;
};

const emit = defineEmits<TorqJsonEditorEmit>();

const state = useTorqJsonEditor(props, emit);

const model = computed({
  get: () => state.internalValue.value,
  set: (value: string) => {
    state.handleInput(value);
  },
});

const editorHeight = computed(() => {
  if (typeof props.height === "number") {
    return `${props.height}px`;
  }
  return props.height;
});

const lines = computed(() => {
  if (!props.lineNumbers) return [] as string[];
  const content = state.internalValue.value || "";
  const lineArray = content.split(/\r?\n/);
  if (!lineArray.length) return [""];
  return lineArray;
});

const statusConfig = computed(() => {
  switch (state.status.value) {
    case "valid":
      return {
        label: "JSON válido",
        variant: "success" as const,
        icon: "mdi:check-circle",
      };
    case "invalid":
      return {
        label: state.error.value || "JSON inválido",
        variant: "danger" as const,
        icon: "mdi:alert-circle",
      };
    default:
      return {
        label: "JSON vazio",
        variant: "info" as const,
        icon: "mdi:information" as const,
      };
  }
});

const canEdit = computed(() => !state.isReadonly.value && !state.isDisabled.value);
const canReset = computed(() => state.isDirty.value && canEdit.value);
const canFormat = computed(() => state.status.value === "valid" && canEdit.value);
const canCopy = computed(() => !!state.internalValue.value.trim());

function handleFormat(): void {
  state.format();
}

async function handleCopy(): Promise<void> {
  await state.copy();
}

function handleReset(): void {
  state.reset();
}

function handleBlur(event: FocusEvent): void {
  emit("blur", event);
  if (props.autoValidate) {
    state.validate();
  }
}

function handleFocus(event: FocusEvent): void {
  emit("focus", event);
}

const textareaClasses = computed(() => {
  const base = [
    "block",
    "w-full",
    "resize-none",
    "bg-bg",
    "text-sm",
    "text-fg",
    "leading-6",
    "font-mono",
    "outline-none",
    "focus:outline-none",
    "focus:ring-0",
    props.wrapLines ? "whitespace-pre-wrap" : "whitespace-pre",
  ];

  if (state.isReadonly.value || state.isDisabled.value) {
    base.push("bg-bg-secondary", "text-fg-secondary", "cursor-not-allowed");
  }

  return base.join(" ");
});

const lineNumberClasses = computed(() => {
  return [
    "hidden",
    "md:flex",
    "flex-col",
    "items-end",
    "px-3",
    "py-3",
    "w-14",
    "select-none",
    "text-xs",
    "text-fg-tertiary",
    "border-r",
    "border-border",
    "bg-bg-secondary",
  ].join(" ");
});

const editorWrapperClasses = computed(() => {
  const classes = [
    "relative",
    "flex",
    "border",
    "border-border",
    "rounded-xl",
    "overflow-hidden",
    "bg-surface",
  ];

  if (state.error.value) {
    classes.push("ring-2", "ring-danger-300", "border-danger-400");
  } else {
    classes.push("focus-within:ring-2", "focus-within:ring-primary-300");
  }

  return classes.join(" ");
});

const infoLabel = computed(() => {
  return `${state.lineCount.value} linha${state.lineCount.value === 1 ? "" : "s"} • ${state.characterCount.value} caractere${state.characterCount.value === 1 ? "" : "s"}`;
});

defineExpose({
  validate: state.validate,
  format: state.format,
  reset: state.reset,
  copy: state.copy,
  setError: state.setError,
  clearError: state.clearError,
});
</script>

<template>
  <TorqCard class="p-0">
    <TorqToolbar
      :title="label || 'JSON'"
      :dense="true"
      variant="flat"
      :bordered="false"
    >
      <template #title>
        <div class="flex flex-col">
          <span class="text-fg text-sm font-semibold">{{ label || "JSON" }}</span>
          <span
            v-if="hint"
            class="text-fg-secondary text-xs"
            >{{ hint }}</span>
        </div>
      </template>

      <template #actions>
        <div class="flex items-center gap-2">
          <TorqBtn
            size="sm"
            variant="ghost"
            :disabled="!canFormat"
            @click="handleFormat"
          >
            <TorqIcon
              icon="mdi:code-json"
              size="16"
              class="mr-1"
            />
            Formatar
          </TorqBtn>
          <TorqBtn
            size="sm"
            variant="ghost"
            :disabled="!canCopy"
            @click="handleCopy"
          >
            <TorqIcon
              icon="mdi:content-copy"
              size="16"
              class="mr-1"
            />
            Copiar
          </TorqBtn>
          <TorqBtn
            size="sm"
            variant="ghost"
            :disabled="!canReset"
            @click="handleReset"
          >
            <TorqIcon
              icon="mdi:history"
              size="16"
              class="mr-1"
            />
            Resetar
          </TorqBtn>
          <slot name="actions" />
        </div>
      </template>
    </TorqToolbar>

    <div class="space-y-3 p-4">
      <div
        :class="editorWrapperClasses"
        :aria-invalid="state.status.value === 'invalid'"
        data-testid="torq-json-editor-wrapper"
      >
        <div
          v-if="props.lineNumbers"
          :class="lineNumberClasses"
          :data-height="editorHeight"
          class="torq-json-editor-linenumbers"
          data-testid="torq-json-editor-linenumbers"
        >
          <span
            v-for="(_, index) in lines"
            :key="index"
            >{{ index + 1 }}</span>
        </div>

        <textarea
          :id="state.id"
          v-model="model"
          class="torq-json-editor-textarea min-h-[160px] flex-1 p-3 md:p-4"
          :class="textareaClasses"
          :data-height="editorHeight"
          :placeholder="placeholder"
          :readonly="state.isReadonly.value"
          :disabled="state.isDisabled.value"
          spellcheck="false"
          data-testid="torq-json-editor-input"
          @blur="handleBlur"
          @focus="handleFocus"
        />
      </div>

      <div class="flex flex-wrap items-center justify-between gap-3">
        <TorqChip
          :variant="statusConfig.variant"
          :label="statusConfig.label"
          size="sm"
        >
          <TorqIcon
            :icon="statusConfig.icon"
            size="14"
          />
          <span class="ml-1 text-xs">{{ statusConfig.label }}</span>
        </TorqChip>

        <div class="text-fg-secondary flex items-center gap-2 text-xs">
          <span>{{ infoLabel }}</span>
          <slot name="info" />
        </div>
      </div>

      <div
        v-if="state.error.value"
        class="text-danger-600 text-xs"
        data-testid="torq-json-editor-error"
      >
        {{ state.error.value }}
      </div>

      <slot />
    </div>
  </TorqCard>
</template>

<style scoped>
.torq-json-editor-linenumbers[data-height] {
  height: attr(data-height);
}

.torq-json-editor-textarea[data-height] {
  height: attr(data-height);
}
</style>
