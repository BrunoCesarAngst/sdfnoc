export interface ServicoFilial {
  id: number;
  codigo: string;
  nome: string;
  nomeIngles: string;
  nomeEspanhol: string;
  nomeInternacionalizado?: string;
}

export interface Servico {
  id: number;
  uuid: string;
  codigoServico: string;
  texto: string;
  textoIngles: string;
  textoEspanhol: string;
  nome: string;
  nomeIngles: string;
  nomeEspanhol: string;
  apenasGeor: boolean;
  filiais: ServicoFilial[];
}
