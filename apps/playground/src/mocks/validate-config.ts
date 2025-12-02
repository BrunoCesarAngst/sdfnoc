import type { ProductConfig } from "@/types";

/**
 * Resultado da validação de configuração
 */
export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

/**
 * Valida uma configuração de produto aplicando regras de negócio
 */
export function validateConfig(cfg: ProductConfig): ValidationResult {
  const errors: string[] = [];

  // Regra 1: Verificar incompatibilidade de conexões
  // Se houver componentes hidráulicos com conexões diferentes, avisar
  const conexoes = cfg.modulos.hidraulicos.map((h) => h.conexao);
  const conexoesUnicas = new Set(conexoes);
  if (conexoesUnicas.size > 2) {
    errors.push(
      `Aviso: Existem ${conexoesUnicas.size} tipos diferentes de conexões hidráulicas. Isso pode causar incompatibilidade e necessidade de adaptadores.`,
    );
  }

  // Regra 2: Tensão vs Fase
  cfg.modulos.eletricos.forEach((modulo, index) => {
    if (modulo.tensaoV >= 380 && modulo.fase === "monofásico") {
      errors.push(
        `Erro no módulo elétrico #${index + 1} "${modulo.nome}": Tensão de ${modulo.tensaoV}V não é compatível com sistema monofásico.`,
      );
    }
    if (modulo.tensaoV < 220 && modulo.fase === "trifásico") {
      errors.push(
        `Aviso no módulo elétrico #${index + 1} "${modulo.nome}": Tensão de ${modulo.tensaoV}V é incomum para sistema trifásico.`,
      );
    }
  });

  // Regra 3: Pressão mínima de segurança
  cfg.modulos.hidraulicos.forEach((modulo, index) => {
    const margemSeguranca = modulo.pressaoMaxBar - modulo.pressaoNominalBar;
    if (margemSeguranca < 20) {
      errors.push(
        `Aviso no módulo hidráulico #${index + 1} "${modulo.nome}": Margem de segurança de pressão muito baixa (${margemSeguranca} bar). Recomendado mínimo de 20 bar.`,
      );
    }
  });

  // Regra 4: Custo e peso calculados conferem com BOM
  const custoCalculadoBOM = cfg.bom.reduce((sum, item) => sum + item.custoTotalBRL, 0);
  const toleranciaCusto = Math.abs(custoCalculadoBOM - cfg.custoTotalBRL);
  const toleranciaPercentual = (toleranciaCusto / custoCalculadoBOM) * 100;

  if (toleranciaPercentual > 0.5) {
    errors.push(
      `Erro: Custo total declarado (R$ ${cfg.custoTotalBRL.toFixed(2)}) difere do calculado pelo BOM (R$ ${custoCalculadoBOM.toFixed(2)}) em ${toleranciaPercentual.toFixed(2)}%. Tolerância máxima: 0.5%.`,
    );
  }

  // Regra 5: Verificar se há componentes suficientes
  if (cfg.modulos.mecanicos.length === 0) {
    errors.push("Erro: Configuração não possui nenhum componente mecânico.");
  }

  if (cfg.modulos.eletricos.length === 0 && cfg.modulos.hidraulicos.length === 0) {
    errors.push(
      "Aviso: Configuração não possui componentes elétricos nem hidráulicos. Verifique se está completa.",
    );
  }

  // Regra 6: Status e responsável
  if (cfg.status === "aprovado" && !cfg.responsavel.email.includes("@")) {
    errors.push("Erro: Configuração aprovada deve ter e-mail válido do responsável.");
  }

  // Regra 7: Prazo realista
  if (cfg.prazoEntregaDias > 180) {
    errors.push(
      `Aviso: Prazo de entrega muito longo (${cfg.prazoEntregaDias} dias). Considere revisar fornecedores ou componentes.`,
    );
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
