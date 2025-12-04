<!--
  📊 Página de Dashboard de Web Vitals

  Esta é a página principal que reúne tudo:
  - Cards de estatísticas de cada métrica
  - Tabela com histórico completo
  - Log em tempo real
  - Filtros e controles

  📚 Analogia: É como um painel de controle de um carro de corrida,
  mostrando todas as informações importantes de performance em um só lugar.
-->

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import {
  TorqCard,
  TorqChip,
  TorqDataTable,
  TorqAlert,
  TorqBtn,
  type DataTableColumn,
} from '@torq/ds';
import { useWebVitalsStore } from '@/stores/web-vitals';
import WebVitalsStatsCards from '@/components/WebVitalsStatsCards.vue';
import WebVitalsRealTimeLog from '@/components/WebVitalsRealTimeLog.vue';
import type { MetricName, MetricRating } from '@/types/web-vitals';

/**
 * Store de Web Vitals
 */
const store = useWebVitalsStore();

/**
 * Router
 */
const router = useRouter();

/**
 * Filtros
 */
const filterMetric = ref<MetricName | 'all'>('all');
const filterRating = ref<MetricRating | 'all'>('all');
const filterPeriod = ref<number>(24); // horas
const searchQuery = ref('');

/**
 * Se está carregando
 */
const loading = ref(true);

/**
 * Colunas da tabela
 */
const columns: DataTableColumn[] = [
  {
    key: 'timestamp',
    label: 'Data/Hora',
    sortable: true,
    width: '180px',
  },
  {
    key: 'name',
    label: 'Métrica',
    sortable: true,
    width: '100px',
  },
  {
    key: 'value',
    label: 'Valor',
    sortable: true,
    width: '120px',
  },
  {
    key: 'rating',
    label: 'Classificação',
    sortable: true,
    width: '150px',
  },
  {
    key: 'path',
    label: 'URL',
    sortable: true,
  },
];

/**
 * Métricas filtradas
 */
const filteredMetrics = computed(() => {
  let metrics = store.sortedMetrics;

  // Filtrar por período
  if (filterPeriod.value > 0) {
    metrics = store.getMetricsByPeriod(filterPeriod.value);
  }

  // Filtrar por métrica
  if (filterMetric.value !== 'all') {
    metrics = metrics.filter((m) => m.name === filterMetric.value);
  }

  // Filtrar por classificação
  if (filterRating.value !== 'all') {
    metrics = metrics.filter((m) => m.rating === filterRating.value);
  }

  // Filtrar por busca (URL)
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    metrics = metrics.filter((m) => {
      return m.url.toLowerCase().includes(query) ||
             m.path.toLowerCase().includes(query);
    });
  }

  return metrics;
});

/**
 * Se há problemas de performance
 */
const hasPerformanceIssues = computed(() => {
  return store.poorMetrics.length > 0;
});

/**
 * Mensagem de problemas
 */
const performanceIssuesMessage = computed(() => {
  const count = store.poorMetrics.length;
  return `Você tem ${count} métrica${count > 1 ? 's' : ''} classificada${count > 1 ? 's' : ''} como "Ruim". Considere otimizar imagens, reduzir JavaScript ou melhorar o cache.`;
});

/**
 * Retorna texto da classificação
 */
function getRatingText(rating: MetricRating): string {
  const texts = {
    good: '✅ Excelente',
    'needs-improvement': '⚠️ Regular',
    poor: '❌ Ruim',
  };
  return texts[rating];
}

/**
 * Retorna variante da classificação
 */
function getRatingVariant(rating: MetricRating): 'success' | 'warning' | 'error' {
  const variants = {
    good: 'success' as const,
    'needs-improvement': 'warning' as const,
    poor: 'error' as const,
  };
  return variants[rating];
}

/**
 * Retorna classe de cor do valor
 */
function getValueColorClass(rating: MetricRating): string {
  const colors = {
    good: 'text-green-600 font-semibold',
    'needs-improvement': 'text-yellow-600 font-semibold',
    poor: 'text-red-600 font-semibold',
  };
  return colors[rating];
}

/**
 * Formata valor da métrica
 */
function formatValue(name: MetricName, value: number): string {
  if (name === 'CLS') {
    return value.toFixed(3);
  }
  return `${Math.round(value)} ms`;
}

/**
 * Formata timestamp
 */
