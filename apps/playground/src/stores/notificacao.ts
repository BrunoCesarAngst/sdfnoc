import { ref } from "vue";
import { defineStore } from "pinia";
import type { AtualizacaoMotor } from "@/types";
import { motorEventBus } from "@/mocks/eventBus";

export interface NotificacaoMotor {
  id: string;
  evento: AtualizacaoMotor;
  lida: boolean;
}

type SubscribeFunction = (listener: (evento: AtualizacaoMotor) => void) => () => void;

export const useNotificacaoStore = defineStore("notificacao", () => {
  const itens = ref<NotificacaoMotor[]>([]);
  const conectada = ref(false);

  let unsubscribe: (() => void) | null = null;

  function adicionar(evento: AtualizacaoMotor) {
    itens.value = [
      {
        id: `${evento.tipo}-${evento.codigo}-${evento.dataEvento}`,
        evento,
        lida: false,
      },
      ...itens.value,
    ];
  }

  function marcarComoLida(id: string) {
    itens.value = itens.value.map((item) => (item.id === id ? { ...item, lida: true } : item));
  }

  function limpar() {
    itens.value = [];
  }

  function conectar(subscribe: SubscribeFunction) {
    if (unsubscribe) {
      unsubscribe();
    }
    unsubscribe = subscribe(adicionar);
    conectada.value = true;
  }

  function desconectar() {
    if (unsubscribe) {
      unsubscribe();
      unsubscribe = null;
    }
    conectada.value = false;
  }

  function conectarAoMotor() {
    conectar((listener) => motorEventBus.subscribe(listener));
  }

  conectarAoMotor();

  return {
    itens,
    conectada,
    adicionar,
    marcarComoLida,
    limpar,
    conectar,
    desconectar,
    conectarAoMotor,
  };
});
