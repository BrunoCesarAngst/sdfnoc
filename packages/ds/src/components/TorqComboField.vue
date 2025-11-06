<script setup lang="ts">
import { ref, watch, nextTick, onMounted, onUnmounted } from "vue";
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
const dropdownStyle = ref<Record<string, string>>({});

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

// ==================== posicionamento do dropdown ====================

function updateDropdownPosition(): void {
  if (!inputRef.value) return;
  const rect = inputRef.value.getBoundingClientRect();
  const spaceBelow = window.innerHeight - rect.bottom;
  const spaceAbove = rect.top;
  const dropdownMaxHeight = 288; // max-h-72 = 18rem = 288px

  // decidir se abre para cima ou para baixo
  const openUpward = spaceBelow < dropdownMaxHeight && spaceAbove > spaceBelow;

  dropdownStyle.value = {
    position: "fixed",
    width: `${rect.width}px`,
    [openUpward ? "bottom" : "top"]: openUpward
      ? `${window.innerHeight - rect.top + 4}px`
      : `${rect.bottom + 4}px`,
    left: `${rect.left}px`,
  };
}

// observar abertura do menu para atualizar posição
onMounted(() => {
  // atualizar posição quando o menu abre
  watch(
    () => state.menuOpen.value,
    (isOpen) => {
      if (isOpen) {
        nextTick(() => updateDropdownPosition());
      }
    }
  );

  // atualizar posição ao rolar/redimensionar
  window.addEventListener("scroll", updateDropdownPosition, true);
  window.addEventListener("resize", updateDropdownPosition);
});

onUnmounted(() => {
  window.removeEventListener("scroll", updateDropdownPosition, true);
  window.removeEventListener("resize", updateDropdownPosition);
});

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
      class="block text-sm font-medium mb-1 text-fg"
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
            ? 'border-danger-600 ring-2 ring-danger-300'
            : 'border-gray-300 focus-within:border-primary-500 focus-within:ring-2 focus-within:ring-primary-300',
          state.isDisabled.value ? 'opacity-60 cursor-not-allowed' : '',
        ]"
        data-testid="torq-combofield-container"
      >
        <!-- prepend slot -->
        <div
          v-if="$slots.prepend"
          class="pl-3 flex items-center"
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
          class="flex-1 min-w-0 bg-transparent outline-none px-3 py-2 rounded-md placeholder:text-gray-400 text-gray-900"
          :placeholder="hint"
          :value="state.displayText.value"
          data-testid="torq-combofield-input"
          @input="state.handleSearchInput"
          @click="state.handleClick"
          @keydown="state.handleKeyDown"
          @blur="state.handleBlur"
        />

        <!-- Status indicators -->
        <div class="flex items-center pr-2 gap-1">
          <!-- Offline indicator -->
          <div
            v-if="!state.isOnline.value"
            class="text-warning-700 flex items-center"
            title="Modo offline"
            data-testid="torq-combofield-offline"
          >
            <div class="rotate-45">
              <TorqIcon icon="mdi:alert-circle" size="16" :aria-hidden="true" />
            </div>
          </div>

          <!-- Loading spinner -->
          <div
            v-if="state.isLoading.value"
            class="animate-spin"
            data-testid="torq-combofield-loading"
          >
            <svg class="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24">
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
            class="rounded-md p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
            data-testid="torq-combofield-clear"
            aria-label="Limpar"
            @mousedown.prevent
            @click="state.handleClear"
          >
            <TorqIcon icon="mdi:close" size="16" :aria-hidden="true" />
          </button>

          <!-- Dropdown arrow -->
          <div
            class="text-gray-400 transition-transform"
            :class="{ 'rotate-180': state.menuOpen.value }"
          >
            <TorqIcon icon="mdi:chevron-down" size="16" :aria-hidden="true" />
          </div>
        </div>

        <!-- append slot -->
        <div
          v-if="$slots.append"
          class="pr-3 flex items-center"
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
          :style="dropdownStyle"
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
                'px-3 py-2 cursor-pointer flex items-center justify-between transition-colors',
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
              <span v-else class="text-sm flex-1" data-testid="torq-combofield-option-text">
                {{ getItemDisplay(item) }}
              </span>

              <!-- Selected checkmark -->
              <TorqIcon
                v-if="isSelected(item)"
                icon="mdi:check"
                size="16"
                class="text-primary-600 ml-2 flex-shrink-0"
                aria-hidden="true"
              />
            </li>

            <!-- Empty state -->
            <li
              v-if="!state.isLoading.value && state.filteredItems.value.length === 0"
              class="px-3 py-2 text-sm text-gray-500 text-center"
              data-testid="torq-combofield-no-results"
            >
              <slot name="no-results">
                {{ noResultsText }}
              </slot>
            </li>

            <!-- Loading state -->
            <li
              v-if="state.isLoading.value"
              class="px-3 py-2 text-sm text-gray-500 text-center"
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
        class="text-xs text-danger-600 flex items-start gap-1"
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
