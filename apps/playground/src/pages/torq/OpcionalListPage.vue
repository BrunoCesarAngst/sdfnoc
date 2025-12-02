<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { TorqBtn, getGlobalNotifications } from "@torq/ds";
import TorqTable from "@/components/TorqTable.vue";
import TorqDialogWrapper from "@/components/TorqDialogWrapper.vue";
import { useOpcionalStore } from "@/stores/opcional";
import type { Opcional } from "@/types";

const router = useRouter();
const opcionalStore = useOpcionalStore();
const notifications = getGlobalNotifications();

const busca = ref("");
const dialogExclusaoAberto = ref(false);
const opcionalSelecionado = ref<Opcional | null>(null);

const colunas = [
  { key: "codigo", label: "Código", width: "120px", sortable: true },
  { key: "nome", label: "Nome", sortable: true },
  { key: "habilitado", label: "Habilitado", width: "140px" },
  { key: "mostrarEmTela", label: "Mostrar em Tela", width: "180px" },
  { key: "acoes", label: "Ações", width: "220px" },
];

onMounted(() => {
  if (!opcionalStore.itens.length) {
    opcionalStore.carregar();
  }
});

const carregando = computed(() => opcionalStore.carregando);
const erro = computed(() => opcionalStore.erro);
const itens = computed(() => opcionalStore.itens as unknown as Record<string, unknown>[]);

function handleNovo() {
  router.push({ name: "torq-opcional-novo" });
}

function handleEditar(item: Record<string, unknown> | Opcional) {
  const id = Number((item as { id?: number }).id ?? 0);
  router.push({ name: "torq-opcional-detalhe", params: { id } });
}

function solicitarExclusao(item: Opcional) {
  opcionalSelecionado.value = item;
  dialogExclusaoAberto.value = true;
}

async function removerSelecionado() {
  if (!opcionalSelecionado.value?.id) return;
  try {
    await opcionalStore.remover(opcionalSelecionado.value.id);
    notifications?.success("Opcional removido.", "Opcionais", 4000);
  } catch (error) {
    notifications?.error((error as Error).message, "Erro ao remover", 6000);
  } finally {
    dialogExclusaoAberto.value = false;
    opcionalSelecionado.value = null;
  }
}
</script>

<template>
  <div class="space-y-6">
    <TorqTable
      v-model="busca"
      title="Opcionais"
      :columns="colunas"
      :items="itens"
      :loading="carregando"
      search-placeholder="Buscar opcional"
      :searchable-keys="['codigo', 'nome']"
      @row-dblclick="handleEditar"
    >
      <template #actions>
        <TorqBtn
          variant="primary"
          size="lg"
          @click="handleNovo"
        >
          Novo opcional
        </TorqBtn>
      </template>

      <template #empty>
        <div class="space-y-3">
          <p class="text-fg-secondary text-sm">Nenhum opcional encontrado.</p>
          <TorqBtn
            variant="primary"
            size="md"
            @click="handleNovo"
          >
            Adicionar primeiro opcional
          </TorqBtn>
        </div>
      </template>

      <template #cell-habilitado="{ value }">
        {{ value ? "Sim" : "Não" }}
      </template>

      <template #cell-mostrarEmTela="{ value }">
        {{ value ? "Sim" : "Não" }}
      </template>

      <template #cell-acoes="{ row }">
        <div class="flex items-center gap-2">
          <TorqBtn
            variant="secondary"
            size="sm"
            @click="handleEditar(row)"
          >
            Editar
          </TorqBtn>
          <TorqBtn
            variant="ghost"
            size="sm"
            @click="solicitarExclusao(row as Opcional)"
          >
            Remover
          </TorqBtn>
        </div>
      </template>
    </TorqTable>

    <div
      v-if="erro"
      class="bg-danger-50 border-danger-200 text-danger-700 rounded-xl border p-4"
    >
      {{ erro }}
    </div>
  </div>

  <TorqDialogWrapper
    v-model="dialogExclusaoAberto"
    title="Remover opcional"
    description="Tem certeza que deseja remover este opcional? Esta ação não pode ser desfeita."
    confirm-label="Remover"
    cancel-label="Cancelar"
    confirm-variant="danger"
    :loading="carregando"
    @confirm="removerSelecionado"
  >
    <p class="text-fg-secondary text-sm">
      {{ opcionalSelecionado?.nome }}
    </p>
  </TorqDialogWrapper>
</template>
