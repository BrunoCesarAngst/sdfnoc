import { ref, watch, type Ref } from "vue";

export interface PricingData {
  // Custos de materiais
  custoBase?: number | null;
  adicionaisFabricaComImposto?: number | null;
  adicionaisFabrica?: number | null;
  custoMateriais?: number | null;
  creditoImpostos?: number | null;

  // Custos de instalação
  preInstalacao?: number | null;
  montagem?: number | null;
  aem?: number | null;
  icamento?: number | null;
  comprasDiretas?: number | null;
  custosIndiretos?: number | null;
  adicionaisInstalacao?: number | null;
  custoInstalacao?: number | null;

  // Outros custos
  vendas?: number | null;
  administracao?: number | null;
  frete?: number | null;

  // Totais calculados
  custoTotal?: number | null;
  impostos?: number | null;
  impostosMateriais?: number | null;
  impostosInstalacao?: number | null;
  totalBruto?: number | null;

  // Preços
  precoMateriais?: number | null;
  precoInstalacao?: number | null;
  precoVista?: number | null;

  // Margens
  percentualMateriais?: number | null;
  percentualInstalacao?: number | null;
  resultadoContratacao?: number | null;
  margemContratacao?: number | null;
  custoDireto?: number | null;

  // Adicionais (arrays de itens)
  itensAdicionaisMaterialComImposto?: Array<{ descricao: string; valor: number }>;
  itensAdicionaisMaterial?: Array<{ descricao: string; valor: number }>;
  itensAdicionaisInstalacao?: Array<{ descricao: string; valor: number }>;
}

export interface UseTorqPricingOptions {
  /** Dados de precificação */
  modelValue: PricingData;
  /** Moeda (R$ ou USD) */
  moeda?: string;
  /** Se está habilitado para edição */
  habilitado?: boolean;
  /** Callback quando recalcular */
  onRecalculate?: () => void;
}

export interface UseTorqPricingReturn {
  /** Dados de precificação */
  preco: Ref<PricingData>;
  /** Moeda atual */
  moeda: Ref<string>;
  /** Recalcular valores */
  recalcular: () => void;
  /** Calcular total de adicionais */
  calcularTotalAdicionais: (itens: Array<{ valor: number }> | undefined) => number;
  /** Calcular percentual */
  calcularPercentual: (valor: number, total: number) => number;
}

export function useTorqPricing(options: UseTorqPricingOptions): UseTorqPricingReturn {
  const { modelValue, moeda = "R$", habilitado = true, onRecalculate } = options;

  const preco = ref<PricingData>({ ...modelValue });
  const moedaRef = ref(moeda);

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

  // Recalcular valores
  const recalcular = (): void => {
    if (!habilitado) return;

    // Calcular adicionais de material com impostos
    preco.value.adicionaisFabricaComImposto = calcularTotalAdicionais(
      preco.value.itensAdicionaisMaterialComImposto,
    );

    // Calcular adicionais de material sem impostos
    preco.value.adicionaisFabrica = calcularTotalAdicionais(preco.value.itensAdicionaisMaterial);

    // Calcular adicionais de instalação
    preco.value.adicionaisInstalacao = calcularTotalAdicionais(
      preco.value.itensAdicionaisInstalacao,
    );

    // Calcular custo total (exemplo - ajustar conforme regras de negócio)
    const custoMateriais =
      (preco.value.custoMateriais || 0) +
      (preco.value.adicionaisFabrica || 0) +
      (preco.value.adicionaisFabricaComImposto || 0);

    const custoInstalacaoCalc =
      (preco.value.preInstalacao || 0) +
      (preco.value.montagem || 0) +
      (preco.value.aem || 0) +
      (preco.value.icamento || 0) +
      (preco.value.comprasDiretas || 0) +
      (preco.value.custosIndiretos || 0) +
      (preco.value.adicionaisInstalacao || 0);

    preco.value.custoInstalacao = custoInstalacaoCalc;

    const custoTotalCalc =
      custoMateriais +
      custoInstalacaoCalc +
      (preco.value.vendas || 0) +
      (preco.value.administracao || 0) +
      (preco.value.frete || 0);

    preco.value.custoTotal = custoTotalCalc;

    // Calcular impostos (exemplo - ajustar conforme regras)
    const impostosCalc =
      (preco.value.impostosMateriais || 0) + (preco.value.impostosInstalacao || 0);
    preco.value.impostos = impostosCalc;

    // Calcular total bruto
    preco.value.totalBruto = custoTotalCalc + impostosCalc;

    // Calcular preços (exemplo - ajustar conforme regras)
    if (preco.value.precoMateriais && preco.value.precoInstalacao) {
      preco.value.precoVista =
        (preco.value.precoMateriais || 0) + (preco.value.precoInstalacao || 0);
    }

    // Calcular percentuais
    if (preco.value.precoVista && preco.value.custoTotal) {
      preco.value.percentualMateriais = calcularPercentual(
        preco.value.precoMateriais || 0,
        preco.value.precoVista,
      );
      preco.value.percentualInstalacao = calcularPercentual(
        preco.value.precoInstalacao || 0,
        preco.value.precoVista,
      );
    }

    // Calcular margem (exemplo)
    if (preco.value.precoVista && preco.value.custoTotal) {
      preco.value.resultadoContratacao = preco.value.precoVista - preco.value.custoTotal;
      preco.value.margemContratacao = calcularPercentual(
        preco.value.resultadoContratacao,
        preco.value.precoVista,
      );
    }

    // Callback de recálculo
    if (onRecalculate) {
      onRecalculate();
    }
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
