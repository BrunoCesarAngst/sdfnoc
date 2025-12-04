/**
 * 🎯 Tipos TypeScript para Web Vitals
 *
 * Este arquivo define todos os tipos necessários para trabalhar com
 * métricas de performance web (Web Vitals).
 *
 * 📚 O que são Web Vitals?
 * São métricas que medem a experiência real do usuário ao usar o site:
 * - LCP: Quanto tempo leva para o maior elemento aparecer na tela
 * - FID: Quanto tempo leva para o site responder ao primeiro clique
 * - CLS: Quanto os elementos da página se movem inesperadamente
 * - FCP: Quanto tempo leva para algo aparecer na tela
 * - TTFB: Quanto tempo o servidor demora para responder
 */

/**
 * 🏷️ Nome das métricas disponíveis
 * Cada uma mede um aspecto diferente da performance
 *
 * Nota: FID foi descontinuado no web-vitals v5 em favor do INP
 */
export type MetricName = 'LCP' | 'INP' | 'CLS' | 'FCP' | 'TTFB';

/**
 * 🎨 Classificação da métrica
 * - good: Ótimo, usuário tem boa experiência ✅
 * - needs-improvement: Regular, pode melhorar ⚠️
 * - poor: Ruim, precisa urgente melhorar ❌
 */
export type MetricRating = 'good' | 'needs-improvement' | 'poor';

/**
 * 📊 Informações completas de uma métrica
 */
export interface WebVitalMetric {
  /** Identificador único desta medição */
  id: string;

  /** Nome da métrica (LCP, FID, etc) */
  name: MetricName;

  /** Valor medido (em milissegundos ou sem unidade para CLS) */
  value: number;

  /** Classificação da métrica (good/needs-improvement/poor) */
  rating: MetricRating;

  /** Diferença em relação à medição anterior */
  delta: number;

  /** URL da página onde foi medido */
  url: string;

  /** Caminho da rota (ex: /dashboard) */
  path: string;

  /** Data e hora em que foi medido */
  timestamp: Date;

  /** Identificador único da navegação */
  navigationType: string;
}

/**
 * 📈 Estatísticas agregadas de uma métrica
 * Usado para mostrar resumo no dashboard
 */
export interface MetricStats {
  /** Nome da métrica */
  name: MetricName;

  /** Valor médio de todas as medições */
  average: number;

  /** Menor valor medido */
  min: number;

  /** Maior valor medido */
  max: number;

  /** Número total de medições */
  count: number;

  /** Porcentagem de medições classificadas como "good" */
  good: number;

  /** Porcentagem de medições classificadas como "needs-improvement" */
  needsImprovement: number;

  /** Porcentagem de medições classificadas como "poor" */
  poor: number;

  /** Classificação geral baseada na média */
  rating: MetricRating;

  /** Texto descritivo da classificação */
  ratingText: string;

  /** Variante visual (para componentes) */
  variant: 'success' | 'warning' | 'error';
}

/**
 * 🎯 Limites que definem se uma métrica é boa ou ruim
 */
export interface MetricThresholds {
  /** Valor máximo para ser considerado "good" */
  good: number;

  /** Valor máximo para ser considerado "needs-improvement" */
  needsImprovement: number;

  /** Valores acima disso são "poor" */
}

/**
 * ⚙️ Configuração para o sistema de Web Vitals
 */
export interface WebVitalsConfig {
  /** Se deve mostrar notificações para métricas ruins */
  showNotifications: boolean;

  /** Se deve enviar métricas para um backend */
  sendToBackend: boolean;

  /** URL do backend para enviar métricas */
  backendUrl?: string;

  /** Se deve salvar métricas no localStorage */
  saveToLocalStorage: boolean;

  /** Máximo de métricas a manter no localStorage */
  maxStoredMetrics: number;

  /** Se deve fazer log detalhado no console */
  enableDebugLogs: boolean;
}

/**
 * 📦 Formato para enviar métricas ao backend
 */
export interface MetricPayload {
  /** Nome da métrica */
  name: MetricName;

  /** Valor medido */
  value: number;

  /** Classificação */
  rating: MetricRating;

  /** URL onde foi medido */
  url: string;

  /** Timestamp ISO */
  timestamp: string;

  /** Informações do navegador */
  userAgent: string;

  /** Largura da viewport */
  viewportWidth: number;

  /** Altura da viewport */
  viewportHeight: number;

  /** Tipo de conexão (se disponível) */
  connectionType?: string;

  /** Velocidade efetiva da conexão */
  effectiveType?: string;
}

