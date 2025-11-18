<script setup lang="ts">
import { ref } from "vue";
import { useTorqComboField, type UseTorqComboFieldProps } from "../composables/useTorqComboField";
import TorqIcon from "./TorqIcon.vue";

defineOptions({
  name: "TorqComboField",
});

type AnyObj = Record<string, unknown>;

export interface TorqComboFieldProps extends UseTorqComboFieldProps<AnyObj> {
  dense?: boolean;
  outlined?: boolean;
  solo?: boolean;
  flat?: boolean;
  rounded?: boolean;
  noResultsText?: string;
}

const props = withDefaults(defineProps<TorqComboFieldProps>(), {
  habilitado: false,
  readonly: false,
  label: "",
  visualizar: "",
  editar: "",
  clearable: false,
  persistentHint: false,
  mostraCodigo: false,
  obrigatorio: false,
  dense: false,
  outlined: false,
  solo: false,
  flat: false,
  rounded: false,
  itemText: "nome",
  noResultsText: "Sem resultados",
  searchDebounce: 300,
  cacheTimeout: 300000, // 5 minutos
  returnObject: true,
});

const emit = defineEmits<{
  (e: "update:modelValue", v: AnyObj | null): void;
  (e: "change", v: AnyObj | null): void;
  (e: "input", v: AnyObj | null): void;
  (e: "alterouCampoRegras", v: AnyObj | null, atributo: unknown): void;
  (e: "click", event?: MouseEvent): void;
  (e: "remote-error", error: Error): void;
  (e: "remote-success", items: AnyObj[]): void;
}>();

// refs
const inputRef = ref<HTMLInputElement>();

// lógica headless (gerenciamento de estado)
const state = useTorqComboField(props, (event: string, ...args: unknown[]) => {
  if (event === "update:modelValue") emit("update:modelValue", args[0] as AnyObj | null);
  if (event === "change") emit("change", args[0] as AnyObj | null);
  if (event === "input") emit("input", args[0] as AnyObj | null);
  if (event === "alterouCampoRegras") emit("alterouCampoRegras", args[0] as AnyObj | null, args[1]);
  if (event === "click") emit("click", args[0] as MouseEvent | undefined);
  if (event === "remote-error") emit("remote-error", args[0] as Error);
  if (event === "remote-success") emit("remote-success", args[0] as AnyObj[]);
});

// ==================== helpers ====================

function getItemKey(item: AnyObj, index: number): string | number {
  if (props.itemValue && item[props.itemValue]) {
    return String(item[props.itemValue]);
  }
  return index;
}

function getItemDisplay(item: AnyObj): string {
  const textKey = props.itemText || "nome";
  const codeKey = "codigo";
  if (props.mostraCodigo && item[codeKey]) {
    return `${item[codeKey]} - ${item[textKey]}`;
  }
  return String(item[textKey] || "");
}

function isSelected(item: AnyObj): boolean {
  if (!state.selectedItem.value) return false;
  const selected = state.selectedItem.value as AnyObj;
  // comparar por itemValue se definido
  if (props.itemValue) {
    return item[props.itemValue] === selected[props.itemValue];
  }
  // comparar o objeto completo
  return JSON.stringify(item) === JSON.stringify(selected);
}

// Posicionamento do dropdown agora é feito via CSS
// A função foi removida pois não usamos mais estilos inline

// ==================== expose ====================

