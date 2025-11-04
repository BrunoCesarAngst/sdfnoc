<script setup lang="ts">
import { useTorqDateField, type UseTorqDateFieldProps } from '../composables/useTorqDateField';
import { useI18n } from '../i18n';


interface Props extends UseTorqDateFieldProps {
  locale?: string;
}


const props = withDefaults(defineProps<Props>(), {
  value: '',
  habilitado: false,
  somenteLeitura: false,
  label: '',
  visualizar: '',
  editar: '',
  obrigatorio: false,
  clearable: false,
  locale: 'pt-BR',
  showShortcuts: false,
});


const emit = defineEmits<{
  (e: 'update:modelValue', v: string): void;
  (e: 'input', v: string): void;
  (e: 'change', v: string): void;
  (e: 'alterouCampoRegras', v: string, atributo: unknown): void;
  (e: 'click', event?: MouseEvent): void;
  (e: 'clear', event?: MouseEvent): void;
}>();


const { t } = useI18n();


// lógica headless (gerenciamento de estado)
const state = useTorqDateField(props, (event: string, ...args: unknown[]) => {
  if (event === 'update:modelValue') emit('update:modelValue', args[0] as string);
  if (event === 'input') emit('input', args[0] as string);
  if (event === 'change') emit('change', args[0] as string);
  if (event === 'alterouCampoRegras') emit('alterouCampoRegras', args[0] as string, args[1]);
  if (event === 'click') emit('click', args[0] as MouseEvent | undefined);
  if (event === 'clear') emit('clear', args[0] as MouseEvent | undefined);
});
</script>

<template>
  <div v-if="state.visivel.value" class="w-full py-1">
    <label v-if="props.label" :for="state.id" class="block text-sm font-medium text-medium mb-1">
      {{ props.label }} <span v-if="props.obrigatorio" class="text-red-600">*</span>
    </label>

    <div class="relative">
      <input
        :id="state.id"
        type="text"
        :value="state.valorData.value"
        readonly
        :disabled="!state.editavel.value"
        :placeholder="state.placeholder.value"
        class="w-full border rounded-lg px-3 py-2 text-high focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 disabled:bg-elevated disabled:cursor-not-allowed"
        @click="state.abrirMenu"
      />

      <!-- Botão de atalhos (se showShortcuts) -->
      <button
        v-if="props.showShortcuts"
        type="button"
        class="absolute inset-y-0 right-10 flex items-center text-low hover:text-indigo-600 disabled:opacity-50"
        :disabled="!state.editavel.value"
        :aria-label="t('dateField.shortcuts')"
        @click.stop="state.toggleShortcutsMenu"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="2"
          stroke="currentColor"
          class="w-5 h-5"
          aria-hidden="true"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
          />
        </svg>
      </button>

      <!-- Botão de calendário -->
      <button
        type="button"
        :class="[
          'absolute inset-y-0 flex items-center pr-3 text-low hover:text-indigo-600 disabled:opacity-50',
          props.showShortcuts ? 'right-0' : 'right-0',
        ]"
        :disabled="!state.editavel.value"
        :aria-label="t('dateField.openCalendar')"
        @click.stop="state.toggleAdicionaDiasMenu"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="2"
          stroke="currentColor"
          class="w-5 h-5"
          aria-hidden="true"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2
                   2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      </button>

      <!-- Botão de limpar (se clearable) -->
      <button
        v-if="props.clearable && state.date.value && state.editavel.value"
        type="button"
        :class="[
          'absolute inset-y-0 flex items-center text-low hover:text-medium',
          props.showShortcuts ? 'right-20' : 'right-10',
        ]"
        :aria-label="t('common.clear')"
        @click.stop="state.clear"
      >
        ✕
      </button>

      <!-- Menu de atalhos -->
      <div
        v-if="state.shortcutsMenu.value"
        class="absolute right-0 z-50 mt-2 w-56 rounded-xl border border-base bg-base shadow-xl p-2"
      >
        <h3 class="text-xs font-semibold text-medium px-2 py-1 mb-1">
          {{ t('dateField.shortcuts') }}
        </h3>
        <button
          type="button"
          class="w-full text-left px-3 py-2 text-sm text-medium hover:bg-indigo-50 hover:text-indigo-700 rounded-lg transition-colors"
          @click="state.applyShortcut('today')"
        >
          {{ t('dateField.today') }}
        </button>
        <button
          type="button"
          class="w-full text-left px-3 py-2 text-sm text-medium hover:bg-indigo-50 hover:text-indigo-700 rounded-lg transition-colors"
          @click="state.applyShortcut('tomorrow')"
        >
          {{ t('dateField.tomorrow') }}
        </button>
        <button
          type="button"
          class="w-full text-left px-3 py-2 text-sm text-medium hover:bg-indigo-50 hover:text-indigo-700 rounded-lg transition-colors"
          @click="state.applyShortcut('yesterday')"
        >
          {{ t('dateField.yesterday') }}
        </button>
        <button
          type="button"
          class="w-full text-left px-3 py-2 text-sm text-medium hover:bg-indigo-50 hover:text-indigo-700 rounded-lg transition-colors"
          @click="state.applyShortcut('next-week')"
        >
          +7d ({{ t('dateField.nextWeek') }})
        </button>
        <button
          type="button"
          class="w-full text-left px-3 py-2 text-sm text-medium hover:bg-indigo-50 hover:text-indigo-700 rounded-lg transition-colors"
          @click="state.applyShortcut('next-month')"
        >
          +30d ({{ t('dateField.nextMonth') }})
        </button>
      </div>

      <!-- Menu de adição de dias -->
      <div
        v-if="state.adicionaDiasMenu.value"
        class="absolute right-0 z-50 mt-2 w-56 rounded-xl border border-base bg-base shadow-xl p-4"
      >
        <h3 class="text-sm font-semibold text-gray-800 mb-3">
          {{ t('dateField.addDays') }}
        </h3>
        <input
          v-model.number="state.diasParaAdicionar.value"
          type="number"
          min="0"
          class="w-full border rounded-lg px-2 py-1 text-sm text-high focus:ring-1 focus:ring-indigo-500"
          :placeholder="t('dateField.placeholder')"
        />
        <div class="flex justify-end mt-3 space-x-2">
          <button
            type="button"
            class="text-medium hover:text-high text-sm"
            @click="state.adicionaDiasMenu.value = false"
          >
            {{ t('common.cancel') }}
          </button>
          <button
            type="button"
            class="text-indigo-600 font-semibold text-sm hover:text-indigo-800"
            @click="state.adicionarDiasAData"
          >
            {{ t('common.ok') }}
          </button>
        </div>
      </div>

      <!-- Seletor de data -->
      <div
        v-if="state.menu.value"
        class="absolute z-40 mt-2 rounded-xl border border-base bg-base shadow-xl p-3"
      >
        <input
          v-model="state.date.value"
          type="date"
          :lang="state.locale.value"
          class="border rounded-lg px-2 py-1 text-high text-sm focus:ring-1 focus:ring-indigo-500"
          @change="state.onDateChange"
        />
      </div>
    </div>

    <p v-if="state.erro.value" class="text-xs text-red-600 mt-1">{{ state.erro.value }}</p>
  </div>
</template>


