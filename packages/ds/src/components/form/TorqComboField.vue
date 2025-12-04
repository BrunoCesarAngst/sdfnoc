<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch, useSlots } from "vue";
import {
  useTorqComboField,
  type UseTorqComboFieldProps,
} from "@/composables/form/useTorqComboField";
import TorqIcon from "@/components/base/TorqIcon.vue";
import TorqChip from "@/components/utility/TorqChip.vue";
import TorqSkeletonText from "@/components/skeleton/TorqSkeletonText.vue";
import { createEventMapper, type EmitFn } from "@/utils/event-mapper";
import { formFieldRecipe } from "@/recipes/form/form-field";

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
  habilitado: true,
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
  (e: "update:modelValue", v: AnyObj | null | AnyObj[]): void;
  (e: "change", v: AnyObj | null | AnyObj[]): void;
  (e: "input", v: AnyObj | null | AnyObj[]): void;
  (e: "alterouCampoRegras", v: AnyObj | null, atributo: unknown): void;
  (e: "click", event?: MouseEvent): void;
  (e: "remote-error", error: Error): void;
  (e: "remote-success", items: AnyObj[]): void;
  (e: "search", query: string): void;
  (e: "select", item: AnyObj | null): void;
  (e: "open"): void;
  (e: "close"): void;
  (e: "create", value: string): void;
  (e: "remove-chip", item: AnyObj): void;
  /** Estados controlados para stateless */
  (e: "update:search-query", v: string): void;
  (e: "update:menu-open", v: boolean): void;
  (e: "update:highlighted-index", v: number): void;
  (e: "update:error", v: string): void;
  (e: "update:visible", v: boolean): void;
  (e: "update:editable", v: boolean): void;
  (e: "update:is-loading", v: boolean): void;
  (e: "update:is-online", v: boolean): void;
  (e: "update:remote-items", v: AnyObj[]): void;
}>();

// ===== estados controlados (stateless pattern) =====
const searchQuery = ref("");
const menuOpen = ref(false);
const highlightedIndex = ref(-1);
const error = ref("");
const visible = ref(true);
const editable = ref(true);
const isLoading = ref(false);
const isOnline = ref(true);
const remoteItems = ref<AnyObj[]>([]);

// refs
const inputRef = ref<HTMLInputElement | undefined>();
const containerRef = ref<HTMLDivElement | undefined>();
const dropdownRef = ref<HTMLDivElement | undefined>();
const slots = useSlots();

// lógica headless (gerenciamento de estado)
const state = useTorqComboField(
  {
    ...props,
    searchQuery: searchQuery.value,
    menuOpen: menuOpen.value,
    highlightedIndex: highlightedIndex.value,
    error: error.value,
    visible: visible.value,
    editable: editable.value,
    isLoading: isLoading.value,
    isOnline: isOnline.value,
    remoteItems: remoteItems.value,
    onUpdateSearchQuery: (v) => {
      searchQuery.value = v;
      emit("update:search-query", v);
    },
    onUpdateMenuOpen: (v) => {
      menuOpen.value = v;
      emit("update:menu-open", v);
    },
    onUpdateHighlightedIndex: (v) => {
      highlightedIndex.value = v;
      emit("update:highlighted-index", v);
    },
    onUpdateError: (v) => {
      error.value = v;
      emit("update:error", v);
    },
    onUpdateVisible: (v) => {
      visible.value = v;
      emit("update:visible", v);
    },
    onUpdateEditable: (v) => {
      editable.value = v;
      emit("update:editable", v);
    },
    onUpdateIsLoading: (v) => {
      isLoading.value = v;
      emit("update:is-loading", v);
    },
    onUpdateIsOnline: (v) => {
      isOnline.value = v;
      emit("update:is-online", v);
    },
    onUpdateRemoteItems: (v) => {
      remoteItems.value = v;
      emit("update:remote-items", v);
    },
  },
  createEventMapper(emit as EmitFn),
);

