/**
 * 🎯 Utilitário para Capturar e Gerenciar Web Vitals
 *
 * Este arquivo é o coração do sistema de Web Vitals.
 * Ele captura as métricas em tempo real e as distribui para onde precisam ir.
 *
 * 📚 Como funciona:
 * 1. A biblioteca web-vitals detecta automaticamente as métricas
 * 2. Este código recebe as métricas e as processa
 * 3. As métricas são enviadas para: store, notificações, logs, backend
 */

import { onCLS, onFCP, onINP, onLCP, onTTFB, type Metric } from 'web-vitals';
import { logger, getGlobalNotifications } from '@torq/ds';
import type {
  MetricName,
  MetricRating,
  WebVitalMetric,
  MetricThresholds,
  MetricPayload,
  WebVitalsConfig,
} from '@/types/web-vitals';

/**
 * 🎯 Limites oficiais do Google para cada métrica
 *
 * Esses valores definem o que é considerado bom, regular ou ruim:
 * - Até o valor "good": experiência excelente ✅
 * - Até o valor "needsImprovement": experiência aceitável ⚠️
 * - Acima disso: experiência ruim, precisa melhorar ❌
 */
const METRIC_THRESHOLDS: Record<MetricName, MetricThresholds> = {
  // LCP - Largest Contentful Paint (maior elemento visível)
  // Mede: Quanto tempo até o maior conteúdo aparecer
  LCP: {
    good: 2500,           // 2.5 segundos ou menos = ótimo
    needsImprovement: 4000, // até 4 segundos = aceitável
    // acima de 4 segundos = ruim
  },

  // INP - Interaction to Next Paint (interação até próxima pintura)
  // Mede: Quanto tempo o site demora para reagir visualmente
  // Substitui o FID (descontinuado na v5 do web-vitals)
  INP: {
    good: 200,            // 200ms ou menos = ótimo
    needsImprovement: 500,  // até 500ms = aceitável
    // acima de 500ms = ruim
  },

  // CLS - Cumulative Layout Shift (mudança acumulada de layout)
  // Mede: Quanto os elementos se movem inesperadamente
  CLS: {
    good: 0.1,            // 0.1 ou menos = ótimo
    needsImprovement: 0.25, // até 0.25 = aceitável
    // acima de 0.25 = ruim
  },

  // FCP - First Contentful Paint (primeira pintura com conteúdo)
  // Mede: Quanto tempo até ALGO aparecer na tela
  FCP: {
    good: 1800,           // 1.8 segundos ou menos = ótimo
    needsImprovement: 3000, // até 3 segundos = aceitável
    // acima de 3 segundos = ruim
  },

  // TTFB - Time to First Byte (tempo até o primeiro byte)
  // Mede: Quanto tempo o servidor demora para responder
  TTFB: {
    good: 800,            // 800ms ou menos = ótimo
    needsImprovement: 1800, // até 1.8 segundos = aceitável
    // acima de 1.8 segundos = ruim
  },

};

/**
 * ⚙️ Configuração padrão do sistema
 */
let config: WebVitalsConfig = {
  showNotifications: true,        // Mostrar notificações visuais
  sendToBackend: false,           // Não enviar para backend por padrão
  backendUrl: undefined,          // URL será definida depois se necessário
  saveToLocalStorage: true,       // Salvar no navegador
  maxStoredMetrics: 500,          // Máximo de 500 métricas salvas
  enableDebugLogs: import.meta.env.DEV, // Logs apenas em desenvolvimento
};

/**
 * 📝 Callbacks que serão chamados quando uma métrica for capturada
 * Permite que outros componentes sejam notificados (ex: store Pinia)
 */
const metricCallbacks: Array<(metric: WebVitalMetric) => void> = [];

/**
 * 🎨 Determina a classificação da métrica (good/needs-improvement/poor)
 *
 * @param name - Nome da métrica
 * @param value - Valor medido
 * @returns Classificação baseada nos limites oficiais
 */
function getRating(name: MetricName, value: number): MetricRating {
  const thresholds = METRIC_THRESHOLDS[name];

  if (value <= thresholds.good) {
    return 'good'; // ✅ Ótimo!
  }

  if (value <= thresholds.needsImprovement) {
    return 'needs-improvement'; // ⚠️ Aceitável, mas pode melhorar
  }

  return 'poor'; // ❌ Ruim, precisa melhorar urgente
}

/**
 * 📦 Converte métrica da biblioteca web-vitals para nosso formato
 *
 * @param metric - Métrica bruta da biblioteca
 * @returns Métrica formatada com informações adicionais
 */
function transformMetric(metric: Metric): WebVitalMetric {
  const value = metric.value;
  const rating = getRating(metric.name as MetricName, value);

  return {
    id: metric.id,
    name: metric.name as MetricName,
    value,
    rating,
    delta: metric.delta,
    url: window.location.href,
    path: window.location.pathname,
    timestamp: new Date(),
    navigationType: metric.navigationType,
  };
}

