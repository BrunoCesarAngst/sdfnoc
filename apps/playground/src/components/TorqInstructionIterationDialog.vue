<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { TorqAlert } from "@torq/ds";
import TorqDialogWrapper from "./TorqDialogWrapper.vue";
import { TorqCheckbox, TorqInput } from "@/components";

export interface TorqIterationResult {
  intervalo: {
    de: string;
    ate: string;
  };
  comentario?: string;
  comentado: boolean;
  label: string;
}

const props = withDefaults(
  defineProps<{
    modelValue: boolean;
    parentLabel?: string | null;
    editing?: boolean;
    initialValue?: Partial<TorqIterationResult>;
  }>(),
  {
    parentLabel: null,
    editing: false,
    initialValue: () => ({}),
  },
);

const emit = defineEmits<{
  "update:modelValue": [value: boolean];
  submit: [payload: TorqIterationResult];
  cancel: [];
}>();

const valorDe = ref(props.initialValue?.intervalo?.de ?? "");
const valorAte = ref(props.initialValue?.intervalo?.ate ?? "");
const comentario = ref(props.initialValue?.comentario ?? "");
const comentado = ref(props.initialValue?.comentado ?? false);
const erro = ref<string | null>(null);

watch(
  () => props.modelValue,
  (aberto) => {
    if (!aberto) return;
    valorDe.value = props.initialValue?.intervalo?.de ?? "";
    valorAte.value = props.initialValue?.intervalo?.ate ?? "";
    comentario.value = props.initialValue?.comentario ?? "";
    comentado.value = props.initialValue?.comentado ?? false;
    erro.value = null;
  },
  { immediate: true },
);

const podeConfirmar = computed(
  () => valorDe.value.trim().length > 0 && valorAte.value.trim().length > 0,
);

function fechar(value: boolean) {
  emit("update:modelValue", value);
  if (!value) {
    emit("cancel");
  }
}

function confirmar() {
  if (!podeConfirmar.value) {
    erro.value = 'Informe os valores "De" e "Até" para continuar.';
    return;
  }

  const inicio = valorDe.value.trim();
  const fim = valorAte.value.trim();

  const payload: TorqIterationResult = {
    intervalo: { de: inicio, ate: fim },
    comentario: comentario.value.trim() || undefined,
    comentado: comentado.value,
    label: `Iterar de ${inicio} até ${fim}`,
  };

  emit("submit", payload);
  emit("update:modelValue", false);
}
</script>

<template>
  <TorqDialogWrapper
    :model-value="modelValue"
    :title="editing ? 'Editar iteração' : 'Nova iteração'"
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
        <TorqInput
          v-model="valorDe"
          label="Valor inicial"
          placeholder="Ex.: 1"
          required
        />
        <TorqInput
          v-model="valorAte"
          label="Valor final"
          placeholder="Ex.: 10"
          required
        />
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
