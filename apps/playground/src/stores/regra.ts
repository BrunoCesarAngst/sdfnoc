import { ref, computed } from "vue";
import { defineStore } from "pinia";
import type { Regra } from "@/types";
import { RegraServiceMock } from "@/mocks/regraService";

export interface RegraService {
  listar(): Promise<Regra[]>;
  buscarPorCodigo(codigo: number): Promise<Regra | null>;
  salvar(regra: Regra): Promise<Regra>;
  remover(id: number): Promise<void>;
}

export const useRegraStore = defineStore("regra", () => {
  const itens = ref<Regra[]>([]);
  const selecionada = ref<Regra | null>(null);
  const carregando = ref(false);
  const erro = ref<string | null>(null);

  let service: RegraService | null = new RegraServiceMock();

  const possuiItens = computed(() => itens.value.length > 0);

  function setService(instance: RegraService) {
    service = instance;
  }

  async function carregar(): Promise<void> {
    if (!service) throw new Error("RegraService não configurado");
    try {
      carregando.value = true;
      itens.value = await service.listar();
      erro.value = null;
    } catch (e) {
      erro.value = (e as Error).message;
    } finally {
      carregando.value = false;
    }
  }

  async function selecionarPorCodigo(codigo: number): Promise<void> {
    if (!service) throw new Error("RegraService não configurado");
    try {
      carregando.value = true;
      selecionada.value = await service.buscarPorCodigo(codigo);
      erro.value = null;
    } catch (e) {
      erro.value = (e as Error).message;
    } finally {
      carregando.value = false;
    }
  }

  async function salvar(regra: Regra): Promise<Regra> {
    if (!service) throw new Error("RegraService não configurado");
    const salva = await service.salvar(regra);
    await carregar();
    selecionada.value = salva;
    return salva;
  }

  async function remover(id: number): Promise<void> {
    if (!service) throw new Error("RegraService não configurado");
    await service.remover(id);
    await carregar();
  }

  return {
    itens,
    selecionada,
    carregando,
    erro,
    possuiItens,
    setService,
    carregar,
    selecionarPorCodigo,
    salvar,
    remover,
  };
});
