export type AtualizacaoMotorTipo = "RegraMotor" | "TabelaMotor" | string;

export interface AtualizacaoMotor {
  idCampo: number;
  codigo: number;
  nome: string;
  tipo: AtualizacaoMotorTipo;
  removendo: boolean;
  uuidEntidade: string;
  usuario: string;
  score: number;
  dataEvento: string;
}
