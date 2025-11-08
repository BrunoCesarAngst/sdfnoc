export interface RegraEscopo {
  id: number;
  codigo: number;
  nome: string;
}

export interface RegraEntidadeResumo {
  id: number;
  uuid: string;
  nome: string;
  especializacao: string | null;
}

export interface Regra {
  id: number;
  uuid: string;
  codigo: number;
  nome: string;
  conteudo: string;
  desabilitada: boolean;
  escopos: RegraEscopo[];
  entidade: RegraEntidadeResumo | null;
}
