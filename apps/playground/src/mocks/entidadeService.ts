import { entidadesMock } from "./data";
import type { Entidade } from "./types";
import type { EntidadeService } from "@/stores/entidade";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export class EntidadeServiceMock implements EntidadeService {
  private entidades = [...entidadesMock];

  async listarArvore(): Promise<Entidade[]> {
    await delay(200);
    return JSON.parse(JSON.stringify(this.entidades));
  }

  async buscarPorId(id: number): Promise<Entidade | null> {
    await delay(200);
    const pilha: Entidade[] = JSON.parse(JSON.stringify(this.entidades));
    while (pilha.length) {
      const atual = pilha.pop()!;
      if (atual.id === id) {
        return atual;
      }
      if (atual.filhos?.length) {
        pilha.push(...atual.filhos);
      }
    }
    return null;
  }

  async salvar(entidade: Entidade): Promise<Entidade> {
    await delay(200);

    const parentId = entidade.pai?.id ?? null;
    const sanitized = this.sanitizarEntidade(entidade);

    let entidadeParaSalvar: Entidade;
    if (entidade.id) {
      this.removerDaArvore(entidade.id);
      entidadeParaSalvar = { ...sanitized, id: entidade.id };
    } else {
      const novoId = this.gerarNovoId();
      entidadeParaSalvar = {
        ...sanitized,
        id: novoId,
        uuid: sanitized.uuid || this.gerarUuid(),
      };
    }

    this.inserirNaArvore(entidadeParaSalvar, parentId);
    return JSON.parse(JSON.stringify(entidadeParaSalvar));
  }

  async remover(id: number): Promise<void> {
    await delay(200);
    this.removerDaArvore(id);
  }

  private gerarNovoId(): number {
    const todos: number[] = [];
    const coletar = (lista: Entidade[]) => {
      lista.forEach((ent) => {
        todos.push(ent.id);
        if (ent.filhos?.length) coletar(ent.filhos);
      });
    };
    coletar(this.entidades);
    return Math.max(0, ...todos) + 1;
  }

  private gerarUuid(): string {
    if (typeof globalThis.crypto !== "undefined" && globalThis.crypto.randomUUID) {
      return globalThis.crypto.randomUUID();
    }
    const s4 = () =>
      Math.floor((1 + Math.random()) * 0x10000)
        .toString(16)
        .substring(1);
    return `${s4()}${s4()}-${s4()}-${s4()}-${s4()}-${s4()}${s4()}${s4()}`;
  }

  private sanitizarEntidade(entidade: Entidade): Entidade {
    const { filhos = [], ...resto } = entidade;
    return {
      ...resto,
      filhos: filhos.map((filho) => this.sanitizarEntidade(filho)),
    };
  }

  private inserirNaArvore(entidade: Entidade, parentId: number | null) {
    if (parentId == null) {
      this.entidades.push({ ...entidade, filhos: entidade.filhos ?? [] });
      return;
    }

    const parentRef = this.encontrarNaArvore(parentId)?.node;
    if (!parentRef) {
      this.entidades.push({ ...entidade, filhos: entidade.filhos ?? [] });
      return;
    }

    parentRef.filhos = parentRef.filhos ?? [];
    parentRef.filhos.push({ ...entidade, filhos: entidade.filhos ?? [] });
  }

  private removerDaArvore(id: number) {
    const resultado = this.encontrarNaArvore(id);
    if (!resultado) return;

    const { parent, index } = resultado;
    if (parent) {
      parent.filhos?.splice(index, 1);
    } else {
      this.entidades.splice(index, 1);
    }
  }

  private encontrarNaArvore(
    id: number,
  ): { node: Entidade; parent: Entidade | null; index: number } | null {
    const pilha: Array<{ lista: Entidade[]; parent: Entidade | null }> = [
      { lista: this.entidades, parent: null },
    ];

    while (pilha.length) {
      const { lista, parent } = pilha.pop()!;
      const index = lista.findIndex((ent) => ent.id === id);
      if (index >= 0) {
        return { node: lista[index], parent, index };
      }
      lista.forEach((ent) => {
        if (ent.filhos?.length) {
          pilha.push({ lista: ent.filhos, parent: ent });
        }
      });
    }
    return null;
  }
}
