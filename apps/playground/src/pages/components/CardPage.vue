<script setup lang="ts">
import { TorqCard, TorqSection, TorqBreadcrumb, TorqBtn, TorqIcon, TorqDivider } from "@torq/ds";
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'Card' },
        ]"
      />
      <h1 class="text-fg mt-4 mb-2 text-4xl font-bold">TorqCard</h1>
      <p class="text-fg-secondary text-lg">
        Container versátil para agrupar conteúdo relacionado. Ideal para layouts e organização
        visual.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Card Simples</h2>
      <p class="text-fg-secondary">
        Card básico para exibir conteúdo. Pode conter qualquer tipo de conteúdo interno.
      </p>
    </TorqCard>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <TorqCard>
        <h3 class="text-fg mb-2 font-semibold">Card com Título</h3>
        <p class="text-fg-secondary mb-4 text-sm">Conteúdo do card aqui.</p>
        <TorqBtn
          variant="primary"
          size="sm"
        >
          Ação
        </TorqBtn>
      </TorqCard>
      <TorqCard>
        <div class="mb-3 flex items-center gap-3">
          <div class="bg-primary-100 dark:bg-primary-900 rounded-lg p-2">
            <TorqIcon
              icon="mdi:star"
              size="24"
              class="text-primary-600 dark:text-primary-400"
            />
          </div>
          <div>
            <h3 class="text-fg font-semibold">Card com Ícone</h3>
            <p class="text-fg-secondary text-sm">Card com ícone destacado</p>
          </div>
        </div>
      </TorqCard>
    </div>

    <!-- Card com Header e Footer -->
    <TorqCard>
      <div class="mb-4 flex items-center justify-between">
        <h2 class="text-fg text-2xl font-semibold">Card com Header</h2>
        <TorqBtn
          variant="ghost"
          size="sm"
        >
          <TorqIcon
            icon="mdi:dots-vertical"
            size="20"
          />
        </TorqBtn>
      </div>
      <p class="text-fg-secondary mb-4">
        Card com header customizado e ações no canto superior direito.
      </p>
      <TorqDivider />
      <div class="mt-4 flex gap-2">
        <TorqBtn
          variant="primary"
          size="sm"
        >
          Ação Principal
        </TorqBtn>
        <TorqBtn
          variant="secondary"
          size="sm"
        >
          Ação Secundária
        </TorqBtn>
      </div>
    </TorqCard>

    <!-- Cards em Grid -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Cards em Grid</h2>
      <p class="text-fg-secondary mb-4 text-sm">Exemplo de cards organizados em grid responsivo.</p>
      <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
        <TorqCard
          class="from-primary-50 to-primary-100 dark:from-primary-950 dark:to-primary-900 border-primary-200 dark:border-primary-800 bg-gradient-to-br"
        >
          <div class="mb-3 flex items-center gap-3">
            <div class="bg-primary-500 rounded-lg p-2">
              <TorqIcon
                icon="mdi:chart-line"
                size="24"
                class="text-white"
              />
            </div>
            <div>
              <h3 class="text-fg font-semibold">Vendas</h3>
              <p class="text-primary-600 dark:text-primary-400 text-2xl font-bold">R$ 12.450</p>
            </div>
          </div>
          <p class="text-fg-secondary text-sm">+12% em relação ao mês anterior</p>
        </TorqCard>

        <TorqCard
          class="from-success-50 to-success-100 dark:from-success-950 dark:to-success-900 border-success-200 dark:border-success-800 bg-gradient-to-br"
        >
          <div class="mb-3 flex items-center gap-3">
            <div class="bg-success-500 rounded-lg p-2">
              <TorqIcon
                icon="mdi:account-group"
                size="24"
                class="text-white"
              />
            </div>
            <div>
              <h3 class="text-fg font-semibold">Usuários</h3>
              <p class="text-success-600 dark:text-success-400 text-2xl font-bold">1.234</p>
            </div>
          </div>
          <p class="text-fg-secondary text-sm">+8% novos usuários este mês</p>
        </TorqCard>

        <TorqCard
          class="from-info-50 to-info-100 dark:from-info-950 dark:to-info-900 border-info-200 dark:border-info-800 bg-gradient-to-br"
        >
          <div class="mb-3 flex items-center gap-3">
            <div class="bg-info-500 rounded-lg p-2">
              <TorqIcon
                icon="mdi:file-document"
                size="24"
                class="text-white"
              />
            </div>
            <div>
              <h3 class="text-fg font-semibold">Documentos</h3>
              <p class="text-info-600 dark:text-info-400 text-2xl font-bold">456</p>
            </div>
          </div>
          <p class="text-fg-secondary text-sm">Documentos processados hoje</p>
        </TorqCard>
      </div>
    </TorqCard>

    <!-- Card com Lista -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Card com Lista</h2>
      <div class="space-y-3">
        <div class="bg-bg-secondary flex items-center justify-between rounded-lg p-3">
          <div class="flex items-center gap-3">
            <TorqIcon
              icon="mdi:check-circle"
              size="20"
              class="text-success-500"
            />
            <span class="text-fg">Tarefa concluída</span>
          </div>
          <TorqBtn
            variant="ghost"
            size="sm"
          >
            Ver
          </TorqBtn>
        </div>
        <div class="bg-bg-secondary flex items-center justify-between rounded-lg p-3">
          <div class="flex items-center gap-3">
            <TorqIcon
              icon="mdi:clock-outline"
              size="20"
              class="text-warning-500"
            />
            <span class="text-fg">Tarefa em andamento</span>
          </div>
          <TorqBtn
            variant="ghost"
            size="sm"
          >
            Ver
          </TorqBtn>
        </div>
        <div class="bg-bg-secondary flex items-center justify-between rounded-lg p-3">
          <div class="flex items-center gap-3">
            <TorqIcon
              icon="mdi:alert-circle"
              size="20"
              class="text-error-500"
            />
            <span class="text-fg">Tarefa pendente</span>
          </div>
          <TorqBtn
            variant="ghost"
            size="sm"
          >
            Ver
          </TorqBtn>
        </div>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Como Usar</h2>
      <div
        class="overflow-x-auto rounded-lg bg-[var(--color-gray-900)] p-4 dark:bg-[var(--color-gray-950)]"
      >
        <pre class="text-sm text-[var(--color-gray-50)]"><code>&lt;TorqCard&gt;
  &lt;h3&gt;Título&lt;/h3&gt;
  &lt;p&gt;Conteúdo do card&lt;/p&gt;
  &lt;TorqBtn&gt;Ação&lt;/TorqBtn&gt;
&lt;/TorqCard&gt;

&lt;!-- Card com gradiente --&gt;
&lt;TorqCard class="bg-gradient-to-br from-primary-50 to-primary-100"&gt;
  &lt;!-- Conteúdo --&gt;
&lt;/TorqCard&gt;

&lt;!-- Cards em grid --&gt;
&lt;div class="grid grid-cols-1 md:grid-cols-3 gap-4"&gt;
  &lt;TorqCard&gt;Card 1&lt;/TorqCard&gt;
  &lt;TorqCard&gt;Card 2&lt;/TorqCard&gt;
  &lt;TorqCard&gt;Card 3&lt;/TorqCard&gt;
&lt;/div&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>
