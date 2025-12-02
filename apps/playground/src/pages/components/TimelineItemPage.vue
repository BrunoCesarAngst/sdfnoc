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
      <h1 class="text-fg mt-4 mb-2 text-4xl font-bold">TorqTimelineItem</h1>
      <p class="text-fg-secondary text-lg">
        Item de linha do tempo cronológica para exibir eventos e atividades em ordem temporal. Ideal
        para históricos, logs e atividades do sistema.
      </p>
    </TorqSection>

    <!-- Uso Básico -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Uso Básico</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Timeline simples com itens básicos mostrando título, descrição e data.
      </p>
      <div class="border-primary-200 dark:border-primary-800 relative border-l-2 pl-8">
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
      <h2 class="text-fg mb-4 text-2xl font-semibold">Variantes</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Diferentes variantes para diferentes tipos de eventos.
      </p>
      <div class="border-primary-200 dark:border-primary-800 relative border-l-2 pl-8">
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
      <h2 class="text-fg mb-4 text-2xl font-semibold">Tamanhos</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Diferentes tamanhos para diferentes densidades de interface.
      </p>
      <div class="space-y-6">
        <div class="border-primary-200 dark:border-primary-800 relative border-l-2 pl-8">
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
      <h2 class="text-fg mb-4 text-2xl font-semibold">Como Usar</h2>
      <div
        class="overflow-x-auto rounded-lg bg-[var(--color-gray-900)] p-4 dark:bg-[var(--color-gray-950)]"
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
