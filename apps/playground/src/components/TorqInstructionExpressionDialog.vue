<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { TorqAlert, TorqComboField as TorqSelect } from "@torq/ds";
import TorqDialogWrapper from "./TorqDialogWrapper.vue";
import { TorqCheckbox, TorqInput } from "@/components";
import type { TorqAssignmentAttributeOption } from "./TorqInstructionAssignmentDialog.vue";

export interface TorqExpressionResult {
  atributoId: number | string | null;
  atributoNome?: string;
  operador: string;
  valor: string;
  comentario?: string;
  comentado: boolean;
  label: string;
}

const OPERADORES = ["==", "!=", ">", "<", ">=", "<=", "IN", "NOT IN"];

const props = withDefaults(
  defineProps<{
    modelValue: boolean;
    atributos?: TorqAssignmentAttributeOption[];
    parentLabel?: string | null;
    editing?: boolean;
    initialValue?: Partial<TorqExpressionResult>;
  }>(),
  {
    atributos: () => [],
    parentLabel: null,
    editing: false,
    initialValue: () => ({}),
  },
);

const emit = defineEmits<{
  "update:modelValue": [value: boolean];
  submit: [payload: TorqExpressionResult];
  cancel: [];
}>();

const atributoId = ref<number | string | "">(props.initialValue?.atributoId ?? "");
const operadorValor = ref<string>(props.initialValue?.operador ?? OPERADORES[0]);
const valor = ref(props.initialValue?.valor ?? "");
const comentario = ref(props.initialValue?.comentario ?? "");
const comentado = ref(props.initialValue?.comentado ?? false);
const erro = ref<string | null>(null);

const operadoresLista = OPERADORES.map((op) => ({ id: op, nome: op }));

// TorqComboField sempre espera um objeto como modelValue, mesmo com returnObject: false
// O returnObject: false apenas afeta o que é emitido, não o que é recebido
const operador = computed({
  get: () => {
    const opStr = operadorValor.value;
    return operadoresLista.find((op) => op.id === opStr) ?? operadoresLista[0];
  },
  set: (val: { id: string; nome: string } | null) => {
    // Quando returnObject: false, o componente emite apenas o valor (string)
    // Mas pode receber o objeto completo quando selecionado
    if (val && typeof val === "object" && "id" in val) {
      operadorValor.value = val.id;
    } else if (typeof val === "string") {
      operadorValor.value = val;
    }
  },
});

const itensAtributos = computed(() => [
  { id: "", nome: "Sem atributo (texto livre)" },
  ...(props.atributos ?? []),
]);

const atributoSelecionado = computed(() =>
  atributoId.value === ""
    ? null
    : ((props.atributos ?? []).find((attr) => attr.id === atributoId.value) ?? null),
);

const podeConfirmar = computed(() => {
  if (!operadorValor.value || !operadorValor.value.trim()) return false;
  if (valor.value.trim().length === 0) return false;
  return true;
});

watch(
  () => props.modelValue,
  (aberto) => {
    if (!aberto) return;
    atributoId.value = props.initialValue?.atributoId ?? "";
    operadorValor.value = props.initialValue?.operador ?? OPERADORES[0];
    valor.value = props.initialValue?.valor ?? "";
    comentario.value = props.initialValue?.comentario ?? "";
    comentado.value = props.initialValue?.comentado ?? false;
    erro.value = null;
  },
  { immediate: true },
);

watch([atributoId, operadorValor, valor], () => {
  if (erro.value) erro.value = null;
});

function fechar(value: boolean) {
  emit("update:modelValue", value);
  if (!value) {
    emit("cancel");
  }
}

function confirmar() {
  if (!podeConfirmar.value) {
    erro.value = "Informe operador e valor antes de confirmar.";
    return;
  }
  const valorLimpo = valor.value.trim();
  const atributoIdValor = atributoId.value === "" ? null : (atributoId.value as number | string);
  const nomeAtributo = atributoSelecionado.value?.nome ?? "Expressão";
  const operadorStr = operadorValor.value;
  const trecho = atributoSelecionado.value
    ? `${nomeAtributo} ${operadorStr} ${valorLimpo}`
    : valorLimpo;
  const label = trecho.startsWith("Se") ? trecho : `Se ${trecho}`;
  const payload: TorqExpressionResult = {
    atributoId: atributoIdValor,
    atributoNome: atributoSelecionado.value?.nome,
    operador: operadorStr,
    valor: valorLimpo,
    comentario: comentario.value.trim() || undefined,
    comentado: comentado.value,
    label,
  };
  emit("submit", payload);
  emit("update:modelValue", false);
}
</script>

<template>
  <TorqDialogWrapper
    :model-value="modelValue"
    :title="editing ? 'Editar expressão condicional' : 'Nova expressão condicional'"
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
          v-model="atributoId"
          :itens="itensAtributos"
          item-text="nome"
          item-value="id"
          label="Atributo (opcional)"
          placeholder="Escolha um atributo para compor o rótulo"
        />
        <TorqSelect
          v-model="operador"
          :itens="operadoresLista"
          item-text="nome"
          item-value="id"
          label="Operador"
          :return-object="false"
          required
        />
        <TorqInput
          v-model="valor"
          label="Valor"
          placeholder="Ex.: PREMIUM"
          type="textarea"
          rows="2"
          required
        />

        <TorqInput
          v-model="comentario"
          class="md:col-span-2"
          label="Comentário"
          placeholder="Observações adicionais (opcional)"
        />
      </div>

      <TorqCheckbox
        v-model="comentado"
        label="Marcar instrução como comentada"
      />

      <TorqAlert
        v-if="erro"
        variant="error"
      >
        {{ erro }}
      </TorqAlert>
    </div>
  </TorqDialogWrapper>
</template>
