import { atributosMock, opcionaisMock } from "./data";
import type { Opcional } from "./types";
import type { OpcionalService } from "@/stores/opcional";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const obterProximoIdAtributo = () => Math.max(0, ...atributosMock.map((attr) => attr.id)) + 1;

export class OpcionalServiceMock implements OpcionalService {
  private opcionais = [...opcionaisMock];

  async listar(): Promise<Opcional[]> {
    await delay(200);
    return JSON.parse(JSON.stringify(this.opcionais));
  }

  async buscarPorId(id: number): Promise<Opcional | null> {
    await delay(200);
    const encontrado = this.opcionais.find((opc) => opc.id === id);
    return encontrado ? JSON.parse(JSON.stringify(encontrado)) : null;
  }

  async salvar(opcional: Opcional): Promise<Opcional> {
    await delay(200);
    this.garantirAtributosBasicos(opcional);

    const idx = this.opcionais.findIndex((opc) => opc.id === opcional.id);
    if (idx >= 0) {
      this.opcionais[idx] = { ...opcional };
      return JSON.parse(JSON.stringify(this.opcionais[idx]));
    }

    const novoId = Math.max(0, ...this.opcionais.map((opc) => opc.id)) + 1;
    const novo = { ...opcional, id: novoId };
    this.opcionais.push(novo);
    return JSON.parse(JSON.stringify(novo));
  }

  async remover(id: number): Promise<void> {
    await delay(200);
    this.opcionais = this.opcionais.filter((opc) => opc.id !== id);
  }

  private garantirAtributosBasicos(opcional: Opcional) {
    const definicoes = [
      {
        prefixo: 40,
        tipo: "STRING",
        nome: `Descrição ${opcional.nome}`,
      },
      {
        prefixo: 80,
        tipo: "NUMBER",
        nome: `Quantidade ${opcional.nome}`,
      },
      {
        prefixo: 329,
        tipo: "STRING",
        nome: `Complemento ${opcional.nome}`,
      },
    ];

    definicoes.forEach(({ prefixo, tipo, nome }) => {
      const codigoRetorno = `${prefixo}.${opcional.codigo}`;
      const existente = atributosMock.find((attr) => attr.codigoRetorno === codigoRetorno);

      if (!existente) {
        atributosMock.push({
          id: obterProximoIdAtributo(),
          codigo: prefixo,
          indice: null,
          nome,
          nomeCompleto: nome,
          tipoDado: tipo,
          codigoRetorno,
          auxiliar: false,
        });
      }
    });

    const atributoBase = atributosMock.some(
      (attr) => attr.codigoRetorno === `40.${opcional.codigo}`,
    );
    if (!atributoBase) {
      throw new Error(`Atributo 40.${opcional.codigo} não encontrado`);
    }

    const atributoQuantidade = atributosMock.some(
      (attr) => attr.codigoRetorno === `80.${opcional.codigo}`,
    );
    if (!atributoQuantidade) {
      throw new Error(`Atributo 80.${opcional.codigo} não encontrado`);
    }

    if (opcional.regraComplemento && opcional.regraComplemento !== "NENHUMA") {
      const atributoComplemento = atributosMock.some(
        (attr) => attr.codigoRetorno === `329.${opcional.codigo}`,
      );
      if (!atributoComplemento) {
        throw new Error(`Atributo 329.${opcional.codigo} não encontrado`);
      }
    }
  }
}
