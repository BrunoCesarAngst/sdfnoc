<script setup lang="ts">
import { ref } from "vue";
import { z } from "zod";
import { TorqTextField, TorqCard, TorqSection, TorqBreadcrumb } from "@torq/ds";

const name = ref("");
const email = ref("");
const phone = ref("");
const cpf = ref("");
const password = ref("");
const description = ref("");
const errorField = ref("");

// Schema Zod para validação
const emailSchema = z.string().email("Email inválido").optional().or(z.literal(""));
const requiredSchema = z.string().min(1, "Este campo é obrigatório");
const passwordSchema = z.string().min(8, "Senha deve ter no mínimo 8 caracteres");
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
      <p class="text-sm text-fg-secondary mb-4">
        Digite nos campos abaixo para ver o valor atualizado em tempo real.
      </p>
      <div class="space-y-4 max-w-md">
        <TorqTextField v-model="name" label="Nome completo" hint="Digite seu nome completo" />
        <TorqTextField v-model="email" label="Email" type="email" required />
      </div>
      <div v-if="name || email" class="mt-4 p-3 bg-bg-secondary rounded-lg">
        <p class="text-sm text-fg">
          <strong>Valores digitados:</strong>
        </p>
        <p class="text-sm text-fg-secondary mt-1">
          Nome: <span class="font-mono text-primary-600 dark:text-primary-400">{{ name || "(vazio)" }}</span>
        </p>
        <p class="text-sm text-fg-secondary">
          Email: <span class="font-mono text-primary-600 dark:text-primary-400">{{ email || "(vazio)" }}</span>
        </p>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Com Máscara</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Campos com máscara para formatação automática de dados. Digite números e veja a formatação automática.
      </p>
      <div class="space-y-4 max-w-md">
        <TorqTextField v-model="phone" label="Telefone" mask="(##) #####-####" />
        <TorqTextField v-model="cpf" label="CPF" mask="###.###.###-##" />
      </div>
      <div v-if="phone || cpf" class="mt-4 p-3 bg-bg-secondary rounded-lg">
        <p class="text-sm text-fg">
          <strong>Valores formatados:</strong>
        </p>
        <p class="text-sm text-fg-secondary mt-1">
          Telefone: <span class="font-mono text-primary-600 dark:text-primary-400">{{ phone || "(vazio)" }}</span>
        </p>
        <p class="text-sm text-fg-secondary">
          CPF: <span class="font-mono text-primary-600 dark:text-primary-400">{{ cpf || "(vazio)" }}</span>
        </p>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Com Validação</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Campos com validação em tempo real usando Zod schema e feedback visual.
      </p>
      <div class="space-y-4 max-w-md">
        <TorqTextField
          v-model="email"
          label="Email"
          type="email"
          :zod-schema="emailSchema"
          validate-on-input
          hint="Digite um email válido"
        />
        <TorqTextField
          v-model="errorField"
          label="Campo com Erro"
          :zod-schema="requiredSchema"
          hint="Apague o conteúdo para ver o erro"
        />
        <TorqTextField
          v-model="password"
          label="Senha"
          type="password"
          :zod-schema="passwordSchema"
          hint="Mínimo 8 caracteres"
        />
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Estados e Variantes</h2>
      <p class="text-sm text-fg-secondary mb-4">Diferentes estados e variantes do campo.</p>
      <div class="space-y-4 max-w-md">
        <TorqTextField v-model="name" label="Normal" hint="Campo normal" />
        <TorqTextField v-model="name" label="Desabilitado" disabled hint="Campo desabilitado" />
        <TorqTextField v-model="name" label="Somente Leitura" readonly hint="Campo somente leitura" />
        <TorqTextField v-model="description" label="Descrição" hint="Campo de texto longo" />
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
