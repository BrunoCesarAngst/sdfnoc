<!--
  🎴 Componente de Cards de Estatísticas de Web Vitals

  Este componente mostra cards visuais com as estatísticas de cada métrica.
  Cada card mostra:
  - Nome da métrica
  - Valor médio
  - Classificação (bom/regular/ruim)
  - Distribuição percentual

  📚 Analogia: É como um placar de jogo que mostra a pontuação de cada time.
-->

<script setup lang="ts">
import { computed } from 'vue';
import { TorqCard, TorqChip } from '@torq/ds';
import type { MetricStats } from '@/types/web-vitals';

/**
 * Props do componente
 */
interface Props {
  /** Estatísticas das métricas */
  stats: Record<string, MetricStats>;
}

const props = defineProps<Props>();

/**
 * Array de métricas na ordem de exibição
 */
const metricsOrder = ['LCP', 'INP', 'CLS', 'FCP', 'TTFB'];

/**
 * Estatísticas ordenadas
 */
const orderedStats = computed(() => {
  return metricsOrder
    .map((name) => props.stats[name])
    .filter((stat) => stat !== undefined);
});

/**
 * Descrição de cada métrica
 */
const descriptions: Record<string, string> = {
  LCP: 'Maior conteúdo visível',
  INP: 'Resposta às interações',
  CLS: 'Mudança de layout',
  FCP: 'Primeiro conteúdo visível',
  TTFB: 'Tempo até primeiro byte',
};

/**
 * Formata valor da métrica para exibição
 */
function formatValue(stat: MetricStats): string {
  if (stat.name === 'CLS') {
    return stat.average.toFixed(3);
  }
  return `${Math.round(stat.average)}`;
}

/**
 * Retorna unidade da métrica
 */
function getUnit(name: string): string {
  return name === 'CLS' ? '' : 'ms';
}

/**
 * Retorna classe de cor baseada na classificação
 */
function getColorClass(rating: string): string {
  const colors = {
    good: 'text-green-600',
    'needs-improvement': 'text-yellow-600',
    poor: 'text-red-600',
  };
  return colors[rating as keyof typeof colors] || 'text-gray-600';
}
</script>

<template>
  <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
    <!-- Card para cada métrica -->
    <TorqCard
      v-for="stat in orderedStats"
      :key="stat.name"
      variant="elevated"
      padding="md"
      class="transition-all hover:shadow-lg"
    >
      <!-- Cabeçalho -->
      <div class="text-center">
        <!-- Nome da métrica -->
        <div class="mb-1 text-sm font-semibold text-gray-700">
          {{ stat.name }}
        </div>

        <!-- Descrição -->
        <div class="mb-3 text-xs text-gray-500">
          {{ descriptions[stat.name] }}
        </div>

        <!-- Valor médio -->
        <div
          v-if="stat.count > 0"
          :class="[
            'mb-2 text-4xl font-bold',
            getColorClass(stat.rating)
          ]"
        >
          {{ formatValue(stat) }}
          <span class="text-lg">{{ getUnit(stat.name) }}</span>
        </div>

        <!-- Sem dados -->
        <div
          v-else
          class="mb-2 text-2xl font-bold text-gray-400"
        >
          --
        </div>

        <!-- Chip de classificação -->
        <TorqChip
          v-if="stat.count > 0"
          :label="stat.ratingText"
          :variant="stat.variant"
          size="sm"
        />

        <!-- Distribuição percentual -->
        <div
          v-if="stat.count > 0"
          class="mt-4 space-y-1 text-xs text-gray-600"
        >
          <div class="flex items-center justify-between">
            <span>✅ Bom:</span>
            <span class="font-semibold">{{ stat.good.toFixed(0) }}%</span>
          </div>
          <div class="flex items-center justify-between">
            <span>⚠️ Regular:</span>
            <span class="font-semibold">{{ stat.needsImprovement.toFixed(0) }}%</span>
          </div>
          <div class="flex items-center justify-between">
            <span>❌ Ruim:</span>
            <span class="font-semibold">{{ stat.poor.toFixed(0) }}%</span>
          </div>
        </div>
      </div>

      <!-- Footer com contagem -->
      <template #footer>
        <div class="text-center text-xs text-gray-500">
          {{ stat.count }} medições
        </div>
      </template>
    </TorqCard>
  </div>
</template>

