import { entidadesMock, regrasMock } from "./data";
import { motorEventBus } from "./eventBus";
import type { Regra } from "./types";
import type { RegraService } from "@/stores/regra";
import { logger } from "@torq/ds";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const STORAGE_KEY = "torq-playground-regras";

/**
 * Carrega regras do localStorage ou retorna os dados mockados iniciais
 */
function carregarRegrasDoStorage(): Regra[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (error) {
    logger.warn("Erro ao carregar regras do localStorage:", error);
  }
  // Se não há dados salvos, retorna os dados mockados iniciais
  return JSON.parse(JSON.stringify(regrasMock));
}

/**
 * Salva regras no localStorage
 */
function salvarRegrasNoStorage(regras: Regra[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(regras));
  } catch (error) {
    logger.error("Erro ao salvar regras no localStorage:", error);
  }
}

export class RegraServiceMock implements RegraService {
  private regras: Regra[];

  constructor() {
    // Carrega do localStorage ou usa dados mockados iniciais
    this.regras = carregarRegrasDoStorage();
  }

  async listar(): Promise<Regra[]> {
    await delay(200);
    // Recarrega do storage para garantir sincronização
    this.regras = carregarRegrasDoStorage();
    return JSON.parse(JSON.stringify(this.regras));
  }

  async buscarPorCodigo(codigo: number): Promise<Regra | null> {
    await delay(200);
    // Recarrega do storage antes de buscar
    this.regras = carregarRegrasDoStorage();
    const encontrado = this.regras.find((regra) => regra.codigo === codigo);
    return encontrado ? JSON.parse(JSON.stringify(encontrado)) : null;
  }

  async salvar(regra: Regra): Promise<Regra> {
    await delay(200);
    this.validarEntidade(regra);

    // Recarrega do storage antes de salvar
    this.regras = carregarRegrasDoStorage();

    const idx = this.regras.findIndex((reg) => reg.id === regra.id);
    if (idx >= 0) {
      // Atualiza regra existente
      this.regras[idx] = { ...regra };
      salvarRegrasNoStorage(this.regras);
      return JSON.parse(JSON.stringify(this.regras[idx]));
    }

    // Cria nova regra
    const novoId = Math.max(0, ...this.regras.map((reg) => reg.id)) + 1;
    const novo = { ...regra, id: novoId };
    this.regras.push(novo);
    salvarRegrasNoStorage(this.regras);
    return JSON.parse(JSON.stringify(novo));
  }

  async remover(id: number): Promise<void> {
    await delay(200);

    // Recarrega do storage antes de remover
    this.regras = carregarRegrasDoStorage();

    const regra = this.regras.find((reg) => reg.id === id);
    if (!regra) {
      return;
    }

    // Remove a regra
    this.regras = this.regras.filter((reg) => reg.id !== id);

    // Salva no storage
    salvarRegrasNoStorage(this.regras);

    motorEventBus.publicar({
      idCampo: regra.id,
      codigo: regra.codigo,
      nome: regra.nome,
      tipo: "RegraMotor",
      removendo: true,
      uuidEntidade: regra.entidade?.uuid ?? "",
      usuario: "usuario.mock",
      score: Number(`7.${Date.now()}`),
      dataEvento: new Date().toISOString(),
    });
  }

  /**
   * Reseta os dados para o estado inicial (dados mockados)
   * Útil para desenvolvimento e testes
   */
  resetarParaEstadoInicial(): void {
    try {
      localStorage.removeItem(STORAGE_KEY);
      this.regras = JSON.parse(JSON.stringify(regrasMock));
      logger.debug("Regras resetadas para o estado inicial");
    } catch (error) {
      logger.error("Erro ao resetar regras:", error);
    }
  }

  private validarEntidade(regra: Regra) {
    if (!regra.entidade) {
      throw new Error("Regra precisa estar vinculada a uma entidade");
    }

    const existe = entidadesMock.some((ent) => ent.id === regra.entidade?.id);
    if (!existe) {
      throw new Error(`Entidade ${regra.entidade.id} não encontrada`);
    }
  }
}
