<script setup lang="ts">
import { computed, reactive, watch } from "vue";
import {
  TorqAlert,
  TorqCheckbox,
  TorqComboField as TorqSelect,
  TorqTextField as TorqInput,
} from "@torq/ds";
import TorqDialogWrapper from "./TorqDialogWrapper.vue";

export interface TorqAssignmentAttributeOption {
  id: number | string;
  nome: string;
  tipo?: string | null;
}

export interface TorqAssignmentResult {
  atributoId: number | string;
  atributoNome: string;
  atributoTipo?: string | null;
  valor: string;
  valorLabel: string;
  comentario?: string;
  comentado: boolean;
}

const props = withDefaults(
  defineProps<{
    modelValue: boolean;
    atributos: TorqAssignmentAttributeOption[];
    parentLabel?: string | null;
    editing?: boolean;
    initialValue?: Partial<TorqAssignmentResult>;
  }>(),
  {
    parentLabel: null,
    editing: false,
    initialValue: () => ({}),
  },
);

const emit = defineEmits<{
  "update:modelValue": [value: boolean];
  submit: [payload: TorqAssignmentResult];
  cancel: [];
}>();

const form = reactive({
  atributoId: props.initialValue?.atributoId ?? props.atributos[0]?.id ?? "",
  valorText: props.initialValue?.valor ?? "",
  comentario: props.initialValue?.comentario ?? "",
  comentado: props.initialValue?.comentado ?? false,
  valorBoolean: "v",
});

const atributoSelecionado = computed(
  () => props.atributos.find((attr) => attr.id === form.atributoId) ?? null,
);

const isBoolean = computed(() => {
  const tipo = atributoSelecionado.value?.tipo?.toUpperCase() ?? "";
  return ["BOOLEAN", "BOOL", "SIM/NÃO", "SIM/NAO"].some((token) => tipo.includes(token));
});

watch(
  () => form.atributoId,
  () => {
    if (!isBoolean.value) {
      form.valorText = "";
    }
  },
);

const valorLabel = computed(() => {
  if (isBoolean.value) {
    return form.valorBoolean === "v" ? "Verdadeiro" : "Falso";
  }
  return form.valorText.trim();
});

const podeConfirmar = computed(() => {
  if (!form.atributoId) return false;
  if (isBoolean.value) return Boolean(form.valorBoolean);
  return valorLabel.value.length > 0;
});

function fechar(value: boolean) {
  emit("update:modelValue", value);
  if (!value) {
    emit("cancel");
  }
}

function confirmar() {
  if (!podeConfirmar.value || !atributoSelecionado.value) {
    return;
  }
  const payload: TorqAssignmentResult = {
    atributoId: atributoSelecionado.value.id,
    atributoNome: atributoSelecionado.value.nome,
    atributoTipo: atributoSelecionado.value.tipo ?? null,
    valor: isBoolean.value ? form.valorBoolean : form.valorText.trim(),
    valorLabel: valorLabel.value,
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
    :title="editing ? 'Editar atribuição' : 'Nova atribuição'"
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
          v-if="isBoolean"
          v-model="form.valorBoolean"
          label="Valor"
          :itens="[
            { nome: 'Verdadeiro', id: 'v' },
            { nome: 'Falso', id: 'f' },
          ]"
          item-text="nome"
          item-value="id"
        />

        <TorqInput
          v-else
          v-model="form.valorText"
          label="Valor"
          placeholder="Informe o valor para o atributo"
          required
        />

        <TorqInput
          v-model="form.comentario"
          label="Comentário"
          placeholder="Observações adicionais (opcional)"
        />
      </div>

      <TorqCheckbox
        v-model="form.comentado"
        label="Exibir comentário para revisão"
      />
    </div>
  </TorqDialogWrapper>
</template>
