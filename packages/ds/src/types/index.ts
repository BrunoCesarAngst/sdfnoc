/**
 * Exports centralizados de tipos TypeScript
 * Re-exporta todos os tipos do Design System de forma organizada
 */

// Tipos comuns compartilhados
export * from "./common";

// Tipos de i18n (do types.ts raiz)
export type {
  Locale,
  MessageKey,
  Messages,
  I18nConfig,
  NumberFormatOptions,
  DateFormatOptions,
  CurrencyFormatOptions,
} from "../types";

// Tipos de configuração de produto
export * from "./product-config";
export * from "./product-configurator";
