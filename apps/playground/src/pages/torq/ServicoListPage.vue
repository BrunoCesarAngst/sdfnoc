<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { TorqBtn, getGlobalNotifications } from "@torq/ds";
import TorqTable from "@/components/TorqTable.vue";
import TorqDialogWrapper from "@/components/TorqDialogWrapper.vue";
import { useServicoStore } from "@/stores/servico";
import type { Servico } from "@/types";

const router = useRouter();
const servicoStore = useServicoStore();
const notifications = getGlobalNotifications();

const busca = ref("");
const dialogExclusaoAberto = ref(false);
const servicoSelecionado = ref<Servico | null>(null);

const colunas = [
  { key: "codigoServico", label: "Código", width: "140px", sortable: true },
  { key: "nome", label: "Nome", sortable: true },
  { key: "apenasGeor", label: "Apenas GEOR", width: "140px" },
  { key: "filiais", label: "Filiais", width: "120px" },
  { key: "acoes", label: "Ações", width: "220px" },
];

onMounted(() => {
  if (!servicoStore.itens.length) {
    servicoStore.carregar();
  }
});

const carregando = computed(() => servicoStore.carregando);
const itens = computed(() => servicoStore.itens as unknown as Record<string, unknown>[]);

function handleNovo() {
  router.push({ name: "torq-servico-novo" });
}

function handleEditar(item: Record<string, unknown> | Servico) {
  const id = Number((item as { id?: number }).id ?? 0);
  router.push({ name: "torq-servico-detalhe", params: { id } });
}

function solicitarExclusao(item: Servico) {
  servicoSelecionado.value = item;
  dialogExclusaoAberto.value = true;
}

async function removerSelecionado() {
  if (!servicoSelecionado.value?.id) return;
  try {
    await servicoStore.remover(servicoSelecionado.value.id);
    notifications?.success("Serviço removido.", "Serviços", 4000);
  } catch (error) {
    notifications?.error((error as Error).message, "Erro ao remover", 6000);
  } finally {
    dialogExclusaoAberto.value = false;
    servicoSelecionado.value = null;
  }
}
</script>

<template>
  <TorqTable
    v-model="busca"
    title="Serviços"
    :columns="colunas"
    :items="itens"
    :loading="carregando"
    search-placeholder="Buscar serviço"
    :searchable-keys="['codigoServico', 'nome']"
    @row-dblclick="handleEditar"
  >
    <template #actions>
      <TorqBtn
        variant="primary"
        size="lg"
        @click="handleNovo"
      >
        Novo serviço
      </TorqBtn>
    </template>

    <template #cell-apenasGeor="{ value }">
      {{ value ? "Sim" : "Não" }}
    </template>

    <template #cell-filiais="{ row }">
      {{ Array.isArray(row.filiais) ? row.filiais.length : 0 }} cadastrada(s)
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
          @click="solicitarExclusao(row as Servico)"
        >
          Remover
        </TorqBtn>
      </div>
    </template>
  </TorqTable>

  <TorqDialogWrapper
    v-model="dialogExclusaoAberto"
    title="Remover serviço"
    description="Confirme a exclusão deste serviço do mock."
    confirm-label="Remover"
    cancel-label="Cancelar"
    confirm-variant="danger"
    :loading="carregando"
    @confirm="removerSelecionado"
  >
    <p class="text-fg-secondary text-sm">
      {{ servicoSelecionado?.nome }}
    </p>
  </TorqDialogWrapper>
</template>
