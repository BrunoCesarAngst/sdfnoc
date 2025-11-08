import { entidadesMock, regrasMock } from "./data";
import { motorEventBus } from "./eventBus";
import type { Regra } from "./types";
import type { RegraService } from "@/stores/regra";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export class RegraServiceMock implements RegraService {
  private regras = [...regrasMock];

  async listar(): Promise<Regra[]> {
    await delay(200);
    return JSON.parse(JSON.stringify(this.regras));
  }

  async buscarPorCodigo(codigo: number): Promise<Regra | null> {
    await delay(200);
    const encontrado = this.regras.find((regra) => regra.codigo === codigo);
    return encontrado ? JSON.parse(JSON.stringify(encontrado)) : null;
  }

  async salvar(regra: Regra): Promise<Regra> {
    await delay(200);
    this.validarEntidade(regra);

    const idx = this.regras.findIndex((reg) => reg.id === regra.id);
    if (idx >= 0) {
      this.regras[idx] = { ...regra };
      return JSON.parse(JSON.stringify(this.regras[idx]));
    }

    const novoId = Math.max(0, ...this.regras.map((reg) => reg.id)) + 1;
    const novo = { ...regra, id: novoId };
    this.regras.push(novo);
    return JSON.parse(JSON.stringify(novo));
  }

  async remover(id: number): Promise<void> {
    await delay(200);
    const regra = this.regras.find((reg) => reg.id === id);
    if (!regra) {
      return;
    }

    this.regras = this.regras.filter((reg) => reg.id !== id);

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
