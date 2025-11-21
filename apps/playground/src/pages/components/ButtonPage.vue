<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { TorqBtn, TorqCard, TorqSection, TorqIcon, TorqBreadcrumb } from "@torq/ds";

const router = useRouter();
const loading = ref(false);

function handleLoading() {
  loading.value = true;
  setTimeout(() => {
    loading.value = false;
  }, 2000);
}
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'Botão' },
        ]"
      />
      <h1 class="text-fg mt-4 mb-2 text-4xl font-bold">TorqBtn</h1>
      <p class="text-fg-secondary text-lg">
        Botão versátil com múltiplas variantes, tamanhos e estados. Ideal para ações principais e
        secundárias na interface.
      </p>
    </TorqSection>

    <!-- Variantes -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Variantes</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        O TorqBtn oferece 7 variantes diferentes para diferentes contextos de uso.
      </p>
      <div class="flex flex-wrap gap-3">
        <TorqBtn variant="primary">Primary</TorqBtn>
        <TorqBtn variant="secondary">Secondary</TorqBtn>
        <TorqBtn variant="success">Success</TorqBtn>
        <TorqBtn variant="warning">Warning</TorqBtn>
        <TorqBtn variant="danger">Danger</TorqBtn>
        <TorqBtn variant="info">Info</TorqBtn>
        <TorqBtn variant="ghost">Ghost</TorqBtn>
      </div>
    </TorqCard>

    <!-- Tamanhos -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Tamanhos</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Três tamanhos disponíveis para diferentes densidades de interface.
      </p>
      <div class="flex flex-wrap items-center gap-3">
        <TorqBtn size="sm">Small</TorqBtn>
        <TorqBtn size="md">Medium</TorqBtn>
        <TorqBtn size="lg">Large</TorqBtn>
      </div>
    </TorqCard>

    <!-- Estados -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Estados</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Estados especiais para feedback visual e controle de interação. Clique no botão de loading
        para ver a animação.
      </p>
      <div class="flex flex-wrap gap-3">
        <TorqBtn variant="primary">Normal</TorqBtn>
        <TorqBtn
          variant="primary"
          disabled
        >
          Disabled
        </TorqBtn>
        <TorqBtn
          variant="primary"
          :loading="loading"
          @click="handleLoading"
        >
          {{ loading ? "Carregando..." : "Clique para carregar" }}
        </TorqBtn>
      </div>
      <div
        v-if="loading"
        class="bg-primary-50 dark:bg-primary-950 mt-4 rounded-lg p-3"
      >
        <p class="text-fg text-sm">
          <strong>Estado:</strong>
          <span class="text-primary-600 dark:text-primary-400">Carregando...</span>
        </p>
      </div>
    </TorqCard>

    <!-- Com Ícones -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Com Ícones</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Botões podem incluir ícones para melhor comunicação visual.
      </p>
      <div class="flex flex-wrap gap-3">
        <TorqBtn variant="primary">
          <TorqIcon
            icon="mdi:download"
            size="16"
            class="mr-2"
          />
          Download
        </TorqBtn>
        <TorqBtn variant="success">
          <TorqIcon
            icon="mdi:check"
            size="16"
            class="mr-2"
          />
          Salvar
        </TorqBtn>
        <TorqBtn variant="danger">
          <TorqIcon
            icon="mdi:delete"
            size="16"
            class="mr-2"
          />
          Excluir
        </TorqBtn>
        <TorqBtn variant="info">
          <TorqIcon
            icon="mdi:information"
            size="16"
            class="mr-2"
          />
          Informações
        </TorqBtn>
      </div>
    </TorqCard>

    <!-- Exemplo de Uso -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Exemplo Prático</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Exemplo de uso em um formulário com ações primárias e secundárias.
      </p>
      <div class="bg-bg-secondary border-border rounded-lg border p-6">
        <div class="flex justify-end gap-3">
          <TorqBtn
            variant="ghost"
            @click="router.push('/components')"
          >
            Cancelar
          </TorqBtn>
          <TorqBtn variant="primary">
            <TorqIcon
              icon="mdi:content-save"
              size="16"
              class="mr-2"
            />
            Salvar Alterações
          </TorqBtn>
        </div>
      </div>
    </TorqCard>

    <!-- Código de Exemplo -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Como Usar</h2>
      <div
        class="overflow-x-auto rounded-lg bg-[var(--color-gray-900)] p-4 dark:bg-[var(--color-gray-950)]"
      >
        <pre class="text-sm text-[var(--color-gray-50)]"><code>&lt;script setup lang="ts"&gt;
import { TorqBtn, TorqIcon } from '@torq/ds';
&lt;/script&gt;

&lt;template&gt;
  &lt;!-- Variantes --&gt;
  &lt;TorqBtn variant="primary"&gt;Primary&lt;/TorqBtn&gt;
  &lt;TorqBtn variant="secondary"&gt;Secondary&lt;/TorqBtn&gt;

  &lt;!-- Tamanhos --&gt;
  &lt;TorqBtn size="sm"&gt;Small&lt;/TorqBtn&gt;
  &lt;TorqBtn size="md"&gt;Medium&lt;/TorqBtn&gt;
  &lt;TorqBtn size="lg"&gt;Large&lt;/TorqBtn&gt;

  &lt;!-- Estados --&gt;
  &lt;TorqBtn disabled&gt;Disabled&lt;/TorqBtn&gt;
  &lt;TorqBtn :loading="isLoading"&gt;Loading&lt;/TorqBtn&gt;

  &lt;!-- Com ícone --&gt;
  &lt;TorqBtn variant="primary"&gt;
    &lt;TorqIcon icon="mdi:download" size="16" class="mr-2" /&gt;
    Download
  &lt;/TorqBtn&gt;
&lt;/template&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>