defineExpose({
  validate: state.validate,
  clearCache: state.clearCache,
  focus: () => inputRef.value?.focus(),
  blur: () => inputRef.value?.blur(),
});
</script>
<template>
  <div
    v-if="state.visible.value"
    class="w-full"
    :class="dense ? 'py-0' : 'py-1'"
    data-testid="torq-combofield-wrapper"
  >
    <label
      v-if="label"
      :for="state.id"
      class="text-fg mb-1 block text-sm font-medium"
      data-testid="torq-combofield-label"
    >
      {{ label }}
      <span
        v-if="state.isRequired.value"
        class="text-danger-600"
        data-testid="torq-combofield-required"
      >
        *
      </span>
    </label>

    <div class="relative">
      <!-- Campo -->
      <div
        class="flex items-center rounded-md border bg-white transition-colors"
        :class="[
          state.error.value
            ? 'border-danger-600 ring-danger-300 ring-2'
            : 'focus-within:border-primary-500 focus-within:ring-primary-300 border-gray-300 focus-within:ring-2',
          state.isDisabled.value ? 'cursor-not-allowed opacity-60' : '',
        ]"
        data-testid="torq-combofield-container"
      >
        <!-- prepend slot -->
        <div
          v-if="$slots.prepend"
          class="flex items-center pl-3"
          data-testid="torq-combofield-prepend"
        >
          <slot name="prepend" />
        </div>

        <!-- input -->
        <input
          :id="state.id"
          ref="inputRef"
          type="text"
          autocomplete="off"
          :readonly="state.isReadonly.value"
          :disabled="state.isDisabled.value"
          :aria-invalid="state.error.value ? 'true' : 'false'"
          :aria-expanded="state.menuOpen.value"
          :aria-controls="`${state.id}-listbox`"
          :aria-activedescendant="
            state.menuOpen.value ? `${state.id}-option-${state.highlightedIndex.value}` : undefined
          "
          role="combobox"
          class="min-w-0 flex-1 rounded-md bg-transparent px-3 py-2 text-gray-900 outline-none placeholder:text-gray-400"
          :placeholder="hint"
          :value="state.displayText.value"
          data-testid="torq-combofield-input"
          @input="state.handleSearchInput"
          @click="state.handleClick"
          @keydown="state.handleKeyDown"
          @blur="state.handleBlur"
        />

        <!-- Status indicators -->
        <div class="flex items-center gap-1 pr-2">
          <!-- Offline indicator -->
          <div
            v-if="!state.isOnline.value"
            class="text-warning-700 flex items-center"
            title="Modo offline"
            data-testid="torq-combofield-offline"
          >
            <div class="rotate-45">
              <TorqIcon
                icon="mdi:alert-circle"
                size="16"
                :aria-hidden="true"
              />
            </div>
          </div>

          <!-- Loading spinner -->
          <div
            v-if="state.isLoading.value"
            class="animate-spin"
            data-testid="torq-combofield-loading"
          >
            <svg
              class="h-4 w-4 text-gray-500"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                class="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                stroke-width="4"
              />
              <path
                class="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              />
            </svg>
          </div>

          <!-- Clear button -->
          <button
            v-if="
              clearable &&
              state.selectedItem.value &&
              !state.isReadonly.value &&
              !state.isDisabled.value
            "
            type="button"
            class="rounded-md p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
            data-testid="torq-combofield-clear"
            aria-label="Limpar"
            @mousedown.prevent
            @click="state.handleClear"
          >
            <TorqIcon
              icon="mdi:close"
              size="16"
              :aria-hidden="true"
            />
          </button>

          <!-- Dropdown arrow -->
          <div
            class="text-gray-400 transition-transform"
            :class="{ 'rotate-180': state.menuOpen.value }"
          >
            <TorqIcon
              icon="mdi:chevron-down"
              size="16"
              :aria-hidden="true"
            />
          </div>
        </div>

        <!-- append slot -->
        <div
          v-if="$slots.append"
          class="flex items-center pr-3"
          data-testid="torq-combofield-append"
        >
          <slot name="append" />
        </div>
      </div>

      <!-- Dropdown Menu -->
      <Teleport to="body">
        <div
          v-show="state.menuOpen.value"
          class="fixed z-50 mt-1 max-h-72 overflow-auto rounded-md border border-gray-300 bg-white shadow-lg"
          data-testid="torq-combofield-dropdown"
          @mousedown.prevent
        >
          <ul
            :id="`${state.id}-listbox`"
            role="listbox"
            :aria-labelledby="state.id"
            class="py-1"
            data-testid="torq-combofield-listbox"
          >
            <!-- Items -->
            <li
              v-for="(item, idx) in state.filteredItems.value"
              :id="`${state.id}-option-${idx}`"
              :key="getItemKey(item, idx)"
              role="option"
              :aria-selected="isSelected(item)"
              :class="[
                'flex cursor-pointer items-center justify-between px-3 py-2 transition-colors',
                state.highlightedIndex.value === idx
                  ? 'bg-primary-100 text-gray-900'
                  : 'text-gray-900',
                isSelected(item) ? 'bg-primary-200' : 'hover:bg-gray-100',
              ]"
              data-testid="torq-combofield-option"
              :data-highlighted="state.highlightedIndex.value === idx"
              @mouseenter="state.highlightedIndex.value = idx"
              @mouseleave="state.highlightedIndex.value = -1"
              @click="state.selectItem(item)"
            >
              <!-- Custom item slot -->
              <slot
                v-if="$slots.item"
                name="item"
                :item="item"
                :index="idx"
                :highlighted="state.highlightedIndex.value === idx"
                :selected="isSelected(item)"
              />

              <!-- Default item rendering -->
              <span
                v-else
                class="flex-1 text-sm"
                data-testid="torq-combofield-option-text"
              >
                {{ getItemDisplay(item) }}
              </span>

              <!-- Selected checkmark -->
              <TorqIcon
                v-if="isSelected(item)"
                icon="mdi:check"
                size="16"
                class="text-primary-600 ml-2 flex-shrink-0"
                :aria-hidden="true"
              />
            </li>

            <!-- Empty state -->
            <li
              v-if="!state.isLoading.value && state.filteredItems.value.length === 0"
              class="px-3 py-2 text-center text-sm text-gray-500"
              data-testid="torq-combofield-no-results"
            >
              <slot name="no-results">
                {{ noResultsText }}
              </slot>
            </li>

            <!-- Loading state -->
            <li
              v-if="state.isLoading.value"
              class="px-3 py-2 text-center text-sm text-gray-500"
              data-testid="torq-combofield-loading-state"
            >
              <slot name="loading"> Carregando... </slot>
            </li>
          </ul>
        </div>
      </Teleport>
    </div>

    <!-- Messages -->
    <div class="mt-1">
      <!-- Hint -->
      <p
        v-if="persistentHint && hint && !state.error.value"
        class="text-xs text-gray-500"
        data-testid="torq-combofield-hint"
      >
        {{ hint }}
      </p>

      <!-- Error -->
      <p
        v-if="state.error.value"
        class="text-danger-600 flex items-start gap-1 text-xs"
        data-testid="torq-combofield-error"
      >
        <TorqIcon
          icon="mdi:alert-circle"
          size="14"
          class="mt-0.5 flex-shrink-0"
          :aria-hidden="true"
        />
        <span>{{ state.error.value }}</span>
      </p>
    </div>
  </div>
</template>