/**
 * 💾 Salva métrica no localStorage do navegador
 *
 * Funciona como uma "caixa de memória" que guarda as métricas
 * mesmo quando você fecha a página.
 *
 * @param metric - Métrica a ser salva
 */
function saveToLocalStorage(metric: WebVitalMetric): void {
  try {
    // Buscar métricas já salvas
    const stored = localStorage.getItem('web-vitals-metrics');
    const metrics: WebVitalMetric[] = stored ? JSON.parse(stored) : [];

    // Adicionar nova métrica
    metrics.push(metric);

    // Limitar quantidade (manter apenas as mais recentes)
    if (metrics.length > config.maxStoredMetrics) {
      metrics.splice(0, metrics.length - config.maxStoredMetrics);
    }

    // Salvar de volta
    localStorage.setItem('web-vitals-metrics', JSON.stringify(metrics));
  } catch (error) {
    logger.error('Erro ao salvar métrica no localStorage', error as Error);
  }
}

/**
 * 🔔 Mostra notificação visual para métricas ruins
 *
 * Apenas métricas classificadas como "poor" geram notificações,
 * para não encher a tela de avisos.
 *
 * @param metric - Métrica a notificar
 */
function showNotification(metric: WebVitalMetric): void {
  if (!config.showNotifications || !import.meta.env.DEV) {
    return; // Notificações desabilitadas ou em produção
  }

  const notifications = getGlobalNotifications();
  if (!notifications) {
    return; // Sistema de notificações não disponível
  }

  // Apenas notificar métricas ruins em desenvolvimento
  if (metric.rating === 'poor') {
    const emoji = '🔴';
    const message = `Performance baixa: ${metric.name} = ${formatMetricValue(metric)}`;

    notifications.warning(message, `${emoji} Web Vitals`, 8000);
  }

  // Notificar melhorias significativas (delta negativo = melhoria)
  if (metric.delta < -500) {
    const emoji = '🟢';
    const message = `Performance melhorou! ${metric.name} reduziu ${Math.abs(metric.delta).toFixed(0)}ms`;

    notifications.success(message, `${emoji} Web Vitals`, 5000);
  }
}

/**
 * 🚀 Envia métrica para o backend
 *
 * @param metric - Métrica a enviar
 */
