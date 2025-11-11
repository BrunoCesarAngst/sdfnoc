/**
 * Tipo de módulo no sistema de configuração
 */
export type ModuleType = "mechanical" | "electrical" | "hydraulic";

/**
 * Componente mecânico - representa peças estruturais e mecânicas
 */
export interface MechanicalPart {
  id: string;
  nome: string;
  material: string;
  acabamento: string;
  dimensoes: {
    comprimentoMm: number;
    larguraMm: number;
    alturaMm: number;
  };
  pesoKg: number;
  toleranciaISO: string;
  custoUnitarioBRL: number;
  fornecedor: string;
  prazoEntregaDias: number;
}

/**
 * Módulo elétrico - componentes e sistemas elétricos
 */
export interface ElectricalModule {
  id: string;
  nome: string;
  tipo: string;
  tensaoV: number;
  correnteA: number;
  potenciaW: number;
  fase: "monofásico" | "bifásico" | "trifásico";
  grauProtecaoIP: string;
  certificacoes: string[];
  custoUnitarioBRL: number;
  pesoKg: number;
  fornecedor: string;
  prazoEntregaDias: number;
}

/**
 * Módulo hidráulico - componentes de sistemas hidráulicos
 */
export interface HydraulicModule {
  id: string;
  nome: string;
  tipo: string;
  pressaoNominalBar: number;
  pressaoMaxBar: number;
  vazaoLPM: number;
  fluidoCompativel: string[];
  conexao: string;
  materialVedacao: string;
  custoUnitarioBRL: number;
  pesoKg: number;
  fornecedor: string;
  prazoEntregaDias: number;
}

/**
 * Item do BOM (Bill of Materials) - Lista de materiais
 */
export interface BomItem {
  id: string;
  codigo: string;
  descricao: string;
  tipo: ModuleType;
  quantidade: number;
  unidade: string;
  custoUnitarioBRL: number;
  custoTotalBRL: number;
  fornecedor: string;
  prazoEntregaDias: number;
  observacoes?: string;
}

/**
 * Configuração completa de produto
 */
export interface ProductConfig {
  id: string;
  nome: string;
  sku: string;
  descricao: string;
  dataCriacao: string;
  dataAtualizacao: string;
  versao: string;
  status: "rascunho" | "em_revisao" | "aprovado" | "obsoleto";
  modulos: {
    mecanicos: MechanicalPart[];
    eletricos: ElectricalModule[];
    hidraulicos: HydraulicModule[];
  };
  bom: BomItem[];
  custoTotalBRL: number;
  pesoTotalKg: number;
  prazoEntregaDias: number;
  responsavel: {
    nome: string;
    email: string;
    departamento: string;
  };
  cliente?: {
    nome: string;
    cnpj: string;
    projeto: string;
  };
  observacoes?: string;
}
