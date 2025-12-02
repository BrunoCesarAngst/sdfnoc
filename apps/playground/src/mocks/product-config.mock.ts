import { faker } from "@faker-js/faker";
import type {
  MechanicalPart,
  ElectricalModule,
  HydraulicModule,
  BomItem,
  ProductConfig,
  ModuleType,
} from "@/types";

// Configurar faker para português BR e seed reprodutível
faker.locale = "pt_BR";
faker.seed(12345);

// ============================================================================
// LISTAS REALISTAS EM PORTUGUÊS-BR
// ============================================================================

const MATERIAIS_MECANICOS = [
  "Aço Inox 304",
  "Aço Inox 316",
  "Aço Carbono 1020",
  "Aço Carbono 1045",
  "Alumínio 6061",
  "Alumínio 7075",
  "Bronze",
  "Latão",
  "Polipropileno",
  "Nylon 6",
  "PTFE",
  "Ferro Fundido",
];

const ACABAMENTOS = [
  "Natural",
  "Polido",
  "Anodizado",
  "Zincado",
  "Niquelado",
  "Pintado Epóxi",
  "Pintado Poliuretano",
  "Cromado",
  "Jateado",
  "Oxidado Negro",
];

const TOLERANCIAS_ISO = ["ISO 2768-f", "ISO 2768-m", "ISO 2768-c", "ISO 2768-v"];

const FORNECEDORES = [
  "Metalúrgica São Paulo Ltda",
  "Indústria Mecânica Brasileira S.A.",
  "Eletrotécnica Nacional",
  "Hidráulica Sul Ltda",
  "Componentes Industriais do Brasil",
  "Automação Avançada S.A.",
  "Válvulas e Conexões Ltda",
];

const TIPOS_ELETRICOS = [
  "Motor Elétrico",
  "Controlador CLP",
  "Inversor de Frequência",
  "Sensor Indutivo",
  "Sensor Capacitivo",
  "Relé de Segurança",
  "Contator",
  "Disjuntor",
  "Fonte de Alimentação",
];

const GRAUS_IP = ["IP20", "IP54", "IP65", "IP67", "IP68"];

const CERTIFICACOES = ["CE", "UL", "NR12", "INMETRO", "ISO 9001", "IEC 61508"];

const TIPOS_HIDRAULICOS = [
  "Bomba Hidráulica",
  "Válvula Direcional",
  "Válvula de Pressão",
  "Cilindro Hidráulico",
  "Mangueira Hidráulica",
  "Conexão Rápida",
  "Filtro de Linha",
  "Acumulador",
  "Reservatório",
];

const FLUIDOS_HIDRAULICOS = [
  "Óleo Mineral ISO VG 32",
  "Óleo Mineral ISO VG 46",
  "Óleo Mineral ISO VG 68",
  "Óleo Sintético",
  "Fluido Biodegradável",
];

const CONEXOES = ['NPT 1/4"', 'NPT 1/2"', 'NPT 3/4"', 'BSP 1/2"', 'BSP 3/4"', "SAE 6", "SAE 8"];

const MATERIAIS_VEDACAO = ["NBR", "Viton", "PTFE", "Silicone", "EPDM"];

const UNIDADES = ["unidade", "metro", "kg", "litro", "par"];

const DEPARTAMENTOS = ["Engenharia", "Projetos", "Produção", "Qualidade", "P&D"];

const STATUS_OPTIONS: Array<"rascunho" | "em_revisao" | "aprovado" | "obsoleto"> = [
  "rascunho",
  "em_revisao",
  "aprovado",
  "obsoleto",
];

const FASES: Array<"monofásico" | "bifásico" | "trifásico"> = [
  "monofásico",
  "bifásico",
  "trifásico",
];

// ============================================================================
// FUNÇÕES UTILITÁRIAS
// ============================================================================

/**
 * Formata número como moeda brasileira
 */
function currencyBRL(value: number): number {
  return Math.round(value * 100) / 100;
}

/**
 * Gera dimensões realistas em milímetros
 */
function gerarDimensoes() {
  return {
    comprimentoMm: faker.number.int({ min: 50, max: 2000 }),
    larguraMm: faker.number.int({ min: 30, max: 1000 }),
    alturaMm: faker.number.int({ min: 20, max: 800 }),
  };
}

