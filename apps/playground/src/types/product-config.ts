// ============================================================================
// TIPOS PARA CONFIGURAÇÕES DE PRODUTOS INDUSTRIAIS (PT-BR)
// ============================================================================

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
  material: string; // ex: "Aço Inox 304", "Alumínio 6061"
  acabamento: string; // ex: "Polido", "Anodizado", "Pintado"
  dimensoes: {
    comprimentoMm: number;
    larguraMm: number;
    alturaMm: number;
  };
  pesoKg: number;
  toleranciaISO: string; // ex: "ISO 2768-m"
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
  tipo: string; // ex: "Motor", "Controlador", "Sensor"
  tensaoV: number; // tensão em volts
  correnteA: number; // corrente em amperes
  potenciaW: number; // potência em watts
  fase: "monofásico" | "bifásico" | "trifásico";
  grauProtecaoIP: string; // ex: "IP65", "IP67"
  certificacoes: string[]; // ex: ["CE", "UL", "NR12"]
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
  tipo: string; // ex: "Bomba", "Válvula", "Cilindro", "Mangueira"
  pressaoNominalBar: number;
  pressaoMaxBar: number;
  vazaoLPM: number; // litros por minuto
  fluidoCompativel: string[]; // ex: ["Óleo Mineral", "Óleo Sintético"]
  conexao: string; // ex: "NPT 1/2\"", "BSP 3/4\""
  materialVedacao: string; // ex: "NBR", "Viton", "PTFE"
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
  codigo: string; // código de referência
  descricao: string;
  tipo: ModuleType;
  quantidade: number;
  unidade: string; // ex: "unidade", "metro", "kg"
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
  sku: string; // código SKU único
  descricao: string;
  dataCriacao: string; // ISO string
  dataAtualizacao: string; // ISO string
  versao: string;
  status: "rascunho" | "em_revisao" | "aprovado" | "obsoleto";

  // Módulos componentes
  modulos: {
    mecanicos: MechanicalPart[];
    eletricos: ElectricalModule[];
    hidraulicos: HydraulicModule[];
  };

  // BOM consolidado
  bom: BomItem[];

  // Totalizadores
  custoTotalBRL: number;
  pesoTotalKg: number;
  prazoEntregaDias: number; // maior prazo entre todos componentes

  // Metadados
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
