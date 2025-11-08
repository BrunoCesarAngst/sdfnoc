import { ref, computed } from "vue";
import { defineStore } from "pinia";
import type { Entidade } from "@/types";
import { EntidadeServiceMock } from "@/mocks/entidadeService";

export interface EntidadeService {
  listarArvore(): Promise<Entidade[]>;
  buscarPorId(id: number): Promise<Entidade | null>;
  salvar(entidade: Entidade): Promise<Entidade>;
  remover(id: number): Promise<void>;
}

export const useEntidadeStore = defineStore("entidade", () => {
  const arvore = ref<Entidade[]>([]);
  const selecionada = ref<Entidade | null>(null);
  const carregando = ref(false);
  const erro = ref<string | null>(null);

  let service: EntidadeService | null = new EntidadeServiceMock();

  const possuiArvore = computed(() => arvore.value.length > 0);

  function setService(instance: EntidadeService) {
    service = instance;
  }

  async function carregarArvore(): Promise<void> {
    if (!service) throw new Error("EntidadeService não configurado");
    try {
      carregando.value = true;
      arvore.value = await service.listarArvore();
      erro.value = null;
    } catch (e) {
      erro.value = (e as Error).message;
    } finally {
      carregando.value = false;
    }
  }

  async function selecionar(id: number): Promise<void> {
    if (!service) throw new Error("EntidadeService não configurado");
    try {
      carregando.value = true;
      selecionada.value = await service.buscarPorId(id);
      erro.value = null;
    } catch (e) {
      erro.value = (e as Error).message;
    } finally {
      carregando.value = false;
    }
  }

  async function salvar(entidade: Entidade): Promise<Entidade> {
    if (!service) throw new Error("EntidadeService não configurado");
    const salvo = await service.salvar(entidade);
    await carregarArvore();
    selecionada.value = salvo;
    return salvo;
  }

  async function remover(id: number): Promise<void> {
    if (!service) throw new Error("EntidadeService não configurado");
    await service.remover(id);
    selecionada.value = null;
    await carregarArvore();
  }

  return {
    arvore,
    selecionada,
    carregando,
    erro,
    possuiArvore,
    setService,
    carregarArvore,
    selecionar,
    salvar,
    remover,
  };
});
