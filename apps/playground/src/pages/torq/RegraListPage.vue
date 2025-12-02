<script setup lang="ts">
import { computed, onMounted, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { TorqBtn, getGlobalNotifications } from "@torq/ds";
import TorqTable from "@/components/TorqTable.vue";
import TorqDialogWrapper from "@/components/TorqDialogWrapper.vue";
import { useRegraStore } from "@/stores/regra";
import type { Regra } from "@/types";

const route = useRoute();
const router = useRouter();
const regraStore = useRegraStore();
const notifications = getGlobalNotifications();

const busca = ref("");
const dialogExclusaoAberto = ref(false);
const regraSelecionada = ref<Regra | null>(null);

const colunas = [
  { key: "codigo", label: "Código", width: "140px", sortable: true },
  { key: "nome", label: "Nome", sortable: true },
  { key: "desabilitada", label: "Status", width: "140px" },
  { key: "escopos", label: "Escopos", width: "200px" },
  { key: "acoes", label: "Ações", width: "220px" },
];

onMounted(() => {
  if (!regraStore.itens.length) {
    regraStore.carregar();
  }
});

watch(
  () => route.query.codigo,
  (codigo) => {
    if (typeof codigo === "string") {
      busca.value = codigo;
      regraStore.selecionarPorCodigo(Number(codigo));
    }
  },
  { immediate: true },
);

const carregando = computed(() => regraStore.carregando);
const itens = computed(() => regraStore.itens as unknown as Record<string, unknown>[]);

function handleAbrir(row: Record<string, unknown>) {
  router.push({ name: "torq-regra-detalhe", params: { codigo: row.codigo } });
}

function handleNova() {
  router.push({ name: "torq-regra-nova" });
}

function solicitarExclusao(item: Regra) {
  regraSelecionada.value = item;
  dialogExclusaoAberto.value = true;
}

async function removerSelecionada() {
  if (!regraSelecionada.value?.id) return;
  try {
    await regraStore.remover(regraSelecionada.value.id);
    notifications?.success("Regra removida.", "Regras", 4000);
  } catch (error) {
    notifications?.error((error as Error).message, "Erro ao remover", 6000);
  } finally {
    regraSelecionada.value = null;
    dialogExclusaoAberto.value = false;
  }
}
</script>

<template>
  <TorqTable
    v-model="busca"
    title="Regras"
    :columns="colunas"
    :items="itens"
    :loading="carregando"
    search-placeholder="Buscar regra por código ou nome"
    :searchable-keys="['codigo', 'nome']"
    @row-dblclick="handleAbrir"
  >
    <template #actions>
      <TorqBtn
        variant="primary"
        size="lg"
        @click="handleNova"
      >
        Nova regra
      </TorqBtn>
    </template>

    <template #cell-desabilitada="{ value }">
      {{ value ? "Desativada" : "Ativa" }}
    </template>

    <template #cell-escopos="{ row }">
      {{ (row.escopos as Array<{ nome: string }>).map((esc) => esc.nome).join(", ") || "—" }}
    </template>

    <template #cell-acoes="{ row }">
      <div class="flex items-center gap-2">
        <TorqBtn
          variant="secondary"
          size="sm"
          @click="handleAbrir(row)"
        >
          Editar
        </TorqBtn>
        <TorqBtn
          variant="ghost"
          size="sm"
          @click="solicitarExclusao(row as Regra)"
        >
          Remover
        </TorqBtn>
      </div>
    </template>
  </TorqTable>

  <TorqDialogWrapper
    v-model="dialogExclusaoAberto"
    title="Remover regra"
    description="Deseja realmente remover esta regra do mock?"
    confirm-label="Remover"
    cancel-label="Cancelar"
    confirm-variant="danger"
    :loading="carregando"
    @confirm="removerSelecionada"
  >
    <p class="text-fg-secondary text-sm">
      {{ regraSelecionada?.codigo }} - {{ regraSelecionada?.nome }}
    </p>
  </TorqDialogWrapper>
</template>
