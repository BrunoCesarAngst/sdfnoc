import { ref, computed } from "vue";
import { defineStore } from "pinia";
import type { Opcional } from "@/types";
import { OpcionalServiceMock } from "@/mocks/opcionalService";

export interface OpcionalService {
  listar(): Promise<Opcional[]>;
  buscarPorId(id: number): Promise<Opcional | null>;
  salvar(opcional: Opcional): Promise<Opcional>;
  remover(id: number): Promise<void>;
}

export const useOpcionalStore = defineStore("opcional", () => {
  const itens = ref<Opcional[]>([]);
  const selecionado = ref<Opcional | null>(null);
  const carregando = ref(false);
  const erro = ref<string | null>(null);

  let service: OpcionalService | null = new OpcionalServiceMock();

  const possuiItens = computed(() => itens.value.length > 0);

  function setService(instance: OpcionalService) {
    service = instance;
  }

  async function carregar() {
    if (!service) throw new Error("OpcionalService não configurado");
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
    if (!service) throw new Error("OpcionalService não configurado");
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

  async function salvar(opcional: Opcional): Promise<Opcional> {
    if (!service) throw new Error("OpcionalService não configurado");
    const salvo = await service.salvar(opcional);
    await carregar();
    selecionado.value = salvo;
    return salvo;
  }

  async function remover(id: number): Promise<void> {
    if (!service) throw new Error("OpcionalService não configurado");
    await service.remover(id);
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
