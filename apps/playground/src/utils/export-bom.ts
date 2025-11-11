import type { ProductConfig } from "@/types";

/**
 * Estrutura simplificada do BOM para exportação
 */
export interface BomExport {
  sku: string;
  nome: string;
  dataCriacao: string;
  itens: Array<{
    codigo: string;
    descricao: string;
    tipo: string;
    quantidade: number;
    unidade: string;
    custoUnitario: number;
    custoTotal: number;
    fornecedor: string;
    prazo: number;
  }>;
  totalizadores: {
    custoTotal: number;
    pesoTotal: number;
    prazoMaximo: number;
    quantidadeItens: number;
  };
}

/**
 * Exporta BOM em formato JSON simplificado
 */
export function exportBom(cfg: ProductConfig): BomExport {
  return {
    sku: cfg.sku,
    nome: cfg.nome,
    dataCriacao: cfg.dataCriacao,
    itens: cfg.bom.map((item) => ({
      codigo: item.codigo,
      descricao: item.descricao,
      tipo: item.tipo,
      quantidade: item.quantidade,
      unidade: item.unidade,
      custoUnitario: item.custoUnitarioBRL,
      custoTotal: item.custoTotalBRL,
      fornecedor: item.fornecedor,
      prazo: item.prazoEntregaDias,
    })),
    totalizadores: {
      custoTotal: cfg.custoTotalBRL,
      pesoTotal: cfg.pesoTotalKg,
      prazoMaximo: cfg.prazoEntregaDias,
      quantidadeItens: cfg.bom.length,
    },
  };
}

/**
 * Baixa o BOM como arquivo JSON
 */
export function downloadBomJSON(cfg: ProductConfig): void {
  const bomData = exportBom(cfg);
  const json = JSON.stringify(bomData, null, 2);
  const blob = new Blob([json], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `BOM_${cfg.sku}_${new Date().toISOString().split("T")[0]}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
