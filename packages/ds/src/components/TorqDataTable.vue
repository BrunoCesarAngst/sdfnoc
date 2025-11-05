<script setup lang="ts">
import { useTorqDataTable, type UseTorqDataTableProps } from "../composables/useTorqDataTable";

defineOptions({ name: "TorqDataTable" });

interface Props extends UseTorqDataTableProps {
  height?: number;
  rowHeight?: number;
  itemKey?: string;
  selectable?: boolean;
  loading?: boolean;
  hideToolbar?: boolean;
  hideSearch?: boolean;
  hideColumnSelector?: boolean;
  hideFooter?: boolean;
  page?: number;
  itemsPerPage?: number;
  totalItems?: number;
  serverSide?: boolean;
  hidePagination?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  height: 600,
  rowHeight: 40,
  itemKey: "id",
  selectable: false,
  loading: false,
  hideToolbar: false,
  hideSearch: false,
  hideColumnSelector: false,
  hideFooter: false,
  page: 1,
  itemsPerPage: 50,
  totalItems: 0,
  serverSide: false,
  hidePagination: false,
});

const emit = defineEmits<{
  (e: "select", rows: readonly unknown[]): void;
  (e: "sort", column: string, order: "asc" | "desc"): void;
  (e: "edit", row: unknown, column: string, value: unknown): void;
  (e: "update:page", page: number): void;
  (e: "update:itemsPerPage", itemsPerPage: number): void;
  (e: "paginate", page: number, itemsPerPage: number): void;
  (e: "filter", filters: Record<string, unknown>): void;
  (e: "row-dblclick", row: unknown): void;
}>();

const state = useTorqDataTable(props, (event: string, ...args: unknown[]) => {
  if (event === "select") emit("select", args[0] as readonly unknown[]);
  if (event === "sort") emit("sort", args[0] as string, args[1] as "asc" | "desc");
  if (event === "edit") emit("edit", args[0], args[1] as string, args[2]);
  if (event === "update:page") emit("update:page", args[0] as number);
  if (event === "update:itemsPerPage") emit("update:itemsPerPage", args[0] as number);
  if (event === "paginate") emit("paginate", args[0] as number, args[1] as number);
  if (event === "filter") emit("filter", args[0] as Record<string, unknown>);
});
</script>

