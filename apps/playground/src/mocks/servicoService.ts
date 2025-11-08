import { servicosMock } from "./data";
import type { Servico } from "./types";
import type { ServicoService } from "@/stores/servico";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export class ServicoServiceMock implements ServicoService {
  private servicos = [...servicosMock];

  async listar(): Promise<Servico[]> {
    await delay(200);
    return JSON.parse(JSON.stringify(this.servicos));
  }

  async buscarPorId(id: number): Promise<Servico | null> {
    await delay(200);
    const encontrado = this.servicos.find((svc) => svc.id === id);
    return encontrado ? JSON.parse(JSON.stringify(encontrado)) : null;
  }

  async salvar(servico: Servico): Promise<Servico> {
    await delay(200);

    const idx = this.servicos.findIndex((svc) => svc.id === servico.id);
    if (idx >= 0) {
      this.servicos[idx] = { ...servico };
      return JSON.parse(JSON.stringify(this.servicos[idx]));
    }

    const novoId = Math.max(0, ...this.servicos.map((svc) => svc.id)) + 1;
    const novo = { ...servico, id: novoId };
    this.servicos.push(novo);
    return JSON.parse(JSON.stringify(novo));
  }

  async remover(id: number): Promise<void> {
    await delay(200);
    this.servicos = this.servicos.filter((svc) => svc.id !== id);
  }
}
