<script setup lang="ts">
import { ref } from "vue";
import { TorqTextField, TorqCard, TorqSection, TorqBreadcrumb } from "@torq/ds";

const name = ref("");
const email = ref("");
const phone = ref("");
const cpf = ref("");
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'TextField' },
        ]"
      />
      <h1 class="text-4xl font-bold mt-4 mb-2 text-fg">TorqTextField</h1>
      <p class="text-lg text-fg-secondary">
        Campo de texto avançado com validação, máscaras e feedback visual completo.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Uso Básico</h2>
      <div class="space-y-4 max-w-md">
        <TorqTextField v-model="name" label="Nome completo" hint="Digite seu nome completo" />
        <TorqTextField v-model="email" label="Email" type="email" required />
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Com Máscara</h2>
      <div class="space-y-4 max-w-md">
        <TorqTextField v-model="phone" label="Telefone" mask="(##) #####-####" />
        <TorqTextField v-model="cpf" label="CPF" mask="###.###.###-##" />
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Como Usar</h2>
      <div
        class="bg-[var(--color-gray-900)] dark:bg-[var(--color-gray-950)] rounded-lg p-4 overflow-x-auto"
      >
        <pre
          class="text-sm text-[var(--color-gray-50)]"
        ><code>&lt;TorqTextField v-model="name" label="Nome" hint="Dica de ajuda" /&gt;
&lt;TorqTextField v-model="phone" label="Telefone" mask="(##) #####-####" /&gt;
&lt;TorqTextField v-model="email" label="Email" type="email" required /&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>
