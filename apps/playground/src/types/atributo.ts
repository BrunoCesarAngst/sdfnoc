export interface Atributo {
  id: number;
  codigo: number;
  indice: number | null;
  nome: string;
  nomeCompleto: string;
  tipoDado: string;
  entidadeId?: number;
  paiId?: number | null;
  paiNome?: string | null;
  codigoRetorno: string;
  auxiliar: boolean;
}
