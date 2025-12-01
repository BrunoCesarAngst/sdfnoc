<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { TorqAlert } from "@torq/ds";
import TorqDialogWrapper from "./TorqDialogWrapper.vue";
import { TorqCheckbox, TorqInput } from "@/components";

export interface TorqTableOption {
  id: number | string;
  codigo: string | number;
  nome: string;
  referencia?: string | null;
}

export interface TorqTableResult {
  tabelaId: number | string;
  nome: string;
  codigo: string | number;
  referencia?: string | null;
  comentario?: string;
  comentado: boolean;
  label: string;
}

const props = withDefaults(
  defineProps<{
    modelValue: boolean;
    tabelas: TorqTableOption[];
    parentLabel?: string | null;
    editing?: boolean;
    initialValue?: Partial<TorqTableResult>;
  }>(),
  {
    parentLabel: null,
    editing: false,
    initialValue: () => ({}),
  },
);

const emit = defineEmits<{
  "update:modelValue": [value: boolean];
  submit: [payload: TorqTableResult];
  cancel: [];
}>();

const busca = ref("");
const selecionadoId = ref(
  props.initialValue?.tabelaId ?? (props.tabelas.length ? props.tabelas[0].id : ""),
);
const comentario = ref(props.initialValue?.comentario ?? "");
const comentado = ref(props.initialValue?.comentado ?? false);
const erro = ref<string | null>(null);

watch(
  () => props.modelValue,
  (aberto) => {
    if (!aberto) return;
    selecionadoId.value =
      props.initialValue?.tabelaId ?? (props.tabelas.length ? props.tabelas[0].id : "");
    comentario.value = props.initialValue?.comentario ?? "";
    comentado.value = props.initialValue?.comentado ?? false;
    busca.value = "";
    erro.value = null;
  },
  { immediate: true },
);

const tabelasFiltradas = computed(() => {
  const termo = busca.value.trim().toLowerCase();
  if (!termo) return props.tabelas;
  return props.tabelas.filter((tbl) => {
    return [tbl.nome, String(tbl.codigo), tbl.referencia ?? ""]
      .join(" ")
      .toLowerCase()
      .includes(termo);
  });
});

const selecionado = computed(
  () => props.tabelas.find((tbl) => tbl.id === selecionadoId.value) ?? null,
);

function selecionarTabela(id: number | string) {
  selecionadoId.value = id;
  erro.value = null;
}

function fechar(value: boolean) {
  emit("update:modelValue", value);
  if (!value) {
    emit("cancel");
  }
}

function confirmar() {
  if (!selecionado.value) {
    erro.value = "Escolha uma tabela antes de confirmar.";
    return;
  }
  const payload: TorqTableResult = {
    tabelaId: selecionado.value.id,
    nome: selecionado.value.nome,
    codigo: selecionado.value.codigo,
    referencia: selecionado.value.referencia,
    comentario: comentario.value.trim() || undefined,
    comentado: comentado.value,
    label: `Aplicar tabela ${selecionado.value.nome}`,
  };
  emit("submit", payload);
  emit("update:modelValue", false);
}
</script>

<template>
  <TorqDialogWrapper
    :model-value="modelValue"
    :title="editing ? 'Editar tabela' : 'Selecionar tabela'"
    confirm-label="Confirmar"
    cancel-label="Cancelar"
    :loading="false"
    @update:model-value="fechar"
    @confirm="confirmar"
    @cancel="fechar(false)"
  >
    <div class="space-y-4">
      <TorqAlert
        v-if="parentLabel"
        variant="info"
        class="text-sm"
      >
        Inserindo como filho de <strong>{{ parentLabel }}</strong>
      </TorqAlert>

      <TorqInput
        v-model="busca"
        label="Buscar tabela"
        placeholder="Código, nome ou referência"
      />

      <div
        class="border-border bg-surface-subtle -mx-2 max-h-64 overflow-auto rounded-2xl border px-2 py-2"
      >
        <p
          v-if="!tabelasFiltradas.length"
          class="text-fg-secondary px-3 py-6 text-sm"
        >
          Nenhuma tabela encontrada para o filtro informado.
        </p>
        <ul
          v-else
          class="space-y-2"
        >
          <li
            v-for="tabela in tabelasFiltradas"
            :key="tabela.id"
          >
            <button
              type="button"
              class="w-full rounded-2xl border px-4 py-3 text-left transition"
              :class="
                selecionadoId === tabela.id
                  ? 'border-primary-400 bg-primary-50 text-primary-900 shadow-sm'
                  : 'border-border bg-surface-base hover:border-primary-200 hover:bg-primary-25'
              "
              @click="selecionarTabela(tabela.id)"
            >
              <div class="flex items-center justify-between text-sm font-semibold">
                <span>{{ tabela.nome }}</span>
                <span class="text-fg-secondary text-xs">#{{ tabela.codigo }}</span>
              </div>
              <p
                v-if="tabela.referencia"
                class="text-fg-secondary mt-1 text-xs"
              >
                Referência: {{ tabela.referencia }}
              </p>
            </button>
          </li>
        </ul>
      </div>

      <TorqAlert
        v-if="erro"
        variant="error"
      >
        {{ erro }}
      </TorqAlert>

      <TorqInput
        v-model="comentario"
        label="Comentário"
        placeholder="Observações adicionais (opcional)"
      />

      <TorqCheckbox
        v-model="comentado"
        label="Marcar instrução como comentada"
      />
    </div>
  </TorqDialogWrapper>
</template>