// Classes CSS geradas pelo recipe (ponto único de verdade)
const containerClasses = computed(() =>
  formFieldRecipe(
    !!state.error.value,
    state.isDisabled.value,
    props.dense,
    props.rounded,
  ).container.join(" "),
);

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
  // Usar função do composable se disponível (múltipla seleção)
  if (state.isItemSelected) {
    return state.isItemSelected(item);
  }

  // Fallback para seleção única
  if (!state.selectedItem.value) return false;

  // Se returnObject é false, o selectedItem pode ser um valor primitivo
  if (!props.returnObject && props.itemValue) {
    const selectedValue = state.selectedItem.value;
    const itemValue = item[props.itemValue];
    return itemValue === selectedValue;
  }

  // Se returnObject é true, o selectedItem é um objeto
  const selected = state.selectedItem.value as AnyObj;

  // Se o selected não é um objeto válido, retorna false
  if (!selected || typeof selected !== "object") {
    return false;
  }

  // comparar por itemValue se definido
  if (props.itemValue) {
    const selectedValue = selected[props.itemValue];
    const itemValue = item[props.itemValue];
    return itemValue === selectedValue && itemValue !== undefined;
  }

  // comparar o objeto completo (usando itemValue como fallback se disponível)
  // Primeiro tenta comparar por ID se ambos tiverem
  if (item.id !== undefined && selected.id !== undefined) {
    return item.id === selected.id;
  }

  // Se não tem ID, compara o objeto completo
  return JSON.stringify(item) === JSON.stringify(selected);
}

// ==================== posicionamento do dropdown ====================

const dropdownPosition = ref({ top: 0, left: 0, width: 0 });

function updateDropdownPosition(): void {
  if (!containerRef.value) return;

  const containerRect = containerRef.value.getBoundingClientRect();

  // Com position: fixed, usamos coordenadas do viewport (sem scroll)
  const left = containerRect.left;
  const width = Math.max(containerRect.width, 200); // Mínimo de 200px

  // Verificar se há espaço suficiente abaixo, se não, posicionar acima
  const viewportHeight = window.innerHeight;
  const viewportWidth = window.innerWidth;
  const estimatedDropdownHeight = 288; // max-h-72 = 288px
  const spaceBelow = viewportHeight - containerRect.bottom;
  const spaceAbove = containerRect.top;

  let top: number;
  let positionAbove = false;

  // Se não há espaço abaixo e há mais espaço acima, posicionar acima
  if (spaceBelow < estimatedDropdownHeight && spaceAbove > spaceBelow) {
    positionAbove = true;
  }

  // Após calcular, verificar altura real se o dropdown já foi renderizado
  if (dropdownRef.value) {
    const actualHeight = dropdownRef.value.offsetHeight;
    if (actualHeight > 0) {
      // Recalcular com altura real
      const realSpaceBelow = viewportHeight - containerRect.bottom;
      const realSpaceAbove = containerRect.top;

      if (realSpaceBelow < actualHeight && realSpaceAbove > realSpaceBelow) {
        positionAbove = true;
        top = containerRect.top - actualHeight; // Colado acima, sem espaçamento
      } else {
        positionAbove = false;
        top = containerRect.bottom; // Colado abaixo, sem espaçamento
      }
    } else {
      // Usar estimativa
      if (positionAbove) {
        top = containerRect.top - estimatedDropdownHeight; // Colado acima
      } else {
        top = containerRect.bottom; // Colado abaixo
      }
    }
  } else {
    // Usar estimativa
    if (positionAbove) {
      top = containerRect.top - estimatedDropdownHeight; // Colado acima
    } else {
      top = containerRect.bottom; // Colado abaixo
    }
  }

  // Ajustar se o dropdown sair da tela à direita
  const adjustedLeft = Math.min(left, viewportWidth - width);

  // Ajustar se o dropdown sair da tela à esquerda
  const finalLeft = Math.max(0, adjustedLeft);

  // Garantir que não saia do topo da tela
  const finalTop = Math.max(0, top);

  dropdownPosition.value = {
    top: finalTop,
    left: finalLeft,
    width,
  };
}

// Atualizar posição quando o menu abre
watch(
  () => state.menuOpen.value,
  async (isOpen) => {
    if (isOpen) {
      // Aguardar múltiplos ticks para garantir que o DOM foi atualizado
      await nextTick();
      await nextTick();
      updateDropdownPosition();

      // Atualizar novamente após um pequeno delay para garantir altura correta
      setTimeout(() => {
        if (state.menuOpen.value) {
          updateDropdownPosition();
        }
      }, 10);
    }
  },
);

