/**
 * Tipos do Design System
 */

/**
 * Tokens de cor do Design System
 */
export type ColorToken =
  | "gray"
  | "brand"
  | "success"
  | "warning"
  | "danger"
  | "primary"
  | "error"
  | "info";

/**
 * Tons disponíveis para cores (50-950)
 */
export type Tone = 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950;

/**
 * Tipos do sistema de internacionalização (i18n)
 */

/**
 * Locales suportados
 */
export type Locale = "pt-BR" | "en-US" | "es-ES" | "fr-FR" | "de-DE";

/**
 * Chaves de mensagens do sistema
 */
export type MessageKey =
  // Ações gerais
  | "common.ok"
  | "common.cancel"
  | "common.yes"
  | "common.no"
  | "common.close"
  | "common.clear"
  | "common.save"
  | "common.delete"
  | "common.edit"
  | "common.add"
  | "common.remove"
  | "common.search"
  | "common.filter"
  | "common.loading"
  | "common.error"
  | "common.success"
  | "common.warning"
  | "common.info"
  // Skip links
  | "skipLinks.mainContent"
  | "skipLinks.navigation"
  | "skipLinks.search"
  | "skipLinks.footer"
  // Dialog
  | "dialog.confirm"
  | "dialog.alert"
  | "dialog.prompt"
  // DateField
  | "dateField.addDays"
  | "dateField.selectDate"
  | "dateField.placeholder"
  | "dateField.required"
  | "dateField.invalidFormat"
  | "dateField.openCalendar"
  | "dateField.today"
  | "dateField.tomorrow"
  | "dateField.yesterday"
  | "dateField.nextWeek"
  | "dateField.nextMonth"
  | "dateField.shortcuts"
  | "dateField.minDate"
  | "dateField.maxDate"
  | "dateField.invalidRange"
  // DateRange
  | "dateRange.startDate"
  | "dateRange.endDate"
  | "dateRange.today"
  | "dateRange.yesterday"
  | "dateRange.thisWeek"
  | "dateRange.lastWeek"
  | "dateRange.thisMonth"
  | "dateRange.lastMonth"
  | "dateRange.last7Days"
  | "dateRange.last30Days"
  | "dateRange.last90Days"
  | "dateRange.thisYear"
  | "dateRange.custom"
  | "dateRange.shortcuts"
  | "dateRange.invalidRange"
  | "dateRange.startAfterEnd"
  // TextField
  | "textField.required"
  | "textField.invalidFormat"
  | "textField.minLength"
  | "textField.maxLength"
  // ComboField
  | "comboField.noResults"
  | "comboField.search"
  | "comboField.select"
  // DataTable
  | "dataTable.noData"
  | "dataTable.rowsPerPage"
  | "dataTable.of"
  | "dataTable.page"
  | "dataTable.sortAscending"
  | "dataTable.sortDescending"
  | "dataTable.selectAll"
  | "dataTable.selectRow"
  // TreeView
  | "treeView.expand"
  | "treeView.collapse"
  | "treeView.select"
  // ContextMenu
  | "contextMenu.moreOptions"
  // Acessibilidade
  | "a11y.required"
  | "a11y.optional"
  | "a11y.error"
  | "a11y.loading"
  | "a11y.expanded"
  | "a11y.collapsed"
  | "a11y.selected"
  | "a11y.checked"
  | "a11y.unchecked"
  | "a11y.disabled"
  | "a11y.enabled";

/**
 * Dicionário de mensagens por locale
 */
export type Messages = {
  [key in MessageKey]: string;
};

/**
 * Configuração do i18n
 */
export interface I18nConfig {
  /** Locale padrão */
  defaultLocale: Locale;
  /** Locale atual */
  locale: Locale;
  /** Mensagens por locale */
  messages: Record<Locale, Messages>;
  /** Fallback para locale não encontrado */
  fallbackLocale?: Locale;
}

/** Opções de formatação de número */
export interface NumberFormatOptions extends Intl.NumberFormatOptions {
  locale?: Locale;
}

/** Opções de formatação de data */
export interface DateFormatOptions extends Intl.DateTimeFormatOptions {
  locale?: Locale;
}

/** Opções de formatação de moeda */
export interface CurrencyFormatOptions extends Intl.NumberFormatOptions {
  locale?: Locale;
  currency: string;
}
