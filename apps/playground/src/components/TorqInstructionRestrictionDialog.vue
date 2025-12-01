<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { TorqAlert } from "@torq/ds";
import TorqDialogWrapper from "./TorqDialogWrapper.vue";
import { TorqCheckbox, TorqInput, TorqSelect } from "@/components";

export interface TorqRestrictionAttributeOption {
  id: number | string;
  nome: string;
  tipo?: string | null;
}

export interface TorqRestrictionResult {
  atributoId: number | string;
  atributoNome: string;
  atributoTipo?: string | null;
  operador: string;
  valor: string;
  estadoPadrao?: string;
  comentario?: string;
  comentado: boolean;
  label: string;
}

const OPERADORES_PADRAO = ["=", "!=", ">", "<", ">=", "<=", "IN", "NIN"];

const props = withDefaults(
  defineProps<{
    modelValue: boolean;
    atributos: TorqRestrictionAttributeOption[];
    operadores?: string[];
    parentLabel?: string | null;
    editing?: boolean;
    initialValue?: Partial<TorqRestrictionResult>;
  }>(),
  {
    operadores: undefined,
    parentLabel: null,
    editing: false,
    initialValue: () => ({}),
  },
);

const emit = defineEmits<{
  "update:modelValue": [value: boolean];
  submit: [payload: TorqRestrictionResult];
  cancel: [];
}>();

const atributoId = ref(
  props.initialValue?.atributoId ?? (props.atributos.length ? props.atributos[0].id : ""),
);
const operadorValor = ref(
  props.initialValue?.operador ?? props.operadores?.[0] ?? OPERADORES_PADRAO[0],
);
const valor = ref(props.initialValue?.valor ?? "");
const estadoPadrao = ref(props.initialValue?.estadoPadrao ?? "");
const comentario = ref(props.initialValue?.comentario ?? "");
const comentado = ref(props.initialValue?.comentado ?? false);
const erro = ref<string | null>(null);

const operadoresLista = computed(() => {
  const ops = props.operadores?.length ? props.operadores : OPERADORES_PADRAO;
  return ops.map((item) => ({
    id: item,
    nome: item,
  }));
});

const atributoSelecionado = computed(
  () => props.atributos.find((attr) => attr.id === atributoId.value) ?? null,
);

const podeConfirmar = computed(
  () =>
    Boolean(atributoId.value) &&
    operadorValor.value.trim().length > 0 &&
    valor.value.trim().length > 0,
);

watch(
  () => props.modelValue,
  (aberto) => {
    if (!aberto) return;
    atributoId.value =
      props.initialValue?.atributoId ?? (props.atributos.length ? props.atributos[0].id : "");
    operadorValor.value =
      props.initialValue?.operador ?? props.operadores?.[0] ?? OPERADORES_PADRAO[0];
    valor.value = props.initialValue?.valor ?? "";
    estadoPadrao.value = props.initialValue?.estadoPadrao ?? "";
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
  if (!podeConfirmar.value || !atributoSelecionado.value) {
    erro.value = "Preencha os campos obrigatórios.";
    return;
  }

  const valorLimpo = valor.value.trim();
  const estadoLimpo = estadoPadrao.value.trim();

  const payload: TorqRestrictionResult = {
    atributoId: atributoSelecionado.value.id,
    atributoNome: atributoSelecionado.value.nome,
    atributoTipo: atributoSelecionado.value.tipo ?? null,
    operador: operadorValor.value,
    valor: valorLimpo,
    estadoPadrao: estadoLimpo || undefined,
    comentario: comentario.value.trim() || undefined,
    comentado: comentado.value,
    label: `${atributoSelecionado.value.nome} ${operadorValor.value} ${valorLimpo}`,
  };

  emit("submit", payload);
  emit("update:modelValue", false);
}
</script>

<template>
  <TorqDialogWrapper
    :model-value="modelValue"
    :title="editing ? 'Editar restrição' : 'Nova restrição'"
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
          label="Atributo"
          :itens="atributos"
          item-text="nome"
          item-value="id"
          :return-object="false"
          required
        />
        <TorqSelect
          v-model="operadorValor"
          label="Operador"
          :itens="operadoresLista"
          item-text="nome"
          item-value="id"
          :return-object="false"
          required
        />
      </div>

      <TorqInput
        v-model="valor"
        label="Valor permitido"
        placeholder="Informe o valor restrito"
        required
      />

      <TorqInput
        v-model="estadoPadrao"
        label="Estado padrão (opcional)"
        placeholder="Valor exibido quando restrição ativa"
      />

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
