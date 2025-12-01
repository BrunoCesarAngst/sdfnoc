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
        Três tamanhos disponíveis para diferentes densidades de interface. Todos os tamanhos
        respeitam o mínimo de 44px de altura (WCAG) para acessibilidade em dispositivos touch.
      </p>
      <div class="flex flex-wrap items-center gap-3">
        <TorqBtn size="sm">Small</TorqBtn>
        <TorqBtn size="md">Medium</TorqBtn>
        <TorqBtn size="lg">Large</TorqBtn>
      </div>
      <div class="bg-bg-secondary mt-4 rounded-lg p-3">
        <p class="text-fg-secondary text-xs">
          <strong>Nota:</strong> O padding lateral é igual entre Medium e Large para manter
          consistência visual. A diferença está no padding vertical e tamanho da fonte.
        </p>
      </div>
    </TorqCard>

    <!-- Botão Block/FullWidth -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Botão Block (Largura Total)</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Use a prop <code class="bg-bg-secondary rounded px-1 py-0.5">block</code> para fazer o botão
        ocupar toda a largura disponível do container.
      </p>
      <div class="space-y-3">
        <TorqBtn
          variant="primary"
          block
        >
          Botão Block
        </TorqBtn>
        <TorqBtn
          variant="secondary"
          block
          icon="mdi:download"
        >
          Download Completo
        </TorqBtn>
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
        Botões podem incluir ícones para melhor comunicação visual. Use a prop
        <code class="bg-bg-secondary rounded px-1 py-0.5">icon</code> para adicionar ícones
        automaticamente, ou use slots para controle total.
      </p>

      <!-- Com prop icon -->
      <div class="mb-6">
        <h3 class="text-fg mb-3 text-lg font-semibold">
          Usando prop <code class="bg-bg-secondary rounded px-1 py-0.5">icon</code>
        </h3>
        <div class="flex flex-wrap gap-3">
          <TorqBtn
            variant="primary"
            icon="mdi:download"
          >
            Download
          </TorqBtn>
          <TorqBtn
            variant="success"
            icon="mdi:check"
          >
            Salvar
          </TorqBtn>
          <TorqBtn
            variant="danger"
            icon="mdi:delete"
          >
            Excluir
          </TorqBtn>
          <TorqBtn
            variant="info"
            icon="mdi:information"
          >
            Informações
          </TorqBtn>
          <TorqBtn
            variant="primary"
            icon="mdi:arrow-right"
            icon-position="right"
          >
            Próximo
          </TorqBtn>
        </div>
      </div>

      <!-- Com slots (método tradicional) -->
      <div>
        <h3 class="text-fg mb-3 text-lg font-semibold">Usando slots (controle total)</h3>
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
        </div>
      </div>
    </TorqCard>

    <!-- Botões só com ícone -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Botões Só com Ícone</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Botões que contêm apenas um ícone requerem a prop
        <code class="bg-bg-secondary rounded px-1 py-0.5">ariaLabel</code> para acessibilidade. O
        tamanho do ícone é ajustado automaticamente baseado no
        <code class="bg-bg-secondary rounded px-1 py-0.5">size</code> do botão. Se você esquecer o
        <code class="bg-bg-secondary rounded px-1 py-0.5">ariaLabel</code>, um warning será exibido
        no console e um fallback será gerado automaticamente.
      </p>

      <!-- Com ariaLabel (recomendado) -->
      <div class="mb-6">
        <h3 class="text-fg mb-3 text-lg font-semibold">✅ Com ariaLabel (Recomendado)</h3>
        <div class="flex flex-wrap items-center gap-3">
          <TorqBtn
            variant="primary"
            size="sm"
            icon="mdi:plus"
            aria-label="Adicionar"
          />
          <TorqBtn
            variant="primary"
            size="md"
            icon="mdi:plus"
            aria-label="Adicionar"
          />
          <TorqBtn
            variant="primary"
            size="lg"
            icon="mdi:plus"
            aria-label="Adicionar"
          />
          <TorqBtn
            variant="secondary"
            icon="mdi:edit"
            aria-label="Editar"
          />
          <TorqBtn
            variant="danger"
            icon="mdi:delete"
            aria-label="Excluir"
          />
          <TorqBtn
            variant="ghost"
            icon="mdi:close"
            aria-label="Fechar"
          />
          <TorqBtn
            variant="success"
            icon="mdi:check"
            aria-label="Confirmar"
          />
        </div>
      </div>

      <!-- Sem ariaLabel (gera warning) -->
      <div>
        <h3 class="text-fg mb-3 text-lg font-semibold">
          ⚠️ Sem ariaLabel (Gera Warning no Console)
        </h3>
        <p class="text-fg-secondary mb-3 text-xs">
          Abra o console do navegador para ver o warning de acessibilidade. Um fallback será gerado
          automaticamente.
        </p>
        <div class="flex flex-wrap items-center gap-3">
          <TorqBtn
            variant="primary"
            icon="mdi:heart"
          />
          <TorqBtn
            variant="secondary"
            icon="mdi:star"
          />
          <TorqBtn
            variant="danger"
            icon="mdi:trash"
          />
        </div>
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
          <TorqBtn
            variant="primary"
            icon="mdi:content-save"
          >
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

  &lt;!-- Botão Block (largura total) --&gt;
  &lt;TorqBtn variant="primary" block&gt;Botão Block&lt;/TorqBtn&gt;

  &lt;!-- Estados --&gt;
  &lt;TorqBtn disabled&gt;Disabled&lt;/TorqBtn&gt;
  &lt;TorqBtn :loading="isLoading"&gt;Loading&lt;/TorqBtn&gt;

  &lt;!-- Com ícone (prop icon) --&gt;
  &lt;TorqBtn variant="primary" icon="mdi:download"&gt;
    Download
  &lt;/TorqBtn&gt;

  &lt;!-- Ícone à direita --&gt;
  &lt;TorqBtn variant="primary" icon="mdi:arrow-right" icon-position="right"&gt;
    Próximo
  &lt;/TorqBtn&gt;

  &lt;!-- Botão só com ícone (requer ariaLabel) --&gt;
  &lt;TorqBtn variant="primary" icon="mdi:plus" aria-label="Adicionar" /&gt;

  &lt;!-- Com slots (controle total) --&gt;
  &lt;TorqBtn variant="primary"&gt;
    &lt;TorqIcon icon="mdi:download" size="16" class="mr-2" /&gt;
    Download
  &lt;/TorqBtn&gt;
&lt;/template&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>
