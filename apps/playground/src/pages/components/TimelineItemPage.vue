<script setup lang="ts">
import { TorqTimelineItem, TorqCard, TorqSection, TorqBreadcrumb } from "@torq/ds";
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'TimelineItem' },
        ]"
      />
      <h1 class="text-4xl font-bold mt-4 mb-2 text-fg">TorqTimelineItem</h1>
      <p class="text-lg text-fg-secondary">
        Item de linha do tempo cronológica para exibir eventos e atividades em ordem temporal. Ideal
        para históricos, logs e atividades do sistema.
      </p>
    </TorqSection>

    <!-- Uso Básico -->
    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Uso Básico</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Timeline simples com itens básicos mostrando título, descrição e data.
      </p>
      <div class="relative pl-8 border-l-2 border-primary-200 dark:border-primary-800">
        <TorqTimelineItem
          title="Evento Inicial"
          description="Primeiro evento da timeline"
          date="2024-01-15 10:00"
          icon="mdi:circle"
          variant="primary"
        />
        <TorqTimelineItem
          title="Evento Intermediário"
          description="Segundo evento importante"
          date="2024-01-15 14:30"
          icon="mdi:check-circle"
          variant="success"
        />
        <TorqTimelineItem
          title="Evento Final"
          description="Último evento da sequência"
          date="2024-01-15 18:00"
          icon="mdi:flag"
          variant="warning"
          :is-last="true"
        />
      </div>
    </TorqCard>

    <!-- Com Diferentes Variantes -->
    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Variantes</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Diferentes variantes para diferentes tipos de eventos.
      </p>
      <div class="relative pl-8 border-l-2 border-primary-200 dark:border-primary-800">
        <TorqTimelineItem
          title="Informação"
          description="Evento informativo"
          date="2024-01-15 10:00"
          icon="mdi:information"
          variant="info"
        />
        <TorqTimelineItem
          title="Sucesso"
          description="Operação concluída com sucesso"
          date="2024-01-15 11:00"
          icon="mdi:check"
          variant="success"
        />
        <TorqTimelineItem
          title="Aviso"
          description="Atenção necessária"
          date="2024-01-15 12:00"
          icon="mdi:alert"
          variant="warning"
        />
        <TorqTimelineItem
          title="Erro"
          description="Erro detectado"
          date="2024-01-15 13:00"
          icon="mdi:alert-circle"
          variant="error"
          :is-last="true"
        />
      </div>
    </TorqCard>

    <!-- Tamanhos -->
    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Tamanhos</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Diferentes tamanhos para diferentes densidades de interface.
      </p>
      <div class="space-y-6">
        <div class="relative pl-8 border-l-2 border-primary-200 dark:border-primary-800">
          <TorqTimelineItem
            title="Pequeno"
            description="Timeline item pequeno"
            date="2024-01-15"
            icon="mdi:circle"
            size="sm"
          />
          <TorqTimelineItem
            title="Médio"
            description="Timeline item médio (padrão)"
            date="2024-01-15"
            icon="mdi:circle"
            size="md"
          />
          <TorqTimelineItem
            title="Grande"
            description="Timeline item grande"
            date="2024-01-15"
            icon="mdi:circle"
            size="lg"
            :is-last="true"
          />
        </div>
      </div>
    </TorqCard>

    <!-- Como Usar -->
    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Como Usar</h2>
      <div
        class="bg-[var(--color-gray-900)] dark:bg-[var(--color-gray-950)] rounded-lg p-4 overflow-x-auto"
      >
        <pre class="text-sm text-[var(--color-gray-50)]"><code>&lt;template&gt;
  &lt;div class="relative pl-8 border-l-2 border-primary-200"&gt;
    &lt;TorqTimelineItem
      title="Evento"
      description="Descrição do evento"
      date="2024-01-15 10:00"
      icon="mdi:circle"
      variant="primary"
      size="md"
    /&gt;
    &lt;TorqTimelineItem
      title="Último Evento"
      description="Descrição"
      date="2024-01-15 11:00"
      icon="mdi:check"
      variant="success"
      :is-last="true"
    /&gt;
  &lt;/div&gt;
&lt;/template&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>

