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
    class="border-border w-full max-w-sm space-y-4 rounded-2xl border bg-white p-4 shadow-lg"
    data-testid="torq-notification-panel"
  >
    <header class="flex items-center justify-between">
      <div>
        <h2 class="text-torq-neutral-900 text-base font-semibold">Notificações</h2>
        <p class="text-torq-neutral-500 text-xs">Atualizações do motor em tempo real</p>
      </div>
      <button
        class="text-primary-600 hover:text-primary-700 text-xs font-medium"
        type="button"
        @click="handleLimpar"
      >
        Limpar
      </button>
    </header>

    <div
      v-if="!itens.length"
      class="text-torq-neutral-500 py-6 text-center text-sm"
    >
      Nenhuma atualização pendente.
    </div>

    <ul
      v-else
      class="space-y-3"
    >
      <li
        v-for="item in itens"
        :key="item.id"
        class="border-border rounded-xl border p-3 transition-all duration-150"
        :class="item.lida ? 'opacity-60' : 'bg-torq-neutral-50'"
      >
        <div class="text-torq-neutral-500 flex items-center justify-between text-[11px]">
          <span>{{ formatarData(item.evento.dataEvento) }}</span>
          <span>{{ item.evento.usuario }}</span>
        </div>

        <div class="text-torq-neutral-900 mt-1 text-sm font-semibold">
          {{ item.evento.tipo }} {{ item.evento.codigo }}
        </div>

        <p class="text-torq-neutral-600 text-sm">
          {{ item.evento.removendo ? "Removida" : "Atualizada" }} • {{ item.evento.nome }}
        </p>

        <div class="mt-2 flex items-center justify-between">
          <span class="text-torq-neutral-400 text-xs">Score {{ item.evento.score }}</span>
          <button
            class="text-primary-600 hover:text-primary-700 text-xs font-medium"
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
