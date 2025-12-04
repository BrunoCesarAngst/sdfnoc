import { computed, watch, type ComputedRef } from "vue";

export interface PricingData {
  custoBase?: number | null;
  adicionaisFabricaComImposto?: number | null;
  adicionaisFabrica?: number | null;
  custoMateriais?: number | null;
  creditoImpostos?: number | null;
  preInstalacao?: number | null;
  montagem?: number | null;
  aem?: number | null;
  icamento?: number | null;
  comprasDiretas?: number | null;
  custosIndiretos?: number | null;
  adicionaisInstalacao?: number | null;
  custoInstalacao?: number | null;
  vendas?: number | null;
  administracao?: number | null;
  frete?: number | null;
  custoTotal?: number | null;
  impostos?: number | null;
  impostosMateriais?: number | null;
  impostosInstalacao?: number | null;
  totalBruto?: number | null;
  precoMateriais?: number | null;
  precoInstalacao?: number | null;
  precoVista?: number | null;
  percentualMateriais?: number | null;
  percentualInstalacao?: number | null;
  resultadoContratacao?: number | null;
  margemContratacao?: number | null;
  custoDireto?: number | null;
  itensAdicionaisMaterialComImposto?: Array<{ descricao: string; valor: number }>;
  itensAdicionaisMaterial?: Array<{ descricao: string; valor: number }>;
  itensAdicionaisInstalacao?: Array<{ descricao: string; valor: number }>;
}

export interface UseTorqPricingOptions {
  modelValue: PricingData;
  moeda?: string;
  habilitado?: boolean;
  onRecalculate?: () => void;
  /** Props controladas para tornar o componente stateless */
  onUpdatePreco?: (value: PricingData) => void;
  onUpdateMoeda?: (value: string) => void;
}

export interface UseTorqPricingReturn {
  preco: ComputedRef<PricingData>;
  moeda: ComputedRef<string>;
  recalcular: () => void;
  calcularTotalAdicionais: (itens: Array<{ valor: number }> | undefined) => number;
  calcularPercentual: (valor: number, total: number) => number;
}

export function useTorqPricing(options: UseTorqPricingOptions): UseTorqPricingReturn {
  const {
    modelValue,
    moeda = "R$",
    habilitado = true,
    onRecalculate,
    onUpdatePreco,
    onUpdateMoeda,
  } = options;

  // ===== estado controlado (stateless pattern) =====
  const preco = computed({
    get: () => modelValue,
    set: (v) => onUpdatePreco?.(v),
  });

  const moedaRef = computed({
    get: () => moeda,
    set: (v) => onUpdateMoeda?.(v),
  });

  // Calcular total de adicionais
  const calcularTotalAdicionais = (itens: Array<{ valor: number }> | undefined): number => {
    if (!itens || itens.length === 0) return 0;
    return itens.reduce((total, item) => total + (item.valor || 0), 0);
  };

  // Calcular percentual
  const calcularPercentual = (valor: number, total: number): number => {
    if (!total || total === 0) return 0;
    return (valor / total) * 100;
  };

  // ===== métodos =====
  const recalcular = (): void => {
    if (!habilitado) return;

    const updated = { ...preco.value };

    // Calcular adicionais
    updated.adicionaisFabricaComImposto = calcularTotalAdicionais(
      updated.itensAdicionaisMaterialComImposto,
    );
    updated.adicionaisFabrica = calcularTotalAdicionais(updated.itensAdicionaisMaterial);
    updated.adicionaisInstalacao = calcularTotalAdicionais(updated.itensAdicionaisInstalacao);

    // Calcular custo total
    const custoMateriais =
      (updated.custoMateriais || 0) +
      (updated.adicionaisFabrica || 0) +
      (updated.adicionaisFabricaComImposto || 0);

    const custoInstalacaoCalc =
      (updated.preInstalacao || 0) +
      (updated.montagem || 0) +
      (updated.aem || 0) +
      (updated.icamento || 0) +
      (updated.comprasDiretas || 0) +
      (updated.custosIndiretos || 0) +
      (updated.adicionaisInstalacao || 0);

    updated.custoInstalacao = custoInstalacaoCalc;

    const custoTotalCalc =
      custoMateriais +
      custoInstalacaoCalc +
      (updated.vendas || 0) +
      (updated.administracao || 0) +
      (updated.frete || 0);

    updated.custoTotal = custoTotalCalc;

    // Calcular impostos
    const impostosCalc = (updated.impostosMateriais || 0) + (updated.impostosInstalacao || 0);
    updated.impostos = impostosCalc;
    updated.totalBruto = custoTotalCalc + impostosCalc;

    // Calcular preços
    if (updated.precoMateriais && updated.precoInstalacao) {
      updated.precoVista = (updated.precoMateriais || 0) + (updated.precoInstalacao || 0);
    }

    // Calcular percentuais
    if (updated.precoVista && updated.custoTotal) {
      updated.percentualMateriais = calcularPercentual(
        updated.precoMateriais || 0,
        updated.precoVista,
      );
      updated.percentualInstalacao = calcularPercentual(
        updated.precoInstalacao || 0,
        updated.precoVista,
      );
    }

    // Calcular margem
    if (updated.precoVista && updated.custoTotal) {
      updated.resultadoContratacao = updated.precoVista - updated.custoTotal;
      updated.margemContratacao = calcularPercentual(
        updated.resultadoContratacao,
        updated.precoVista,
      );
    }

    // Atualizar estado
    onUpdatePreco?.(updated);

    // Callback de recálculo
    onRecalculate?.();
  };

  // Observar mudanças nos valores para recalcular
  watch(
    () => [
      preco.value.custoMateriais,
      preco.value.preInstalacao,
      preco.value.montagem,
      preco.value.aem,
      preco.value.icamento,
      preco.value.comprasDiretas,
      preco.value.custosIndiretos,
      preco.value.vendas,
      preco.value.administracao,
      preco.value.frete,
      preco.value.itensAdicionaisMaterialComImposto,
      preco.value.itensAdicionaisMaterial,
      preco.value.itensAdicionaisInstalacao,
    ],
    () => {
      recalcular();
    },
    { deep: true },
  );

  return {
    preco,
    moeda: moedaRef,
    recalcular,
    calcularTotalAdicionais,
    calcularPercentual,
  };
}
