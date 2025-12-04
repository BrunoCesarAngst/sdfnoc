/**
 * 🏪 Store Pinia para Gerenciar Web Vitals
 *
 * Este é o "cérebro" do sistema de Web Vitals.
 * Ele armazena todas as métricas capturadas e fornece funções para
 * consultar, filtrar e calcular estatísticas.
 *
 * 📚 O que é um Store?
 * É como um "armário centralizado" onde guardamos dados que precisam
 * ser acessados por vários componentes da aplicação.
 */

import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type {
  WebVitalMetric,
  MetricName,
  MetricRating,
  MetricStats,
} from '@/types/web-vitals';
import {
  onMetricCapture,
  getStoredMetrics,
  clearStoredMetrics,
  getRatingText,
  getRatingVariant,
  getThresholds,
} from '@/utils/web-vitals';

/**
 * 🏪 Store de Web Vitals
 */
export const useWebVitalsStore = defineStore('web-vitals', () => {
  // 📊 Estado - Dados armazenados

  /** Lista de todas as métricas capturadas */
  const metrics = ref<WebVitalMetric[]>([]);

  /** Se o store já foi inicializado */
  const initialized = ref(false);

  // 🎯 Getters - Valores calculados automaticamente

  /**
   * Total de métricas capturadas
   */
  const totalMetrics = computed(() => metrics.value.length);

  /**
   * Métricas únicas por nome
   */
  const metricNames = computed(() => {
    const names = new Set(metrics.value.map((m) => m.name));
    return Array.from(names).sort();
  });

  /**
   * Métricas ordenadas por data (mais recentes primeiro)
   */
  const sortedMetrics = computed(() => {
    return [...metrics.value].sort((a, b) => {
      return b.timestamp.getTime() - a.timestamp.getTime();
    });
  });

  /**
   * Estatísticas agregadas por métrica
   */
  const stats = computed<Record<MetricName, MetricStats>>(() => {
    const result = {} as Record<MetricName, MetricStats>;

    // Para cada tipo de métrica
    const allMetricNames: MetricName[] = ['LCP', 'INP', 'CLS', 'FCP', 'TTFB'];

    allMetricNames.forEach((name) => {
      // Filtrar métricas deste tipo
      const metricsOfType = metrics.value.filter((m) => m.name === name);

      if (metricsOfType.length === 0) {
        // Se não houver métricas, retornar valores padrão
        result[name] = {
          name,
          average: 0,
          min: 0,
          max: 0,
          count: 0,
          good: 0,
          needsImprovement: 0,
          poor: 0,
          rating: 'good',
          ratingText: 'Sem dados',
          variant: 'success',
        };
        return;
      }

      // Calcular estatísticas
      const values = metricsOfType.map((m) => m.value);
      const average = values.reduce((sum, v) => sum + v, 0) / values.length;
      const min = Math.min(...values);
      const max = Math.max(...values);

      // Contar por classificação
      const ratings = metricsOfType.map((m) => m.rating);
      const goodCount = ratings.filter((r) => r === 'good').length;
      const needsImprovementCount = ratings.filter((r) => r === 'needs-improvement').length;
      const poorCount = ratings.filter((r) => r === 'poor').length;

      // Porcentagens
      const total = metricsOfType.length;
      const good = (goodCount / total) * 100;
      const needsImprovement = (needsImprovementCount / total) * 100;
      const poor = (poorCount / total) * 100;

      // Determinar classificação geral baseada na média
      const thresholds = getThresholds(name);
      let rating: MetricRating;

      if (average <= thresholds.good) {
        rating = 'good';
      } else if (average <= thresholds.needsImprovement) {
        rating = 'needs-improvement';
      } else {
        rating = 'poor';
      }

      result[name] = {
        name,
        average,
        min,
        max,
        count: total,
        good,
        needsImprovement,
        poor,
        rating,
        ratingText: getRatingText(rating),
        variant: getRatingVariant(rating),
      };
    });

    return result;
  });

  /**
   * Métricas das últimas 24 horas
   */
  const recentMetrics = computed(() => {
    const oneDayAgo = new Date();
    oneDayAgo.setDate(oneDayAgo.getDate() - 1);

    return metrics.value.filter((m) => m.timestamp >= oneDayAgo);
  });

  /**
   * Métricas ruins (classificadas como "poor")
   */
  const poorMetrics = computed(() => {
    return metrics.value.filter((m) => m.rating === 'poor');
  });

  /**
   * Porcentagem de métricas boas
   */
  const goodPercentage = computed(() => {
    if (metrics.value.length === 0) return 0;

    const goodCount = metrics.value.filter((m) => m.rating === 'good').length;
    return (goodCount / metrics.value.length) * 100;
  });

  // 🎬 Actions - Funções que modificam o estado

  /**
   * Inicializa o store
   * - Carrega métricas do localStorage
   * - Registra callback para novas métricas
   */
  function initialize(): void {
    if (initialized.value) {
      return; // Já inicializado
    }

    // Carregar métricas do localStorage
    const stored = getStoredMetrics();
    metrics.value = stored;

    // Registrar callback para novas métricas
    onMetricCapture((metric) => {
      addMetric(metric);
    });

    initialized.value = true;
  }

  /**
   * Adiciona uma nova métrica
   *
   * @param metric - Métrica a adicionar
   */
  function addMetric(metric: WebVitalMetric): void {
    metrics.value.push(metric);
  }

  /**
   * Filtra métricas por nome
   *
   * @param name - Nome da métrica
   * @returns Métricas filtradas
   */
  function getMetricsByName(name: MetricName): WebVitalMetric[] {
    return metrics.value.filter((m) => m.name === name);
  }

  /**
   * Filtra métricas por classificação
   *
   * @param rating - Classificação desejada
   * @returns Métricas filtradas
   */
  function getMetricsByRating(rating: MetricRating): WebVitalMetric[] {
    return metrics.value.filter((m) => m.rating === rating);
  }

  /**
   * Filtra métricas por URL
   *
   * @param url - URL a filtrar
   * @returns Métricas filtradas
   */
  function getMetricsByUrl(url: string): WebVitalMetric[] {
    return metrics.value.filter((m) => m.url === url || m.path === url);
  }

  /**
   * Filtra métricas por período
   *
   * @param hours - Número de horas atrás
   * @returns Métricas filtradas
   */
  function getMetricsByPeriod(hours: number): WebVitalMetric[] {
    const threshold = new Date();
    threshold.setHours(threshold.getHours() - hours);

    return metrics.value.filter((m) => m.timestamp >= threshold);
  }

  /**
   * Limpa todas as métricas
   */
  function clear(): void {
    metrics.value = [];
    clearStoredMetrics();
  }

  /**
   * Recarrega métricas do localStorage
   */
  function reload(): void {
    const stored = getStoredMetrics();
    metrics.value = stored;
  }

  /**
   * Remove métricas antigas (mais de X dias)
   *
   * @param days - Número de dias a manter
   */
  function removeOldMetrics(days: number): void {
    const threshold = new Date();
    threshold.setDate(threshold.getDate() - days);

    const oldCount = metrics.value.length;
    metrics.value = metrics.value.filter((m) => m.timestamp >= threshold);
    const removedCount = oldCount - metrics.value.length;

    return removedCount as any;
  }

  /**
   * Exporta métricas como JSON
   *
   * @returns JSON string das métricas
   */
  function exportMetrics(): string {
    return JSON.stringify(metrics.value, null, 2);
  }

  /**
   * Importa métricas de JSON
   *
   * @param json - JSON string das métricas
   */
  function importMetrics(json: string): void {
    try {
      const imported = JSON.parse(json);

      // Validar estrutura
      if (!Array.isArray(imported)) {
        throw new Error('JSON inválido: esperado array');
      }

      // Converter timestamps
      const converted = imported.map((m: any) => ({
        ...m,
        timestamp: new Date(m.timestamp),
      }));

      metrics.value = converted;
    } catch (error) {
      throw new Error(`Erro ao importar métricas: ${(error as Error).message}`);
    }
  }

  // Retornar estado, getters e actions
  return {
    // Estado
    metrics,
    initialized,

    // Getters
    totalMetrics,
    metricNames,
    sortedMetrics,
    stats,
    recentMetrics,
    poorMetrics,
    goodPercentage,

    // Actions
    initialize,
    addMetric,
    getMetricsByName,
    getMetricsByRating,
    getMetricsByUrl,
    getMetricsByPeriod,
    clear,
    reload,
    removeOldMetrics,
    exportMetrics,
    importMetrics,
  };
});