// Atualizar posição em scroll e resize
let resizeObserver: ResizeObserver | null = null;
let scrollListener: (() => void) | null = null;
let resizeListener: (() => void) | null = null;

// Computed para estilo do dropdown
const dropdownStyle = computed(() => {
  const style: Record<string, string> = {
    top: `${dropdownPosition.value.top}px`,
    left: `${dropdownPosition.value.left}px`,
    width: `${dropdownPosition.value.width}px`,
  };

  // Garantir que não saia da tela à direita
  if (dropdownPosition.value.left + dropdownPosition.value.width > window.innerWidth) {
    style.left = `${Math.max(0, window.innerWidth - dropdownPosition.value.width)}px`;
  }

  return style;
});

onMounted(() => {
  // Listener para scroll
  scrollListener = () => {
    if (state.menuOpen.value) {
      updateDropdownPosition();
    }
  };
  window.addEventListener("scroll", scrollListener, true);
  document.addEventListener("scroll", scrollListener, true);

  // Listener para resize
  resizeListener = () => {
    if (state.menuOpen.value) {
      updateDropdownPosition();
    }
  };
  window.addEventListener("resize", resizeListener);

  // Observer para mudanças no container (usar nextTick para garantir que está disponível)
  nextTick(() => {
    if (containerRef.value) {
      resizeObserver = new ResizeObserver(() => {
        if (state.menuOpen.value) {
          updateDropdownPosition();
        }
      });
      resizeObserver.observe(containerRef.value);
    }
  });
});