// ============================================================================
// GERADORES DE COMPONENTES
// ============================================================================

/**
 * Gera uma peça mecânica realista
 */
export function generateMechanicalPart(): MechanicalPart {
  const custo = currencyBRL(faker.number.float({ min: 50, max: 5000, fractionDigits: 2 }));
  const peso = currencyBRL(faker.number.float({ min: 0.5, max: 50, fractionDigits: 2 }));

  return {
    id: faker.string.uuid(),
    nome: `Peça Mecânica ${faker.commerce.productName()}`,
    material: faker.helpers.arrayElement(MATERIAIS_MECANICOS),
    acabamento: faker.helpers.arrayElement(ACABAMENTOS),
    dimensoes: gerarDimensoes(),
    pesoKg: peso,
    toleranciaISO: faker.helpers.arrayElement(TOLERANCIAS_ISO),
    custoUnitarioBRL: custo,
    fornecedor: faker.helpers.arrayElement(FORNECEDORES),
    prazoEntregaDias: faker.number.int({ min: 5, max: 60 }),
  };
}

/**
 * Gera um módulo elétrico realista
 */
export function generateElectricalModule(): ElectricalModule {
  const tensao = faker.helpers.arrayElement([12, 24, 110, 220, 380, 440]);
  const corrente = currencyBRL(faker.number.float({ min: 0.5, max: 50, fractionDigits: 2 }));
  const potencia = currencyBRL(tensao * corrente);
  const fase = tensao >= 380 ? "trifásico" : faker.helpers.arrayElement(FASES);

  return {
    id: faker.string.uuid(),
    nome: faker.helpers.arrayElement(TIPOS_ELETRICOS),
    tipo: faker.helpers.arrayElement(TIPOS_ELETRICOS),
    tensaoV: tensao,
    correnteA: corrente,
    potenciaW: potencia,
    fase,
    grauProtecaoIP: faker.helpers.arrayElement(GRAUS_IP),
    certificacoes: faker.helpers.arrayElements(CERTIFICACOES, { min: 1, max: 3 }),
    custoUnitarioBRL: currencyBRL(faker.number.float({ min: 200, max: 8000, fractionDigits: 2 })),
    pesoKg: currencyBRL(faker.number.float({ min: 1, max: 30, fractionDigits: 2 })),
    fornecedor: faker.helpers.arrayElement(FORNECEDORES),
    prazoEntregaDias: faker.number.int({ min: 10, max: 90 }),
  };
}

/**
 * Gera um módulo hidráulico realista
 */
export function generateHydraulicModule(): HydraulicModule {
  const pressaoNominal = faker.helpers.arrayElement([100, 150, 200, 250, 315]);
  const pressaoMax = pressaoNominal + faker.number.int({ min: 20, max: 50 });

  return {
    id: faker.string.uuid(),
    nome: faker.helpers.arrayElement(TIPOS_HIDRAULICOS),
    tipo: faker.helpers.arrayElement(TIPOS_HIDRAULICOS),
    pressaoNominalBar: pressaoNominal,
    pressaoMaxBar: pressaoMax,
    vazaoLPM: currencyBRL(faker.number.float({ min: 5, max: 200, fractionDigits: 1 })),
    fluidoCompativel: faker.helpers.arrayElements(FLUIDOS_HIDRAULICOS, { min: 1, max: 3 }),
    conexao: faker.helpers.arrayElement(CONEXOES),
    materialVedacao: faker.helpers.arrayElement(MATERIAIS_VEDACAO),
    custoUnitarioBRL: currencyBRL(faker.number.float({ min: 300, max: 10000, fractionDigits: 2 })),
    pesoKg: currencyBRL(faker.number.float({ min: 2, max: 80, fractionDigits: 2 })),
    fornecedor: faker.helpers.arrayElement(FORNECEDORES),
    prazoEntregaDias: faker.number.int({ min: 15, max: 120 }),
  };
}

/**
 * Gera um item de BOM baseado em um componente
 */
