<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { TorqBtn, TorqTreeView, TorqSkeletonText } from "@torq/ds";
import TorqToolbarCard from "@/components/TorqToolbarCard.vue";
import TorqNotificationPanel from "@/components/TorqNotificationPanel.vue";
import { useEntidadeStore } from "@/stores/entidade";

const router = useRouter();
const entidadeStore = useEntidadeStore();
const busca = ref("");
const ativos = ref<(number | string)[]>([]);

onMounted(async () => {
  if (!entidadeStore.arvore.length) {
    await entidadeStore.carregarArvore();
  }
});

const carregando = computed(() => entidadeStore.carregando);
const erro = computed(() => entidadeStore.erro);
const itens = computed(() => entidadeStore.arvore);

function handleCriarEntidade() {
  const paiAtivo = ativos.value[0];
  const query = paiAtivo != null ? { pai: String(paiAtivo) } : undefined;
  router.push({ name: "torq-entidade-nova", query });
}

function handleActiveChange(ids: readonly (number | string)[]) {
  ativos.value = [...ids];
  const idSelecionado = ids[0];
  if (idSelecionado != null) {
    router.push({ name: "torq-entidade-detalhe", params: { id: idSelecionado } });
  }
}
</script>

<template>
  <div class="grid gap-6 xl:grid-cols-[1fr_320px]">
    <TorqToolbarCard
      v-model="busca"
      title="Entidades do Motor"
      subtitle="Visualize e navegue pela árvore completa"
      search-placeholder="Buscar entidade"
    >
      <template #actions>
        <TorqBtn
          variant="primary"
          size="lg"
          @click="handleCriarEntidade"
        >
          Nova entidade
        </TorqBtn>
      </template>

      <div class="min-h-[420px]">
        <div
          v-if="carregando"
          class="space-y-3"
        >
          <TorqSkeletonText :lines="6" />
        </div>

        <div v-else>
          <div
            v-if="erro"
            class="bg-danger-50 border-danger-200 text-danger-700 rounded-xl border p-4"
          >
            {{ erro }}
          </div>

          <TorqTreeView
            v-else
            :items="itens"
            item-key="id"
            item-text="nome"
            item-children="filhos"
            color="brand"
            :search="busca"
            :open-all="false"
            :active="ativos"
            dense
            @update:active="handleActiveChange"
          />
        </div>
      </div>
    </TorqToolbarCard>

    <div class="space-y-4">
      <TorqNotificationPanel />
    </div>
  </div>
</template>
