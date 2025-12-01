<script setup lang="ts">
import { computed, reactive, ref, watch } from "vue";
import {
  TorqAlert,
  TorqCheckbox,
  TorqComboField as TorqSelect,
  TorqTextField as TorqInput,
  TorqBtn,
} from "@torq/ds";
import TorqDialogWrapper from "./TorqDialogWrapper.vue";

export interface TorqStatesAttributeOption {
  id: number | string;
  nome: string;
}

export interface TorqStatesOperatorOption {
  id: string;
  nome: string;
}

export interface TorqStatesResult {
  atributoId: number | string;
  atributoNome: string;
  operador: string;
  valores: string[];
  comentario?: string;
  comentado: boolean;
}

const props = withDefaults(
  defineProps<{
    modelValue: boolean;
    atributos: TorqStatesAttributeOption[];
    operadores?: TorqStatesOperatorOption[];
    parentLabel?: string | null;
    editing?: boolean;
    initialValue?: Partial<TorqStatesResult>;
  }>(),
  {
    operadores: () => [
      { id: "=", nome: "Igual (=)" },
      { id: "+", nome: "Adicionar (+)" },
    ],
    parentLabel: null,
    editing: false,
    initialValue: () => ({}),
  },
);

const emit = defineEmits<{
  "update:modelValue": [value: boolean];
  submit: [payload: TorqStatesResult];
  cancel: [];
}>();

const form = reactive({
  atributoId: props.initialValue?.atributoId ?? props.atributos[0]?.id ?? "",
  operador: props.initialValue?.operador ?? props.operadores[0]?.id ?? "=",
  comentario: props.initialValue?.comentario ?? "",
  comentado: props.initialValue?.comentado ?? false,
});

const chips = ref<string[]>(props.initialValue?.valores ?? []);
const novoChip = ref("");

const atributoSelecionado = computed(
  () => props.atributos.find((attr) => attr.id === form.atributoId) ?? null,
);

const podeConfirmar = computed(() => {
  return Boolean(form.atributoId) && chips.value.length > 0;
});

watch(
  () => props.modelValue,
  (aberto) => {
    if (!aberto) return;
    form.atributoId = props.initialValue?.atributoId ?? props.atributos[0]?.id ?? "";
    form.operador = props.initialValue?.operador ?? props.operadores[0]?.id ?? "=";
    form.comentario = props.initialValue?.comentario ?? "";
    form.comentado = props.initialValue?.comentado ?? false;
    chips.value = [...(props.initialValue?.valores ?? [])];
    novoChip.value = "";
  },
  { immediate: true },
);

function fechar(value: boolean) {
  emit("update:modelValue", value);
  if (!value) {
    emit("cancel");
  }
}

function adicionarChip() {
  const texto = novoChip.value.trim();
  if (!texto) return;
  if (!chips.value.includes(texto)) {
    chips.value.push(texto);
  }
  novoChip.value = "";
}

function removerChip(valor: string) {
  chips.value = chips.value.filter((chip) => chip !== valor);
}

function confirmar() {
  if (!podeConfirmar.value || !atributoSelecionado.value) return;
  const payload: TorqStatesResult = {
    atributoId: atributoSelecionado.value.id,
    atributoNome: atributoSelecionado.value.nome,
    operador: form.operador,
    valores: [...chips.value],
    comentario: form.comentario.trim() || undefined,
    comentado: form.comentado,
  };
  emit("submit", payload);
  emit("update:modelValue", false);
}
</script>

<template>
  <TorqDialogWrapper
    :model-value="modelValue"
    :title="editing ? 'Editar estados possíveis' : 'Definir estados possíveis'"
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

      <div class="grid gap-4 md:grid-cols-2">
        <TorqSelect
          v-model="form.atributoId"
          label="Atributo"
          :itens="atributos"
          item-text="nome"
          item-value="id"
          :return-object="false"
          required
        />

        <TorqSelect
          v-model="form.operador"
          label="Operador"
          :itens="operadores"
          item-text="nome"
          item-value="id"
          :return-object="false"
        />
      </div>

      <div class="space-y-3">
        <div class="flex gap-3">
          <TorqInput
            v-model="novoChip"
            label="Adicionar estados"
            placeholder="Digite um valor e pressione Enter"
            class="flex-1"
            @keyup.enter.prevent="adicionarChip"
          />
          <TorqBtn
            variant="secondary"
            size="md"
            class="self-end"
            :disabled="!novoChip.trim()"
            @click="adicionarChip"
          >
            Adicionar
          </TorqBtn>
        </div>

        <div
          class="border-border bg-surface-subtle text-fg-secondary flex flex-wrap gap-2 rounded-xl border px-3 py-2 text-sm"
          aria-live="polite"
        >
          <span
            v-if="!chips.length"
            class="text-fg-muted text-xs"
          >
            Nenhum estado adicionado. Informe os valores acima.
          </span>
          <span
            v-for="chip in chips"
            :key="chip"
            class="bg-primary-50 text-primary-700 inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs"
          >
            {{ chip }}
            <button
              type="button"
              class="text-primary-600 hover:bg-primary-100 rounded-full p-0.5"
              @click="removerChip(chip)"
            >
              ×
            </button>
          </span>
        </div>
      </div>

      <TorqInput
        v-model="form.comentario"
        label="Comentário"
        placeholder="Observações adicionais (opcional)"
      />

      <TorqCheckbox
        v-model="form.comentado"
        label="Exibir comentário para revisão"
      />
    </div>
  </TorqDialogWrapper>
</template>
