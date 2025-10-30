/**
 * Sistema de internacionalização (i18n)
 * Gerencia locale global e mensagens
 */
import { ref, computed, type Ref } from 'vue';
import type { Locale, Messages, I18nConfig, MessageKey } from './types';
import { ptBR, enUS } from './messages';

/**
 * Estado global do i18n (singleton)
 */
class I18nState {
  private static instance: I18nState;
  public locale: Ref<Locale>;
  public fallbackLocale: Locale;
  public messages: Record<Locale, Messages>;

  private constructor(config?: Partial<I18nConfig>) {
    this.locale = ref<Locale>(config?.locale || config?.defaultLocale || 'pt-BR');
    this.fallbackLocale = config?.fallbackLocale || 'pt-BR';
    this.messages = config?.messages || {
      'pt-BR': ptBR,
      'en-US': enUS,
      'es-ES': ptBR, // Fallback temporário
      'fr-FR': enUS, // Fallback temporário
      'de-DE': enUS, // Fallback temporário
    };
  }

  public static getInstance(config?: Partial<I18nConfig>): I18nState {
    if (!I18nState.instance) {
      I18nState.instance = new I18nState(config);
    }
    return I18nState.instance;
  }

  public setLocale(newLocale: Locale): void {
    this.locale.value = newLocale;
  }

  public getMessage(key: MessageKey, params?: Record<string, string | number>): string {
    const currentMessages = this.messages[this.locale.value];
    const fallbackMessages = this.messages[this.fallbackLocale];
    let message = currentMessages?.[key] || fallbackMessages?.[key] || key;

    if (params) {
      Object.entries(params).forEach(([param, value]) => {
        message = message.replace(new RegExp(`\\{${param}\\}`, 'g'), String(value));
      });
    }
    return message;
  }
}

/** Inicializa o sistema i18n */
export function initI18n(config?: Partial<I18nConfig>): void {
  I18nState.getInstance(config);
}

/**
 * Composable para internacionalização
 */
export function useI18n() {
  const state = I18nState.getInstance();

  const t = (key: MessageKey, params?: Record<string, string | number>): string => {
    return state.getMessage(key, params);
  };

  const locale = computed<Locale>({
    get: () => state.locale.value,
    set: (value: Locale) => state.setLocale(value),
  });

  const setLocale = (newLocale: Locale): void => {
    state.setLocale(newLocale);
  };

  const hasMessage = (key: MessageKey): boolean => {
    const currentMessages = state.messages[state.locale.value];
    return key in currentMessages;
  };

  return { t, locale, setLocale, hasMessage };
}

// Export interno para testes se necessário
export const __I18nState = I18nState;


