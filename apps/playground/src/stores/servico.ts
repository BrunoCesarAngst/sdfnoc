import { ref, computed } from "vue";
import { defineStore } from "pinia";
import type { Servico } from "@/types";
import { ServicoServiceMock } from "@/mocks/servicoService";

export interface ServicoService {
  listar(): Promise<Servico[]>;
  buscarPorId(id: number): Promise<Servico | null>;
  salvar(servico: Servico): Promise<Servico>;
  remover(id: number): Promise<void>;
}

export const useServicoStore = defineStore("servico", () => {
  const itens = ref<Servico[]>([]);
  const selecionado = ref<Servico | null>(null);
  const carregando = ref(false);
  const erro = ref<string | null>(null);

  let service: ServicoService | null = new ServicoServiceMock();

  const possuiItens = computed(() => itens.value.length > 0);

  function setService(instance: ServicoService) {
    service = instance;
  }

  async function carregar(): Promise<void> {
    if (!service) throw new Error("ServicoService não configurado");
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

  async function selecionar(id: number): Promise<void> {
    if (!service) throw new Error("ServicoService não configurado");
    try {
      carregando.value = true;
      selecionado.value = await service.buscarPorId(id);
      erro.value = null;
    } catch (e) {
      erro.value = (e as Error).message;
    } finally {
      carregando.value = false;
    }
  }

  async function salvar(servico: Servico): Promise<Servico> {
    if (!service) throw new Error("ServicoService não configurado");
    const salvo = await service.salvar(servico);
    await carregar();
    selecionado.value = salvo;
    return salvo;
  }

  async function remover(id: number): Promise<void> {
    if (!service) throw new Error("ServicoService não configurado");
    await service.remover(id);
    selecionado.value = null;
    await carregar();
  }

  return {
    itens,
    selecionado,
    carregando,
    erro,
    possuiItens,
    setService,
    carregar,
    selecionar,
    salvar,
    remover,
  };
});