function formatTimestamp(date: Date): string {
  return new Date(date).toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

/**
 * Limpa todas as métricas
 */
function handleClearMetrics(): void {
  if (confirm('Tem certeza que deseja limpar todas as métricas?')) {
    store.clear();
  }
}

/**
 * Exporta métricas
 */
function handleExportMetrics(): void {
  const json = store.exportMetrics();
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `web-vitals-metrics-${new Date().toISOString()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

/**
 * Recarrega métricas
 */
function handleReloadMetrics(): void {
  loading.value = true;
  store.reload();
  setTimeout(() => {
    loading.value = false;
  }, 500);
}

/**
 * Inicializa a página
 */
onMounted(() => {
  // Inicializar store se necessário
  if (!store.initialized) {
    store.initialize();
  }

  // Simular carregamento
  setTimeout(() => {
    loading.value = false;
  }, 500);
});
</script>

<template>
  <div class="container mx-auto p-4 md:p-8">
    <!-- Cabeçalho -->
    <div class="mb-6">
      <h1 class="mb-2 text-3xl font-bold text-gray-800">
        📊 Dashboard Web Vitals
      </h1>
      <p class="text-gray-600">
        Monitoramento de performance em tempo real
      </p>
    </div>

    <!-- Estatísticas em Cards -->
    <div class="mb-8">
      <WebVitalsStatsCards :stats="store.stats" />
    </div>

    <!-- Alerta de problemas -->
    <TorqAlert
      v-if="hasPerformanceIssues && !loading"
      variant="warning"
      class="mb-6"
      closable
    >
      <div class="flex items-start gap-3">
        <span class="text-2xl">⚠️</span>
        <div>
          <div class="font-semibold">Atenção! Problemas de Performance Detectados</div>
          <div class="mt-1 text-sm">
            {{ performanceIssuesMessage }}
          </div>
        </div>
      </div>
    </TorqAlert>

    <!-- Resumo -->
    <div class="mb-6 grid grid-cols-1 gap-4 md:grid-cols-4">
      <TorqCard variant="outlined" padding="md">
        <div class="text-center">
          <div class="text-3xl font-bold text-blue-600">
            {{ store.totalMetrics }}
          </div>
          <div class="text-sm text-gray-600">Total de Métricas</div>
        </div>
      </TorqCard>

      <TorqCard variant="outlined" padding="md">
        <div class="text-center">
          <div class="text-3xl font-bold text-green-600">
            {{ store.goodPercentage.toFixed(0) }}%
          </div>
          <div class="text-sm text-gray-600">Métricas Boas</div>
        </div>
      </TorqCard>

      <TorqCard variant="outlined" padding="md">
        <div class="text-center">
          <div class="text-3xl font-bold text-red-600">
            {{ store.poorMetrics.length }}
          </div>
          <div class="text-sm text-gray-600">Métricas Ruins</div>
        </div>
      </TorqCard>

      <TorqCard variant="outlined" padding="md">
        <div class="text-center">
          <div class="text-3xl font-bold text-purple-600">
            {{ store.metricNames.length }}
          </div>
          <div class="text-sm text-gray-600">Tipos de Métricas</div>
        </div>
      </TorqCard>
    </div>

    <!-- Grid com Tabela e Log -->
    <div class="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <!-- Coluna 1 e 2: Tabela -->
      <div class="lg:col-span-2">
        <TorqCard padding="none">
          <!-- Cabeçalho com filtros -->
          <template #header>
            <div class="space-y-4">
              <!-- Título e ações -->
              <div class="flex flex-wrap items-center justify-between gap-4">
                <h2 class="text-xl font-semibold">Histórico de Métricas</h2>

                <div class="flex flex-wrap gap-2">
                  <TorqBtn
                    variant="ghost"
                    size="sm"
                    @click="handleReloadMetrics"
                    title="Recarregar métricas"
                  >
                    🔄 Recarregar
                  </TorqBtn>

                  <TorqBtn
                    variant="ghost"
                    size="sm"
                    @click="handleExportMetrics"
                    :disabled="store.totalMetrics === 0"
                    title="Exportar métricas como JSON"
                  >
                    💾 Exportar
                  </TorqBtn>

                  <TorqBtn
                    variant="ghost"
                    size="sm"
                    @click="handleClearMetrics"
                    :disabled="store.totalMetrics === 0"
                    title="Limpar todas as métricas"
                  >
                    🗑️ Limpar
                  </TorqBtn>
                </div>
              </div>

              <!-- Filtros -->
              <div class="grid grid-cols-1 gap-3 md:grid-cols-4">
                <!-- Filtro de período -->
                <div>
                  <label class="mb-1 block text-xs font-medium text-gray-700">
                    Período
                  </label>
                  <select
                    v-model.number="filterPeriod"
                    class="w-full rounded border border-gray-300 px-3 py-2 text-sm"
                  >
                    <option :value="1">Última hora</option>
                    <option :value="6">Últimas 6 horas</option>
                    <option :value="24">Últimas 24 horas</option>
                    <option :value="168">Última semana</option>
                    <option :value="0">Todos os tempos</option>
                  </select>
                </div>

                <!-- Filtro de métrica -->
                <div>
                  <label class="mb-1 block text-xs font-medium text-gray-700">
                    Métrica
                  </label>
                  <select
                    v-model="filterMetric"
                    class="w-full rounded border border-gray-300 px-3 py-2 text-sm"
                  >
                    <option value="all">Todas</option>
                    <option value="LCP">LCP</option>
                    <option value="INP">INP</option>
                    <option value="CLS">CLS</option>
                    <option value="FCP">FCP</option>
                    <option value="TTFB">TTFB</option>
                  </select>
                </div>

                <!-- Filtro de classificação -->
                <div>
                  <label class="mb-1 block text-xs font-medium text-gray-700">
                    Classificação
                  </label>
                  <select
                    v-model="filterRating"
                    class="w-full rounded border border-gray-300 px-3 py-2 text-sm"
                  >
                    <option value="all">Todas</option>
                    <option value="good">✅ Bom</option>
                    <option value="needs-improvement">⚠️ Regular</option>
                    <option value="poor">❌ Ruim</option>
                  </select>
                </div>

                <!-- Busca por URL -->
                <div>
                  <label class="mb-1 block text-xs font-medium text-gray-700">
                    Buscar URL
                  </label>
                  <input
                    v-model="searchQuery"
                    type="search"
                    placeholder="Buscar por URL..."
                    class="w-full rounded border border-gray-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>
            </div>
          </template>

          <!-- Tabela -->
          <TorqDataTable
            :columns="columns"
            :items="filteredMetrics"
            :loading="loading"
            item-key="id"
            :items-per-page="25"
            :hide-column-selector="true"
          >
            <!-- Slot para timestamp -->
            <template #item.timestamp="{ item }">
              <span class="text-xs text-gray-600">
                {{ formatTimestamp(item.timestamp) }}
              </span>
            </template>

            <!-- Slot para nome da métrica -->
            <template #item.name="{ item }">
              <span class="font-mono font-semibold">
                {{ item.name }}
              </span>
            </template>

            <!-- Slot para valor -->
            <template #item.value="{ item }">
              <span :class="getValueColorClass(item.rating)">
                {{ formatValue(item.name, item.value) }}
              </span>
            </template>

            <!-- Slot para classificação -->
            <template #item.rating="{ item }">
              <TorqChip
                :label="getRatingText(item.rating)"
                :variant="getRatingVariant(item.rating)"
                size="sm"
              />
            </template>

            <!-- Slot para URL -->
            <template #item.path="{ item }">
              <span class="text-xs text-gray-600">
                {{ item.path }}
              </span>
            </template>
          </TorqDataTable>
        </TorqCard>
      </div>

      <!-- Coluna 3: Log em Tempo Real -->
      <div class="lg:col-span-1">
        <WebVitalsRealTimeLog :max-logs="100" max-height="600px" />
      </div>
    </div>

    <!-- Informações adicionais -->
    <div class="mt-8">
      <TorqCard variant="outlined" padding="md">
        <h3 class="mb-3 font-semibold text-gray-700">ℹ️ Sobre as Métricas</h3>
        <div class="space-y-2 text-sm text-gray-600">
          <div>
            <strong>LCP (Largest Contentful Paint):</strong> Tempo até o maior elemento ficar visível.
            Ideal: ≤ 2.5s
          </div>
          <div>
            <strong>INP (Interaction to Next Paint):</strong> Tempo de resposta visual às interações.
            Ideal: ≤ 200ms (substitui o FID descontinuado)
          </div>
          <div>
            <strong>CLS (Cumulative Layout Shift):</strong> Estabilidade visual (elementos se movendo).
            Ideal: ≤ 0.1
          </div>
          <div>
            <strong>FCP (First Contentful Paint):</strong> Tempo até algo aparecer na tela.
            Ideal: ≤ 1.8s
          </div>
          <div>
            <strong>TTFB (Time to First Byte):</strong> Tempo de resposta do servidor.
            Ideal: ≤ 800ms
          </div>
        </div>
      </TorqCard>
    </div>
  </div>
</template>

