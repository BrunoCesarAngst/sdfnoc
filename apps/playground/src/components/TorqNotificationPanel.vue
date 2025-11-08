<script setup lang="ts">
import { computed } from "vue";
import { useNotificacaoStore } from "@/stores/notificacao";

const store = useNotificacaoStore();

const itens = computed(() => store.itens);

function formatarData(valor: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(new Date(valor));
}

function handleMarcarComoLida(id: string) {
  store.marcarComoLida(id);
}

function handleLimpar() {
  store.limpar();
}
</script>

<template>
  <aside
    class="w-full max-w-sm bg-white border border-border rounded-2xl shadow-lg p-4 space-y-4"
    data-testid="torq-notification-panel"
  >
    <header class="flex items-center justify-between">
      <div>
        <h2 class="text-base font-semibold text-torq-neutral-900">Notificações</h2>
        <p class="text-xs text-torq-neutral-500">Atualizações do motor em tempo real</p>
      </div>
      <button
        class="text-xs font-medium text-primary-600 hover:text-primary-700"
        type="button"
        @click="handleLimpar"
      >
        Limpar
      </button>
    </header>

    <div v-if="!itens.length" class="text-sm text-torq-neutral-500 py-6 text-center">
      Nenhuma atualização pendente.
    </div>

    <ul v-else class="space-y-3">
      <li
        v-for="item in itens"
        :key="item.id"
        class="border border-border rounded-xl p-3 transition-all duration-150"
        :class="item.lida ? 'opacity-60' : 'bg-torq-neutral-50'"
      >
        <div class="flex items-center justify-between text-[11px] text-torq-neutral-500">
          <span>{{ formatarData(item.evento.dataEvento) }}</span>
          <span>{{ item.evento.usuario }}</span>
        </div>

        <div class="mt-1 text-sm font-semibold text-torq-neutral-900">
          {{ item.evento.tipo }} {{ item.evento.codigo }}
        </div>

        <p class="text-sm text-torq-neutral-600">
          {{ item.evento.removendo ? "Removida" : "Atualizada" }} • {{ item.evento.nome }}
        </p>

        <div class="mt-2 flex items-center justify-between">
          <span class="text-xs text-torq-neutral-400">Score {{ item.evento.score }}</span>
          <button
            class="text-xs font-medium text-primary-600 hover:text-primary-700"
            type="button"
            @click="handleMarcarComoLida(item.id)"
          >
            Marcar como lida
          </button>
        </div>
      </li>
    </ul>
  </aside>
</template>
