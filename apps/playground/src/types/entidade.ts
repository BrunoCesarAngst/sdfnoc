import type { Atributo } from "./atributo";
import type { Tabela } from "./tabela";
import type { Regra } from "./regra";

export interface Entidade {
  id: number;
  nome: string;
  especializacao: string | null;
  uuid: string;
  filhos: Entidade[];
  pai?: Entidade | null;
  atributos?: Atributo[];
  tabelas?: Tabela[];
  regras?: Regra[];
}
