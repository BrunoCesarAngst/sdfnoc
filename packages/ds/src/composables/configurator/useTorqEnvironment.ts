import { computed, type ComputedRef } from "vue";

export interface UseTorqEnvironmentOptions {
  /** URL base para ambiente QA */
  qaUrl?: string;
  /** URL base para ambiente de produção */
  productionUrl?: string;
  /** Domínios que indicam ambiente QA */
  qaDomains?: string[];
  /** Domínios que indicam ambiente de produção */
  productionDomains?: string[];
}

export interface UseTorqEnvironmentReturn {
  /** Se está em ambiente QA */
  isQA: ComputedRef<boolean>;
  /** Se está em ambiente de produção */
  isProduction: ComputedRef<boolean>;
  /** Ambiente atual */
  environment: ComputedRef<"qa" | "production" | "development" | "unknown">;
  /** URL base do ambiente atual */
  baseUrl: ComputedRef<string>;
  /** Construir URL para um recurso */
  buildUrl: (path: string) => string;
}

/**
 * Composable para detectar e trabalhar com ambientes (QA, produção, desenvolvimento)
 */
export function useTorqEnvironment(
  options: UseTorqEnvironmentOptions = {},
): UseTorqEnvironmentReturn {
  const {
    qaUrl = "https://rules-editor-qa.br.tkelevator.com",
    productionUrl = "https://rules-editor.br.tkelevator.com",
    qaDomains = ["-qa.", "localhost", "127.0.0.1", "dev.", "staging"],
    productionDomains = ["rules-editor.br.tkelevator.com"],
  } = options;

  // Detectar ambiente baseado na URL atual
  const environment = computed<"qa" | "production" | "development" | "unknown">(() => {
    if (typeof window === "undefined") return "unknown";

    const href = window.location.href.toLowerCase();

    // Verificar se é QA/desenvolvimento
    const isQADomain = qaDomains.some((domain) => href.includes(domain.toLowerCase()));
    if (isQADomain) {
      return href.includes("localhost") || href.includes("127.0.0.1") ? "development" : "qa";
    }

    // Verificar se é produção
    const isProductionDomain = productionDomains.some((domain) =>
      href.includes(domain.toLowerCase()),
    );
    if (isProductionDomain) {
      return "production";
    }

    return "unknown";
  });

  const isQA = computed(() => {
    return environment.value === "qa" || environment.value === "development";
  });

  const isProduction = computed(() => {
    return environment.value === "production";
  });

  const baseUrl = computed(() => {
    if (isQA.value) return qaUrl;
    return productionUrl;
  });

  const buildUrl = (path: string): string => {
    const base = baseUrl.value;
    // Garantir que path começa com /
    const normalizedPath = path.startsWith("/") ? path : `/${path}`;
    return `${base}${normalizedPath}`;
  };

  return {
    isQA,
    isProduction,
    environment,
    baseUrl,
    buildUrl,
  };
}
