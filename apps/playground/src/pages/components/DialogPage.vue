<script setup lang="ts">
import { ref } from "vue";
import { TorqDialog, TorqBtn, TorqCard, TorqSection, TorqBreadcrumb, TorqInput, TorqIcon } from "@torq/ds";

const showDialog = ref(false);
const showConfirmDialog = ref(false);
const showLargeDialog = ref(false);
const showFormDialog = ref(false);
const showFullscreenDialog = ref(false);
const formData = ref({ name: "", email: "" });
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'Dialog' },
        ]"
      />
      <h1 class="text-4xl font-bold mt-4 mb-2 text-fg">TorqDialog</h1>
      <p class="text-lg text-fg-secondary">
        Diálogo modal para exibir conteúdo importante, confirmações e formulários.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Diálogo Simples</h2>
      <TorqBtn variant="primary" @click="showDialog = true">Abrir Dialog</TorqBtn>
      <TorqDialog v-model="showDialog" titulo="Exemplo de Dialog" width="500px">
        <p class="text-fg-secondary mb-4">
          Este é um exemplo de dialog. Você pode adicionar qualquer conteúdo aqui.
        </p>
        <template #actions>
          <TorqBtn variant="secondary" @click="showDialog = false">Cancelar</TorqBtn>
          <TorqBtn variant="primary" @click="showDialog = false">Confirmar</TorqBtn>
        </template>
      </TorqDialog>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Diálogo de Confirmação</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Diálogo para confirmar ações importantes ou destrutivas.
      </p>
      <TorqBtn variant="danger" @click="showConfirmDialog = true">
        <TorqIcon icon="mdi:delete" size="16" class="mr-2" />
        Excluir Item
      </TorqBtn>
      <TorqDialog v-model="showConfirmDialog" titulo="Confirmar Exclusão" width="400px">
        <div class="flex items-start gap-4">
          <div class="p-3 bg-error-100 dark:bg-error-900 rounded-lg">
            <TorqIcon icon="mdi:alert-circle" size="32" class="text-error-600 dark:text-error-400" />
          </div>
          <div class="flex-1">
            <p class="text-fg font-medium mb-2">Atenção!</p>
        <p class="text-fg-secondary">
          Tem certeza que deseja excluir este item? Esta ação não pode ser desfeita.
        </p>
          </div>
        </div>
        <template #actions>
          <TorqBtn variant="secondary" @click="showConfirmDialog = false">Cancelar</TorqBtn>
          <TorqBtn variant="danger" @click="showConfirmDialog = false">Excluir</TorqBtn>
        </template>
      </TorqDialog>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Diálogo Grande</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Diálogo com largura maior para conteúdo extenso.
      </p>
      <TorqBtn variant="primary" @click="showLargeDialog = true">Abrir Diálogo Grande</TorqBtn>
      <TorqDialog v-model="showLargeDialog" titulo="Diálogo Grande" width="800px">
        <div class="space-y-4">
          <p class="text-fg-secondary">
            Este é um exemplo de diálogo com largura maior, ideal para exibir conteúdo mais extenso,
            como tabelas, listas longas ou formulários complexos.
          </p>
          <div class="bg-bg-secondary p-4 rounded-lg">
            <h3 class="font-semibold mb-2 text-fg">Conteúdo Exemplo</h3>
            <p class="text-sm text-fg-secondary">
              Aqui você pode colocar qualquer tipo de conteúdo: imagens, tabelas, gráficos, etc.
            </p>
          </div>
        </div>
        <template #actions>
          <TorqBtn variant="secondary" @click="showLargeDialog = false">Fechar</TorqBtn>
          <TorqBtn variant="primary" @click="showLargeDialog = false">Confirmar</TorqBtn>
        </template>
      </TorqDialog>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Diálogo com Formulário</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Diálogo contendo um formulário completo.
      </p>
      <TorqBtn variant="primary" @click="showFormDialog = true">
        <TorqIcon icon="mdi:plus" size="16" class="mr-2" />
        Novo Usuário
      </TorqBtn>
      <TorqDialog v-model="showFormDialog" titulo="Novo Usuário" width="500px">
        <div class="space-y-4">
          <TorqInput
            v-model="formData.name"
            label="Nome completo"
            placeholder="Digite o nome"
            required
          />
          <TorqInput
            v-model="formData.email"
            type="email"
            label="Email"
            placeholder="email@example.com"
            required
          />
        </div>
        <template #actions>
          <TorqBtn variant="secondary" @click="showFormDialog = false">Cancelar</TorqBtn>
          <TorqBtn
            variant="primary"
            @click="
              showFormDialog = false;
              formData = { name: '', email: '' };
            "
          >
            Salvar
          </TorqBtn>
        </template>
      </TorqDialog>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Tamanhos de Diálogo</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Diferentes tamanhos para diferentes necessidades.
      </p>
      <div class="flex flex-wrap gap-3">
        <TorqBtn variant="primary" size="sm" @click="showDialog = true">Pequeno (400px)</TorqBtn>
        <TorqBtn variant="primary" size="sm" @click="showLargeDialog = true">Médio (800px)</TorqBtn>
        <TorqBtn variant="primary" size="sm" @click="showFullscreenDialog = true">
          Fullscreen
        </TorqBtn>
      </div>
      <TorqDialog v-model="showFullscreenDialog" titulo="Diálogo Fullscreen" width="100%">
        <p class="text-fg-secondary">
          Este diálogo ocupa toda a largura da tela, ideal para conteúdo muito extenso ou
          visualizações complexas.
        </p>
        <template #actions>
          <TorqBtn variant="secondary" @click="showFullscreenDialog = false">Fechar</TorqBtn>
        </template>
      </TorqDialog>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Como Usar</h2>
      <div
        class="bg-[var(--color-gray-900)] dark:bg-[var(--color-gray-950)] rounded-lg p-4 overflow-x-auto"
      >
        <pre class="text-sm text-[var(--color-gray-50)]"><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue';
import { TorqDialog, TorqBtn } from '@torq/ds';

const showDialog = ref(false);
&lt;/script&gt;

&lt;template&gt;
  &lt;TorqBtn @click="showDialog = true"&gt;Abrir Dialog&lt;/TorqBtn&gt;

  &lt;TorqDialog v-model="showDialog" titulo="Título" width="500px"&gt;
    &lt;p&gt;Conteúdo do dialog&lt;/p&gt;
    &lt;template #actions&gt;
      &lt;TorqBtn @click="showDialog = false"&gt;Fechar&lt;/TorqBtn&gt;
    &lt;/template&gt;
  &lt;/TorqDialog&gt;
&lt;/template&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>
