/**
 * Exports de internacionalização (i18n)
 * Sistema de tradução e formatação do Design System
 */

// Composables de i18n
export { useI18n, initI18n } from "../i18n";
export { useTorqIntl } from "../useTorqIntl";

// Tipos de i18n
export type {
  Locale,
  MessageKey,
  Messages,
  I18nConfig,
  NumberFormatOptions,
  DateFormatOptions,
  CurrencyFormatOptions,
} from "../types";

// Mensagens traduzidas
export { ptBR, enUS } from "../messages";