async function sendToBackend(metric: WebVitalMetric): Promise<void> {
  if (!config.sendToBackend || !config.backendUrl) {
    return; // Backend desabilitado ou URL não configurada
  }

  try {
    // Preparar dados para enviar
    const payload: MetricPayload = {
      name: metric.name,
      value: metric.value,
      rating: metric.rating,
      url: metric.url,
      timestamp: metric.timestamp.toISOString(),
      userAgent: navigator.userAgent,
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
      // Informações de conexão (se disponível)
      connectionType: (navigator as any).connection?.type,
      effectiveType: (navigator as any).connection?.effectiveType,
    };

    // Enviar para o backend
    await fetch(`${config.backendUrl}/api/web-vitals`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (config.enableDebugLogs) {
      logger.debug(`📤 Métrica enviada para backend: ${metric.name}`);
    }
  } catch (error) {
    logger.error('Erro ao enviar métrica para backend', error as Error);
  }
}

/**
 * 📝 Faz log da métrica no console
 *
 * @param metric - Métrica a logar
 */
function logMetric(metric: WebVitalMetric): void {
  if (!config.enableDebugLogs) {
    return;
  }

  // Emoji baseado na classificação
  const emoji = metric.rating === 'good' ? '🟢' :
                metric.rating === 'needs-improvement' ? '🟡' : '🔴';

  logger.info(`${emoji} Web Vital: ${metric.name}`, {
    value: formatMetricValue(metric),
    rating: metric.rating,
    url: metric.path,
  });
}

/**
 * 🎯 Processa uma métrica capturada
 *
 * Esta é a função central que distribui a métrica para todos os lugares:
 * - Salva no localStorage
 * - Mostra notificação se necessário
 * - Envia para backend
 * - Faz log
 * - Notifica callbacks registrados (store)
 *
 * @param metric - Métrica da biblioteca web-vitals
 */
function handleMetric(metric: Metric): void {
  // Transformar para nosso formato
  const webVitalMetric = transformMetric(metric);

  // Salvar no localStorage
  if (config.saveToLocalStorage) {
    saveToLocalStorage(webVitalMetric);
  }

  // Mostrar notificação se necessário
  showNotification(webVitalMetric);

  // Enviar para backend
  if (config.sendToBackend) {
    sendToBackend(webVitalMetric);
  }

  // Log no console
  logMetric(webVitalMetric);

  // Notificar callbacks (store, etc)
  metricCallbacks.forEach((callback) => {
    try {
      callback(webVitalMetric);
    } catch (error) {
      logger.error('Erro ao executar callback de métrica', error as Error);
    }
  });
}

/**
 * 🎨 Formata valor da métrica para exibição
 *
 * @param metric - Métrica a formatar
 * @returns Valor formatado com unidade
 */
function formatMetricValue(metric: WebVitalMetric): string {
  if (metric.name === 'CLS') {
    return metric.value.toFixed(3); // CLS não tem unidade
  }
  return `${Math.round(metric.value)} ms`;
}

/**
 * 🚀 Inicializa o sistema de captura de Web Vitals
 *
 * Esta função deve ser chamada uma vez no início da aplicação (main.ts).
 * Ela registra os listeners para todas as métricas.
 *
 * @param customConfig - Configuração customizada (opcional)
 */
export function initWebVitals(customConfig?: Partial<WebVitalsConfig>): void {
  // Aplicar configuração customizada
  if (customConfig) {
    config = { ...config, ...customConfig };
  }

  // Registrar listeners para cada métrica
  // Esses listeners são chamados automaticamente pela biblioteca
  onCLS(handleMetric);  // Cumulative Layout Shift
  onFCP(handleMetric);  // First Contentful Paint
  onINP(handleMetric);  // Interaction to Next Paint (substitui FID)
  onLCP(handleMetric);  // Largest Contentful Paint
  onTTFB(handleMetric); // Time to First Byte

  if (config.enableDebugLogs) {
    logger.info('🎯 Sistema de Web Vitals inicializado', {
      showNotifications: config.showNotifications,
      sendToBackend: config.sendToBackend,
      saveToLocalStorage: config.saveToLocalStorage,
    });
  }
}

/**
 * 📝 Registra callback para ser notificado quando uma métrica for capturada
 *
 * @param callback - Função a ser chamada
 * @returns Função para cancelar o registro
 */
export function onMetricCapture(callback: (metric: WebVitalMetric) => void): () => void {
  metricCallbacks.push(callback);

  // Retornar função para remover callback
  return () => {
    const index = metricCallbacks.indexOf(callback);
    if (index > -1) {
      metricCallbacks.splice(index, 1);
    }
  };
}

/**
 * 📊 Carrega métricas salvas no localStorage
 *
 * @returns Array de métricas salvas
 */
export function getStoredMetrics(): WebVitalMetric[] {
  try {
    const stored = localStorage.getItem('web-vitals-metrics');
    if (!stored) {
      return [];
    }

    const metrics = JSON.parse(stored);

    // Converter timestamps de string para Date
    return metrics.map((m: any) => ({
      ...m,
      timestamp: new Date(m.timestamp),
    }));
  } catch (error) {
    logger.error('Erro ao carregar métricas do localStorage', error as Error);
    return [];
  }
}

/**
 * 🗑️ Limpa todas as métricas salvas no localStorage
 */
export function clearStoredMetrics(): void {
  try {
    localStorage.removeItem('web-vitals-metrics');
    logger.info('✅ Métricas do localStorage limpas');
  } catch (error) {
    logger.error('Erro ao limpar métricas do localStorage', error as Error);
  }
}

/**
 * ⚙️ Atualiza configuração do sistema
 *
 * @param newConfig - Nova configuração (parcial)
 */
export function updateConfig(newConfig: Partial<WebVitalsConfig>): void {
  config = { ...config, ...newConfig };

  if (config.enableDebugLogs) {
    logger.info('⚙️ Configuração de Web Vitals atualizada', config);
  }
}

/**
 * 📖 Retorna configuração atual
 */
export function getConfig(): WebVitalsConfig {
  return { ...config };
}

/**
 * 🎯 Retorna limites para uma métrica específica
 *
 * @param name - Nome da métrica
 * @returns Limites da métrica
 */
export function getThresholds(name: MetricName): MetricThresholds {
  return METRIC_THRESHOLDS[name];
}

/**
 * 🎨 Retorna emoji baseado na classificação
 *
 * @param rating - Classificação da métrica
 * @returns Emoji correspondente
 */
export function getRatingEmoji(rating: MetricRating): string {
  const emojis = {
    good: '✅',
    'needs-improvement': '⚠️',
    poor: '❌',
  };
  return emojis[rating];
}

/**
 * 📝 Retorna texto descritivo da classificação
 *
 * @param rating - Classificação da métrica
 * @returns Texto descritivo
 */
export function getRatingText(rating: MetricRating): string {
  const texts = {
    good: 'Excelente',
    'needs-improvement': 'Regular',
    poor: 'Ruim',
  };
  return texts[rating];
}

/**
 * 🎨 Retorna variante visual baseada na classificação
 *
 * @param rating - Classificação da métrica
 * @returns Variante para componentes
 */
export function getRatingVariant(rating: MetricRating): 'success' | 'warning' | 'error' {
  const variants = {
    good: 'success' as const,
    'needs-improvement': 'warning' as const,
    poor: 'error' as const,
  };
  return variants[rating];
}