onBeforeUnmount(() => {
  if (scrollListener) {
    window.removeEventListener("scroll", scrollListener, true);
    document.removeEventListener("scroll", scrollListener, true);
  }
  if (resizeListener) {
    window.removeEventListener("resize", resizeListener);
  }
  if (resizeObserver) {
    resizeObserver.disconnect();
  }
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
    :class="props.dense ? 'py-0' : 'py-1'"
    data-testid="torq-combofield-wrapper"
  >
    <label
      v-if="props.label"
      :for="state.id"
      class="text-fg mb-1 block text-sm font-medium"
      data-testid="torq-combofield-label"
    >
      {{ props.label }}
      <span
        v-if="state.isRequired.value"
        class="text-danger-600"
        data-testid="torq-combofield-required"
      >
        *
      </span>
    </label>

    <div
      ref="containerRef"
      class="relative"
    >
      <!-- Campo -->
      <div
        :class="[
          containerClasses,
          'transition-all duration-200',
          state.menuOpen.value ? 'ring-primary-500 ring-2 ring-offset-0' : '',
          !state.isDisabled.value && !state.isReadonly.value
            ? 'focus-within:ring-primary-500 focus-within:ring-2 focus-within:ring-offset-0 hover:border-gray-400'
            : '',
        ]"
        data-testid="torq-combofield-container"
      >
        <!-- prepend slot -->
        <div
          v-if="slots.prepend"
          class="flex items-center pl-3"
          data-testid="torq-combofield-prepend"
        >
          <slot name="prepend" />
        </div>

        <!-- Chips (múltipla seleção) -->
        <div
          v-if="props.multiple && state.selectedItems.value.length > 0"
          class="flex flex-wrap items-center gap-1 px-2 py-1"
          data-testid="torq-combofield-chips"
        >
          <TorqChip
            v-for="(selectedItem, idx) in state.selectedItems.value"
            :key="getItemKey(selectedItem, idx)"
            :label="getItemDisplay(selectedItem)"
            variant="primary"
            size="sm"
            closable
            class="max-w-[200px]"
            @close="state.removeChip(selectedItem)"
          />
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
          class="focus:ring-primary-500 min-w-0 flex-1 rounded-md bg-transparent px-3 py-2 text-gray-900 outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-offset-0"
          :placeholder="props.hint"
          :value="state.inputValue.value"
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
              props.clearable &&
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
          v-if="slots.append"
          class="flex items-center pr-3"
          data-testid="torq-combofield-append"
        >
          <slot name="append" />
        </div>
      </div>

      <!-- Dropdown Menu -->
      <Teleport to="body">
        <div
          v-if="state.menuOpen.value"
          ref="dropdownRef"
          class="fixed z-[9999] max-h-72 min-w-[200px] overflow-auto rounded-md border border-gray-300 bg-white shadow-lg dark:border-gray-700 dark:bg-gray-800"
          :style="dropdownStyle"
          data-testid="torq-combofield-dropdown"
          @mousedown.prevent
        >
          <!-- eslint-disable vue/no-unused-refs -->
          <ul
            :id="`${state.id}-listbox`"
            ref="state.listboxRef"
            role="listbox"
            :aria-labelledby="state.id"
            class="py-1"
            data-testid="torq-combofield-listbox"
          >
            <!-- Items agrupados -->
            <template v-if="props.groupBy && state.groupedItems.value.length > 0">
              <template
                v-for="(group, groupIdx) in state.groupedItems.value"
                :key="group.group"
              >
                <!-- Group header -->
                <li
                  class="sticky top-0 z-10 bg-gray-50 px-3 py-2 text-xs font-semibold tracking-wider text-gray-500 uppercase dark:bg-gray-900 dark:text-gray-400"
                  role="separator"
                >
                  {{ group.group }}
                </li>
                <!-- Group items -->
                <li
                  v-for="(item, itemIdx) in group.items"
                  :id="`${state.id}-option-${groupIdx}-${itemIdx}`"
                  :key="getItemKey(item, itemIdx)"
                  role="option"
                  :aria-selected="isSelected(item)"
                  :class="[
                    'flex cursor-pointer items-center justify-between px-3 py-2 transition-all duration-150',
                    state.highlightedIndex.value === itemIdx
                      ? 'bg-primary-100 dark:bg-primary-900 ring-primary-500 text-gray-900 ring-2 ring-inset dark:text-gray-100'
                      : 'text-gray-900 dark:text-gray-100',
                    isSelected(item)
                      ? 'bg-primary-50 dark:bg-primary-950 font-medium'
                      : 'hover:bg-gray-100 dark:hover:bg-gray-800',
                  ]"
                  data-testid="torq-combofield-option"
                  :data-highlighted="state.highlightedIndex.value === itemIdx"
                  @mouseenter="state.highlightedIndex.value = itemIdx"
                  @mouseleave="state.highlightedIndex.value = -1"
                  @click="state.selectItem(item)"
                >
                  <slot
                    v-if="slots.item"
                    name="item"
                    :item="item"
                    :index="itemIdx"
                    :highlighted="state.highlightedIndex.value === itemIdx"
                    :selected="isSelected(item)"
                  />
                  <span
                    v-else
                    class="flex-1 text-sm"
                    data-testid="torq-combofield-option-text"
                  >
                    <template
                      v-for="(part, partIdx) in state.getHighlightedText(getItemDisplay(item))"
                      :key="`part-${itemIdx}-${partIdx}`"
                    >
                      <mark
                        v-if="part.highlight"
                        class="rounded bg-yellow-200 px-0.5 font-semibold text-gray-900 dark:bg-yellow-800 dark:text-gray-100"
                      >
                        {{ part.text }}
                      </mark>
                      <span v-else>{{ part.text }}</span>
                    </template>
                  </span>
                  <TorqIcon
                    v-if="isSelected(item)"
                    icon="mdi:check"
                    size="16"
                    class="text-primary-600 ml-2 flex-shrink-0"
                    :aria-hidden="true"
                  />
                </li>
              </template>
            </template>

            <!-- Items não agrupados -->
            <template v-else>
              <li
                v-for="(item, idx) in state.filteredItems.value"
                :id="`${state.id}-option-${idx}`"
                :key="getItemKey(item, idx)"
                role="option"
                :aria-selected="isSelected(item)"
                :class="[
                  'flex cursor-pointer items-center justify-between px-3 py-2 transition-all duration-150',
                  state.highlightedIndex.value === idx
                    ? 'bg-primary-100 dark:bg-primary-900 ring-primary-500 text-gray-900 ring-2 ring-inset dark:text-gray-100'
                    : 'text-gray-900 dark:text-gray-100',
                  isSelected(item)
                    ? 'bg-primary-50 dark:bg-primary-950 font-medium'
                    : 'hover:bg-gray-100 dark:hover:bg-gray-800',
                ]"
                data-testid="torq-combofield-option"
                :data-highlighted="state.highlightedIndex.value === idx"
                @mouseenter="state.highlightedIndex.value = idx"
                @mouseleave="state.highlightedIndex.value = -1"
                @click="state.selectItem(item)"
              >
                <!-- Custom item slot -->
                <slot
                  v-if="slots.item"
                  name="item"
                  :item="item"
                  :index="idx"
                  :highlighted="state.highlightedIndex.value === idx"
                  :selected="isSelected(item)"
                />

                <!-- Default item rendering com highlight -->
                <span
                  v-else
                  class="flex-1 text-sm"
                  data-testid="torq-combofield-option-text"
                >
                  <template
                    v-for="(part, partIdx) in state.getHighlightedText(getItemDisplay(item))"
                    :key="`part-${idx}-${partIdx}`"
                  >
                    <mark
                      v-if="part.highlight"
                      class="rounded bg-yellow-200 px-0.5 font-semibold text-gray-900 dark:bg-yellow-800 dark:text-gray-100"
                    >
                      {{ part.text }}
                    </mark>
                    <span v-else>{{ part.text }}</span>
                  </template>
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
            </template>

            <!-- Opção de criar novo item -->
            <li
              v-if="state.canCreate.value"
              :id="`${state.id}-option-create`"
              role="option"
              :class="[
                'flex cursor-pointer items-center gap-2 px-3 py-2 transition-all duration-150',
                state.highlightedIndex.value === state.filteredItems.value.length
                  ? 'bg-primary-100 dark:bg-primary-900 ring-primary-500 text-gray-900 ring-2 ring-inset dark:text-gray-100'
                  : 'text-gray-900 hover:bg-gray-100 dark:text-gray-100 dark:hover:bg-gray-800',
              ]"
              data-testid="torq-combofield-create-option"
              @mouseenter="state.highlightedIndex.value = state.filteredItems.value.length"
              @click="state.createItem(state.searchQuery.value)"
            >
              <TorqIcon
                icon="mdi:plus-circle"
                size="20"
                class="text-primary-600 dark:text-primary-400"
              />
              <span class="flex-1 text-sm font-medium">
                {{ state.createLabel.value }}
              </span>
              <span class="text-xs text-gray-500 dark:text-gray-400"> Ctrl+Enter </span>
            </li>

            <!-- Empty state -->
            <li
              v-if="
                !state.isLoading.value &&
                state.filteredItems.value.length === 0 &&
                !state.canCreate.value
              "
              class="px-3 py-4 text-center text-sm text-gray-500 dark:text-gray-400"
              data-testid="torq-combofield-no-results"
            >
              <slot name="no-results">
                <div class="flex flex-col items-center gap-2">
                  <TorqIcon
                    icon="mdi:magnify"
                    size="24"
                    class="text-gray-400 dark:text-gray-500"
                  />
                  <p class="font-medium">{{ props.noResultsText }}</p>
                  <p
                    v-if="state.searchQuery.value.trim()"
                    class="text-xs text-gray-400 dark:text-gray-500"
                  >
                    Tente buscar com termos diferentes
                  </p>
                </div>
              </slot>
            </li>

            <!-- Loading state -->
            <li
              v-if="state.isLoading.value"
              class="px-3 py-2"
              data-testid="torq-combofield-loading-state"
            >
              <slot name="loading">
                <TorqSkeletonText :lines="3" />
              </slot>
            </li>
          </ul>
          <!-- eslint-enable vue/no-unused-refs -->
        </div>
      </Teleport>
    </div>

    <!-- Messages -->
    <div class="mt-1">
      <!-- Hint -->
      <p
        v-if="props.persistentHint && props.hint && !state.error.value"
        class="text-xs text-gray-500"
        data-testid="torq-combofield-hint"
      >
        {{ props.hint }}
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
