/**
 * Composable para formatação usando Intl API
 * Formata números, datas e moedas de acordo com o locale
 */
import { computed } from "vue";
import { useI18n } from "./i18n";
import type { CurrencyFormatOptions, DateFormatOptions, NumberFormatOptions } from "./types";
import { errorHandler } from "./utils/error-handler";

// Interface estendida para incluir formatRange (ES2023+)
interface DateTimeFormatWithRange extends Intl.DateTimeFormat {
  formatRange(startDate: Date | number, endDate: Date | number): string;
}

// Tipo para opções do ListFormat (não está disponível nas definições de tipo padrão)
type ListFormatOptions = {
  locale?: string;
  type?: "conjunction" | "disjunction" | "unit";
  style?: "long" | "short" | "narrow";
};

// Interface para ListFormat (não está disponível nas definições de tipo padrão)
interface ListFormat {
  format(items: string[]): string;
}

interface ListFormatConstructor {
  new (locale?: string, options?: ListFormatOptions): ListFormat;
  (locale?: string, options?: ListFormatOptions): ListFormat;
}

export function useTorqIntl() {
  const { locale } = useI18n();

  const intlLocale = computed(() => locale.value);

  const formatNumber = (value: number, options?: NumberFormatOptions): string => {
    const localeToUse = options?.locale || intlLocale.value;
    try {
      return new Intl.NumberFormat(localeToUse, options).format(value);
    } catch (error) {
      errorHandler.handleFormatError(error, "number", value, {
        source: "useTorqIntl",
        action: "formatNumber",
        metadata: { locale: localeToUse, options },
      });
      return String(value);
    }
  };

  const formatDate = (value: Date | string | number, options?: DateFormatOptions): string => {
    const localeToUse = options?.locale || intlLocale.value;
    const date = value instanceof Date ? value : new Date(value);
    try {
      return new Intl.DateTimeFormat(localeToUse, options).format(date);
    } catch (error) {
      errorHandler.handleFormatError(error, "date", value, {
        source: "useTorqIntl",
        action: "formatDate",
        metadata: { locale: localeToUse, options },
      });
      return String(value);
    }
  };

  const formatCurrency = (value: number, options: CurrencyFormatOptions): string => {
    const localeToUse = options.locale || intlLocale.value;
    try {
      return new Intl.NumberFormat(localeToUse, {
        style: "currency",
        ...options,
      }).format(value);
    } catch (error) {
      errorHandler.handleFormatError(error, "currency", value, {
        source: "useTorqIntl",
        action: "formatCurrency",
        metadata: { locale: localeToUse, options },
      });
      return String(value);
    }
  };

  const formatPercent = (value: number, options?: NumberFormatOptions): string => {
    const localeToUse = options?.locale || intlLocale.value;
    try {
      return new Intl.NumberFormat(localeToUse, {
        style: "percent",
        ...options,
      }).format(value);
    } catch (error) {
      errorHandler.handleFormatError(error, "percent", value, {
        source: "useTorqIntl",
        action: "formatPercent",
        metadata: { locale: localeToUse, options },
      });
      return String(value);
    }
  };

  const formatRelativeTime = (
    value: Date | string | number,
    options?: Intl.RelativeTimeFormatOptions & { locale?: string },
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
      const rtf = new Intl.RelativeTimeFormat(localeToUse, options);
      if (Math.abs(diffInYears) >= 1) return rtf.format(-diffInYears, "year");
      if (Math.abs(diffInMonths) >= 1) return rtf.format(-diffInMonths, "month");
      if (Math.abs(diffInDays) >= 1) return rtf.format(-diffInDays, "day");
      if (Math.abs(diffInHours) >= 1) return rtf.format(-diffInHours, "hour");
      if (Math.abs(diffInMinutes) >= 1) return rtf.format(-diffInMinutes, "minute");
      return rtf.format(-diffInSeconds, "second");
    } catch (error) {
      errorHandler.handleFormatError(error, "relativeTime", value, {
        source: "useTorqIntl",
        action: "formatRelativeTime",
        metadata: { locale: localeToUse, options },
      });
      return formatDate(date);
    }
  };

  const formatDateRange = (
    startDate: Date | string | number,
    endDate: Date | string | number,
    options?: DateFormatOptions,
  ): string => {
    const localeToUse = options?.locale || intlLocale.value;
    const start = startDate instanceof Date ? startDate : new Date(startDate);
    const end = endDate instanceof Date ? endDate : new Date(endDate);
    try {
      const formatter = new Intl.DateTimeFormat(localeToUse, options) as DateTimeFormatWithRange;
      // formatRange está disponível em ES2023+, mas pode não estar nas definições de tipo
      if (typeof formatter.formatRange === "function") {
        return formatter.formatRange(start, end);
      }
      // Fallback se formatRange não estiver disponível
      return `${formatDate(start, options)} - ${formatDate(end, options)}`;
    } catch (error) {
      errorHandler.handleFormatError(
        error,
        "dateRange",
        { startDate, endDate },
        {
          source: "useTorqIntl",
          action: "formatDateRange",
          metadata: { locale: localeToUse, options },
        },
      );
      return `${formatDate(start, options)} - ${formatDate(end, options)}`;
    }
  };

  const formatCompactNumber = (value: number, options?: NumberFormatOptions): string => {
    const localeToUse = options?.locale || intlLocale.value;
    try {
      return new Intl.NumberFormat(localeToUse, {
        notation: "compact",
        ...options,
      }).format(value);
    } catch (error) {
      errorHandler.handleFormatError(error, "compactNumber", value, {
        source: "useTorqIntl",
        action: "formatCompactNumber",
        metadata: { locale: localeToUse, options },
      });
      return formatNumber(value, options);
    }
  };

  const formatList = (items: string[], options?: ListFormatOptions): string => {
    const localeToUse = options?.locale || intlLocale.value;
    try {
      // ListFormat pode não estar disponível em todos os ambientes
      const ListFormatConstructor = (Intl as unknown as { ListFormat?: ListFormatConstructor })
        .ListFormat;
      if (ListFormatConstructor) {
        const formatter = new ListFormatConstructor(localeToUse, options);
        return formatter.format(items);
      }
      // Fallback se ListFormat não estiver disponível
      return items.join(", ");
    } catch (error) {
      errorHandler.handleFormatError(error, "list", items, {
        source: "useTorqIntl",
        action: "formatList",
        metadata: { locale: localeToUse, options },
      });
      return items.join(", ");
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