<template>
  <div
    class="torq-datatable"
    data-testid="torq-datatable"
    :data-loading="loading ? 'true' : undefined"
  >
    <div
      v-if="!hideToolbar"
      class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3 border-b border-border bg-bg-secondary transition-colors"
    >
      <div class="flex flex-1 items-center gap-2 sm:gap-3 min-w-0">
        <div v-if="!hideSearch" class="relative flex-1 min-w-0 sm:max-w-xs">
          <input
            v-model="state.searchQuery.value"
            type="text"
            placeholder="Buscar..."
            class="w-full pl-9 pr-3 py-2 text-sm border border-border bg-bg text-fg rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-600 transition-colors placeholder:text-fg-tertiary"
            data-testid="torq-datatable-search"
            aria-label="Buscar na tabela"
          />
          <svg
            class="absolute left-3 top-2.5 w-4 h-4 text-fg-tertiary pointer-events-none"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        <div class="hidden sm:block">
          <slot name="toolbar-left" />
        </div>
      </div>
      <div class="flex items-center gap-2 flex-shrink-0">
        <div class="block sm:hidden">
          <slot name="toolbar-left" />
        </div>
        <slot name="toolbar-right" />
        <button
          v-if="!hideColumnSelector"
          class="px-2 sm:px-3 py-2 text-sm text-fg-secondary hover:bg-bg-tertiary rounded-lg transition-colors flex-shrink-0"
          data-testid="torq-datatable-column-selector"
          aria-label="Selecionar colunas visíveis"
          :aria-expanded="state.showColumnSelector.value"
          type="button"
          @click="state.showColumnSelector.value = !state.showColumnSelector.value"
        >
          <svg
            class="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9 4h6m-6 0a2 2 0 11-4 0m4 0a2 2 0 014 0m-6 8h6m-6 0a2 2 0 11-4 0m4 0a2 2 0 014 0m-6 8h6m-6 0a2 2 0 11-4 0m4 0a2 2 0 014 0"
            />
          </svg>
        </button>
      </div>
    </div>

    <div
      v-if="state.showColumnSelector.value"
      class="fixed sm:absolute right-2 sm:right-4 top-20 sm:top-auto z-50 w-[calc(100vw-1rem)] sm:w-64 max-w-sm bg-bg border border-border rounded-lg shadow-xl p-3 transition-colors"
      data-testid="torq-datatable-column-selector-panel"
    >
      <h3 class="text-sm font-semibold mb-2 text-fg">Colunas Visíveis</h3>
      <div class="space-y-2 max-h-64 overflow-y-auto">
        <label
          v-for="col in props.columns"
          :key="col.key"
          class="flex items-center gap-2 text-sm cursor-pointer hover:bg-bg-secondary p-2 rounded text-fg transition-colors"
        >
          <input
            type="checkbox"
            :checked="state.isColumnVisible(col.key)"
            class="rounded border-border text-primary-600 focus:ring-2 focus:ring-primary-500 bg-bg transition-colors"
            @change="state.toggleColumn(col.key)"
          />
          <span>{{ col.label }}</span>
        </label>
      </div>
    </div>

    <div
      :ref="(el) => (state.containerRef.value = el as HTMLElement)"
      class="relative overflow-x-auto border-x border-border bg-bg transition-colors"
      :style="{ height: `${height}px`, minHeight: '300px' }"
      data-testid="torq-datatable-container"
      tabindex="0"
      role="region"
      aria-label="Conteúdo da tabela"
      @scroll="state.handleScroll"
    >
      <table class="w-full min-w-full table-fixed sm:table-auto">
        <thead
          class="bg-bg-secondary sticky top-0 z-10 border-b border-border transition-colors"
          data-testid="torq-datatable-header"
        >
          <tr>
            <th
              v-if="selectable"
              class="w-10 sm:w-12 px-2 sm:px-4 py-2 sm:py-3 text-left"
              data-testid="torq-datatable-checkbox-header"
            >
              <input
                type="checkbox"
                :checked="state.isAllSelected.value"
                class="rounded border-border text-primary-600 focus:ring-primary-500 bg-bg transition-colors w-4 h-4"
                aria-label="Selecionar todas as linhas"
                @change="state.toggleSelectAll"
              />
            </th>
            <th
              v-for="col in state.visibleColumns.value"
              :key="col.key"
              :style="{ width: col.width, minWidth: col.width }"
              :class="[
                'px-2 sm:px-4 py-2 sm:py-3 text-left text-xs font-semibold text-fg-secondary uppercase tracking-wider transition-colors whitespace-nowrap',
                col.sortable ? 'cursor-pointer hover:bg-bg-tertiary' : '',
                col.fixed
                  ? col.fixed === 'left'
                    ? 'sticky left-0 z-20 bg-bg-secondary'
                    : 'sticky right-0 z-20 bg-bg-secondary'
                  : '',
              ]"
              :aria-sort="
                col.sortable
                  ? state.sortBy.value === col.key
                    ? state.sortOrder.value === 'asc'
                      ? 'ascending'
                      : 'descending'
                    : 'none'
                  : undefined
              "
              :data-testid="`torq-datatable-header-${col.key}`"
              @click="col.sortable ? state.handleSort(col.key) : null"
            >
              <div class="flex items-center gap-1 sm:gap-2">
                <span class="truncate">{{ col.label }}</span>
                <svg
                  v-if="col.sortable && state.sortBy.value === col.key"
                  class="w-3 h-3 sm:w-4 sm:h-4 text-primary-600 flex-shrink-0"
                  :class="state.sortOrder.value === 'asc' ? 'rotate-180' : ''"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </th>
          </tr>
        </thead>

        <tbody data-testid="torq-datatable-body" class="relative">
          <!-- Espaçador antes das linhas visíveis (virtualização) -->
          <tr v-if="state.offsetBefore.value > 0" class="pointer-events-none" aria-hidden="true">
            <td
              :colspan="state.visibleColumns.value.length + (selectable ? 1 : 0)"
              :style="{
                height: `${state.offsetBefore.value}px`,
                padding: 0,
                margin: 0,
                lineHeight: 0,
              }"
              class="p-0 m-0"
            ></td>
          </tr>

          <!-- Linhas visíveis renderizadas -->
          <tr
            v-for="(row, rowIndex) in state.visibleRows.value"
            :key="`row-${state.startIndex.value + rowIndex}-${state.getRowKey(row, state.startIndex.value + rowIndex)}`"
            :class="[
              // Aplica borda inferior em todas as linhas exceto a última da tabela completa
              state.startIndex.value + rowIndex < state.filteredData.value.length - 1
                ? 'border-b border-border'
                : '',
              'transition-colors',
              state.selectedRows.value.has(state.getRowKey(row, state.startIndex.value + rowIndex))
                ? 'bg-primary-50 dark:bg-primary-950/30'
                : 'hover:bg-bg-secondary',
              state.editingCell.value?.rowKey ===
              state.getRowKey(row, state.startIndex.value + rowIndex)
                ? 'bg-warning-50 dark:bg-warning-950/30'
                : '',
            ]"
            :data-testid="`torq-datatable-row-${state.startIndex.value + rowIndex}`"
            @dblclick="$emit('row-dblclick', row)"
          >
            <td v-if="selectable" class="w-10 sm:w-12 px-2 sm:px-4 py-2">
              <input
                type="checkbox"
                :checked="
                  state.selectedRows.value.has(
                    state.getRowKey(row, state.startIndex.value + rowIndex)
                  )
                "
                class="rounded border-border text-primary-600 focus:ring-primary-500 bg-bg transition-colors w-4 h-4"
                :data-testid="`torq-datatable-checkbox-${state.startIndex.value + rowIndex}`"
                :aria-label="`Selecionar linha ${state.startIndex.value + rowIndex + 1}`"
                @change="state.toggleRow(row)"
              />
            </td>

            <td
              v-for="col in state.visibleColumns.value"
              :key="col.key"
              :class="[
                'px-2 sm:px-4 py-2 text-xs sm:text-sm text-fg transition-colors',
                col.fixed
                  ? col.fixed === 'left'
                    ? 'sticky left-0 z-10 bg-bg'
                    : 'sticky right-0 z-10 bg-bg'
                  : '',
              ]"
              :data-testid="`torq-datatable-cell-${state.startIndex.value + rowIndex}-${col.key}`"
              @dblclick="
                col.editable
                  ? state.startEdit(row, col.key, state.startIndex.value + rowIndex)
                  : null
              "
            >
              <input
                v-if="
                  state.editingCell.value?.rowKey ===
                    state.getRowKey(row, state.startIndex.value + rowIndex) &&
                  state.editingCell.value?.colKey === col.key
                "
                :value="state.editValue.value"
                class="w-full px-2 py-1 border border-primary-500 rounded focus:outline-none focus:ring-2 focus:ring-primary-500 bg-bg text-fg transition-colors"
                data-testid="torq-datatable-edit-input"
                @input="state.editValue.value = ($event.target as HTMLInputElement).value"
                @blur="state.saveEdit"
                @keydown.enter="state.saveEdit"
                @keydown.esc="state.cancelEdit"
              />
              <slot
                v-else
                :name="`cell-${col.key}`"
                :row="row"
                :value="(row as any)[col.key]"
                :column="col"
              >
                {{ col.format ? col.format((row as any)[col.key]) : (row as any)[col.key] }}
              </slot>
            </td>
          </tr>

          <!-- Espaçador depois das linhas visíveis (virtualização) -->
          <tr v-if="state.offsetAfter.value > 0" class="pointer-events-none" aria-hidden="true">
            <td
              :colspan="state.visibleColumns.value.length + (selectable ? 1 : 0)"
              :style="{
                height: `${state.offsetAfter.value}px`,
                padding: 0,
                margin: 0,
                lineHeight: 0,
              }"
              class="p-0 m-0"
            ></td>
          </tr>

          <tr v-if="state.filteredData.value.length === 0 && !loading">
            <td
              :colspan="state.visibleColumns.value.length + (selectable ? 1 : 0)"
              class="px-4 py-8 text-center text-fg-tertiary"
            >
              <p class="text-sm">Nenhum dado disponível</p>
            </td>
          </tr>

          <tr v-if="loading">
            <td
              :colspan="state.visibleColumns.value.length + (selectable ? 1 : 0)"
              class="px-4 py-8 text-center"
            >
              <svg
                class="animate-spin h-8 w-8 text-primary mx-auto"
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
                ></circle>
                <path
                  class="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div
      v-if="!hideFooter"
      class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3 border-x border-b border-t border-border bg-bg-secondary transition-colors"
    >
      <div class="text-xs sm:text-sm text-fg-secondary order-2 sm:order-1">
        <span v-if="selectable && state.selectedRows.value.size > 0">
          <span class="hidden sm:inline"
            >{{ state.selectedRows.value.size }} de
            {{ state.filteredData.value.length }} selecionados</span
          >
          <span class="sm:hidden"
            >{{ state.selectedRows.value.size }}/{{ state.filteredData.value.length }}</span
          >
        </span>
        <span v-else>
          {{ state.filteredData.value.length }} <span class="hidden sm:inline">itens</span>
        </span>
      </div>

      <div
        v-if="!hidePagination"
        class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 order-1 sm:order-2"
        data-testid="torq-datatable-pagination"
      >
        <div class="flex items-center gap-2 text-xs sm:text-sm">
          <label for="items-per-page" class="text-fg-secondary hidden sm:inline"
            >Itens por página:</label
          >
          <label for="items-per-page" class="text-fg-secondary sm:hidden">Por página:</label>
          <select
            id="items-per-page"
            :value="state.currentItemsPerPage.value"
            class="px-2 py-1 text-xs sm:text-sm border border-border rounded-lg bg-bg text-fg focus:ring-2 focus:ring-primary-500 focus:border-primary-600 transition-colors"
            data-testid="torq-datatable-items-per-page"
            @change="state.changeItemsPerPage(parseInt(($event.target as HTMLSelectElement).value))"
          >
            <option v-for="option in [10, 25, 50, 100]" :key="option" :value="option">
              {{ option }}
            </option>
          </select>
        </div>
        <div class="hidden sm:block text-sm text-fg-secondary">
          {{ state.paginationInfo.value }}
        </div>
        <div class="flex items-center gap-1 justify-center sm:justify-start">
          <button
            :disabled="state.currentPage.value === 1"
            class="px-2 sm:px-2 py-1.5 text-xs sm:text-sm text-fg-secondary hover:bg-bg-tertiary rounded disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex-shrink-0"
            data-testid="torq-datatable-first-page"
            aria-label="Primeira página"
            type="button"
            @click="state.goToFirstPage"
          >
            <span class="hidden sm:inline">««</span>
            <span class="sm:hidden">⏮</span>
          </button>
          <button
            :disabled="state.currentPage.value === 1"
            class="px-2 sm:px-2 py-1.5 text-xs sm:text-sm text-fg-secondary hover:bg-bg-tertiary rounded disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex-shrink-0"
            data-testid="torq-datatable-prev-page"
            aria-label="Página anterior"
            type="button"
            @click="state.goToPreviousPage"
          >
            <span class="hidden sm:inline">«</span>
            <span class="sm:hidden">◀</span>
          </button>
          <div class="px-2 py-1 text-xs sm:text-sm text-fg font-medium min-w-[3rem] text-center">
            {{ state.currentPage.value }}/{{ state.totalPages.value }}
          </div>
          <button
            :disabled="state.currentPage.value === state.totalPages.value"
            class="px-2 sm:px-2 py-1.5 text-xs sm:text-sm text-fg-secondary hover:bg-bg-tertiary rounded disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex-shrink-0"
            data-testid="torq-datatable-next-page"
            aria-label="Próxima página"
            type="button"
            @click="state.goToNextPage"
          >
            <span class="hidden sm:inline">»</span>
            <span class="sm:hidden">▶</span>
          </button>
          <button
            :disabled="state.currentPage.value === state.totalPages.value"
            class="px-2 sm:px-2 py-1.5 text-xs sm:text-sm text-fg-secondary hover:bg-bg-tertiary rounded disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex-shrink-0"
            data-testid="torq-datatable-last-page"
            aria-label="Última página"
            type="button"
            @click="state.goToLastPage"
          >
            <span class="hidden sm:inline">»»</span>
            <span class="sm:hidden">⏭</span>
          </button>
        </div>
      </div>
      <slot name="footer" />
    </div>
  </div>
</template>
