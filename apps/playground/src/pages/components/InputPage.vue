<script setup lang="ts">
import { ref } from "vue";
import { TorqInput, TorqCard, TorqSection, TorqBreadcrumb } from "@torq/ds";

const name = ref("");
const email = ref("");
const password = ref("");
const phone = ref("");
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'Input' },
        ]"
      />
      <h1 class="text-4xl font-bold mt-4 mb-2 text-fg">TorqInput</h1>
      <p class="text-lg text-fg-secondary">
        Campo de entrada de texto básico e versátil. Ideal para captura de dados simples.
      </p>
    </TorqSection>

    <!-- Básico -->
    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Uso Básico</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Campo de entrada simples com label e placeholder.
      </p>
      <div class="space-y-4 max-w-md">
        <TorqInput v-model="name" label="Nome" placeholder="Digite seu nome" />
        <TorqInput v-model="email" type="email" label="Email" placeholder="email@example.com" />
      </div>
    </TorqCard>

    <!-- Tipos -->
    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Tipos de Input</h2>
      <p class="text-sm text-fg-secondary mb-4">Suporte para diferentes tipos de entrada HTML5.</p>
      <div class="space-y-4 max-w-md">
        <TorqInput v-model="email" type="email" label="Email" />
        <TorqInput v-model="password" type="password" label="Senha" />
        <TorqInput v-model="phone" type="tel" label="Telefone" />
      </div>
    </TorqCard>

    <!-- Tamanhos -->
    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Tamanhos</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Três tamanhos disponíveis para diferentes contextos.
      </p>
      <div class="space-y-4 max-w-md">
        <TorqInput v-model="name" label="Small" size="sm" placeholder="Tamanho pequeno" />
        <TorqInput v-model="name" label="Medium" size="md" placeholder="Tamanho médio" />
        <TorqInput v-model="name" label="Large" size="lg" placeholder="Tamanho grande" />
      </div>
    </TorqCard>

    <!-- Estados -->
    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Estados</h2>
      <p class="text-sm text-fg-secondary mb-4">Estados visuais para feedback ao usuário.</p>
      <div class="space-y-4 max-w-md">
        <TorqInput v-model="name" label="Normal" placeholder="Campo normal" />
        <TorqInput v-model="name" label="Desabilitado" placeholder="Campo desabilitado" disabled />
      </div>
    </TorqCard>

    <!-- Código de Exemplo -->
    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Como Usar</h2>
      <div
        class="bg-[var(--color-gray-900)] dark:bg-[var(--color-gray-950)] rounded-lg p-4 overflow-x-auto"
      >
        <pre class="text-sm text-[var(--color-gray-50)]"><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue';
import { TorqInput } from '@torq/ds';

const name = ref('');
const email = ref('');
&lt;/script&gt;

&lt;template&gt;
  &lt;TorqInput v-model="name" label="Nome" placeholder="Digite seu nome" /&gt;
  &lt;TorqInput v-model="email" type="email" label="Email" /&gt;
  &lt;TorqInput v-model="name" size="sm" label="Small" /&gt;
  &lt;TorqInput v-model="name" disabled label="Desabilitado" /&gt;
&lt;/template&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>