export function generateBomItem(
  tipo: ModuleType,
  nome: string,
  custoUnit: number,
  fornecedor: string,
  prazo: number,
): BomItem {
  const quantidade = faker.number.int({ min: 1, max: 10 });
  const custoTotal = currencyBRL(custoUnit * quantidade);

  return {
    id: faker.string.uuid(),
    codigo: faker.string.alphanumeric({ length: 10, casing: "upper" }),
    descricao: nome,
    tipo,
    quantidade,
    unidade: faker.helpers.arrayElement(UNIDADES),
    custoUnitarioBRL: custoUnit,
    custoTotalBRL: custoTotal,
    fornecedor,
    prazoEntregaDias: prazo,
    observacoes: faker.datatype.boolean() ? faker.lorem.sentence() : undefined,
  };
}

/**
 * Gera uma configuração completa de produto
 */
export function generateProductConfig(): ProductConfig {
  // Gerar componentes
  const numMecanicos = faker.number.int({ min: 2, max: 5 });
  const numEletricos = faker.number.int({ min: 1, max: 3 });
  const numHidraulicos = faker.number.int({ min: 1, max: 4 });

  const mecanicos = Array.from({ length: numMecanicos }, () => generateMechanicalPart());
  const eletricos = Array.from({ length: numEletricos }, () => generateElectricalModule());
  const hidraulicos = Array.from({ length: numHidraulicos }, () => generateHydraulicModule());

  // Gerar BOM
  const bom: BomItem[] = [
    ...mecanicos.map((m) =>
      generateBomItem("mechanical", m.nome, m.custoUnitarioBRL, m.fornecedor, m.prazoEntregaDias),
    ),
    ...eletricos.map((e) =>
      generateBomItem("electrical", e.nome, e.custoUnitarioBRL, e.fornecedor, e.prazoEntregaDias),
    ),
    ...hidraulicos.map((h) =>
      generateBomItem("hydraulic", h.nome, h.custoUnitarioBRL, h.fornecedor, h.prazoEntregaDias),
    ),
  ];

  // Calcular totalizadores
  const custoTotal = currencyBRL(bom.reduce((sum, item) => sum + item.custoTotalBRL, 0));
  const pesoTotal = currencyBRL(
    mecanicos.reduce((sum, m) => sum + m.pesoKg, 0) +
      eletricos.reduce((sum, e) => sum + e.pesoKg, 0) +
      hidraulicos.reduce((sum, h) => sum + h.pesoKg, 0),
  );
  const prazoMax = Math.max(...bom.map((item) => item.prazoEntregaDias));

  const dataCriacao = faker.date.past({ years: 1 });
  const dataAtualizacao = faker.date.between({ from: dataCriacao, to: new Date() });

  return {
    id: faker.string.uuid(),
    nome: `Configuração ${faker.commerce.productName()}`,
    sku: `SKU-${faker.string.alphanumeric({ length: 8, casing: "upper" })}`,
    descricao: faker.commerce.productDescription(),
    dataCriacao: dataCriacao.toISOString(),
    dataAtualizacao: dataAtualizacao.toISOString(),
    versao: `${faker.number.int({ min: 1, max: 5 })}.${faker.number.int({ min: 0, max: 9 })}.${faker.number.int({ min: 0, max: 99 })}`,
    status: faker.helpers.arrayElement(STATUS_OPTIONS),
    modulos: {
      mecanicos,
      eletricos,
      hidraulicos,
    },
    bom,
    custoTotalBRL: custoTotal,
    pesoTotalKg: pesoTotal,
    prazoEntregaDias: prazoMax,
    responsavel: {
      nome: faker.person.fullName(),
      email: faker.internet.email(),
      departamento: faker.helpers.arrayElement(DEPARTAMENTOS),
    },
    cliente: faker.datatype.boolean()
      ? {
          nome: faker.company.name(),
          cnpj: faker.string.numeric({ length: 14 }),
          projeto: `Projeto ${faker.commerce.productAdjective()}`,
        }
      : undefined,
    observacoes: faker.datatype.boolean() ? faker.lorem.paragraph() : undefined,
  };
}

/**
 * Gera múltiplas configurações de produtos
 */
export function generateProductConfigs(count: number = 10): ProductConfig[] {
  return Array.from({ length: count }, () => generateProductConfig());
}
