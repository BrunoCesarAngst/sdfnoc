/**
 * Composable para formatação usando Intl API
 * Formata números, datas e moedas de acordo com o locale
 */
import { computed } from 'vue';
import { useI18n } from './i18n';
import type { NumberFormatOptions, DateFormatOptions, CurrencyFormatOptions } from './types';

export function useIntl() {
  const { locale } = useI18n();

  const intlLocale = computed(() => locale.value);

  const formatNumber = (value: number, options?: NumberFormatOptions): string => {
    const localeToUse = options?.locale || intlLocale.value;
    try {
      return new Intl.NumberFormat(localeToUse, options).format(value);
    } catch (error) {
      console.warn('[useIntl] Erro ao formatar número:', error);
      return String(value);
    }
  };

  const formatDate = (value: Date | string | number, options?: DateFormatOptions): string => {
    const localeToUse = options?.locale || intlLocale.value;
    const date = value instanceof Date ? value : new Date(value);
    try {
      return new Intl.DateTimeFormat(localeToUse, options).format(date);
    } catch (error) {
      console.warn('[useIntl] Erro ao formatar data:', error);
      return String(value);
    }
  };

  const formatCurrency = (value: number, options: CurrencyFormatOptions): string => {
    const localeToUse = options.locale || intlLocale.value;
    try {
      return new Intl.NumberFormat(localeToUse, {
        style: 'currency',
        ...options,
      }).format(value);
    } catch (error) {
      console.warn('[useIntl] Erro ao formatar moeda:', error);
      return String(value);
    }
  };

  const formatPercent = (value: number, options?: NumberFormatOptions): string => {
    const localeToUse = options?.locale || intlLocale.value;
    try {
      return new Intl.NumberFormat(localeToUse, {
        style: 'percent',
        ...options,
      }).format(value);
    } catch (error) {
      console.warn('[useIntl] Erro ao formatar porcentagem:', error);
      return String(value);
    }
  };

  const formatRelativeTime = (
    value: Date | string | number,
    options?: Intl.RelativeTimeFormatOptions & { locale?: string }
  ): string => {
    const localeToUse = (options?.locale as string) || intlLocale.value;
    const date = value instanceof Date ? value : new Date(value);
    const now = new Date();

    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    const diffInMinutes = Math.floor(diffInSeconds / 60);
    const diffInHours = Math.floor(diffInMinutes / 60);
    const diffInDays = Math.floor(diffInHours / 24);
    const diffInMonths = Math.floor(diffInDays / 30);
    const diffInYears = Math.floor(diffInDays / 365);

    try {
      // @ts-expect-error - API pode não existir em tipos mais antigos
      const rtf = new Intl.RelativeTimeFormat(localeToUse, options);
      if (Math.abs(diffInYears) >= 1) return rtf.format(-diffInYears, 'year');
      if (Math.abs(diffInMonths) >= 1) return rtf.format(-diffInMonths, 'month');
      if (Math.abs(diffInDays) >= 1) return rtf.format(-diffInDays, 'day');
      if (Math.abs(diffInHours) >= 1) return rtf.format(-diffInHours, 'hour');
      if (Math.abs(diffInMinutes) >= 1) return rtf.format(-diffInMinutes, 'minute');
      return rtf.format(-diffInSeconds, 'second');
    } catch (error) {
      console.warn('[useIntl] Erro ao formatar data relativa:', error);
      return formatDate(date);
    }
  };

  const formatDateRange = (
    startDate: Date | string | number,
    endDate: Date | string | number,
    options?: DateFormatOptions
  ): string => {
    const localeToUse = options?.locale || intlLocale.value;
    const start = startDate instanceof Date ? startDate : new Date(startDate);
    const end = endDate instanceof Date ? endDate : new Date(endDate);
    try {
      // @ts-expect-error - formatRange pode não estar nos tipos TS antigos
      return new Intl.DateTimeFormat(localeToUse, options).formatRange(start, end);
    } catch (error) {
      console.warn('[useIntl] Erro ao formatar intervalo de datas:', error);
      return `${formatDate(start, options)} - ${formatDate(end, options)}`;
    }
  };

  const formatCompactNumber = (value: number, options?: NumberFormatOptions): string => {
    const localeToUse = options?.locale || intlLocale.value;
    try {
      return new Intl.NumberFormat(localeToUse, {
        notation: 'compact',
        ...options,
      }).format(value);
    } catch (error) {
      console.warn('[useIntl] Erro ao formatar número compacto:', error);
      return formatNumber(value, options);
    }
  };

  const formatList = (
    items: string[],
    options?: any & { locale?: string }
  ): string => {
    const localeToUse = (options?.locale as string) || intlLocale.value;
    try {
      // @ts-expect-error - ListFormat pode não estar nos tipos TS antigos
      return new Intl.ListFormat(localeToUse, options).format(items);
    } catch (error) {
      console.warn('[useIntl] Erro ao formatar lista:', error);
      return items.join(', ');
    }
  };

  return {
    locale: intlLocale,
    formatNumber,
    formatDate,
    formatCurrency,
    formatPercent,
    formatRelativeTime,
    formatDateRange,
    formatCompactNumber,
    formatList,
  };
}


