export interface OpcionalHelp {
  id: number | null;
  descricao: string | null;
  descricaoIngles: string | null;
  descricaoEspanhol: string | null;
  linkPortugues: string | null;
  linkIngles: string | null;
  linkEspanhol: string | null;
}

export type RegraComplementoTipo = "NENHUMA" | "OPCIONAL" | "ATRIBUTO" | string | null;

export interface Opcional {
  id: number;
  codigo: number;
  nome: string;
  habilitado: boolean;
  habilitadoExportacao: boolean;
  mostrarEmTela: boolean;
  aba: string | null;
  naoPermiteComplemento: boolean;
  regraComplemento: RegraComplementoTipo;
  mostrarEmImpressao: boolean;
  help: OpcionalHelp | null;
}
