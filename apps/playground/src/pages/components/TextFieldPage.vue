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
      <h1 class="text-fg mt-4 mb-2 text-4xl font-bold">TorqTextField</h1>
      <p class="text-fg-secondary text-lg">
        Campo de texto avançado com validação, máscaras e feedback visual completo.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Uso Básico</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Digite nos campos abaixo para ver o valor atualizado em tempo real.
      </p>
      <div class="max-w-md space-y-4">
        <TorqTextField
          v-model="name"
          label="Nome completo"
          hint="Digite seu nome completo"
        />
        <TorqTextField
          v-model="email"
          label="Email"
          type="email"
          required
        />
      </div>
      <div
        v-if="name || email"
        class="bg-bg-secondary mt-4 rounded-lg p-3"
      >
        <p class="text-fg text-sm">
          <strong>Valores digitados:</strong>
        </p>
        <p class="text-fg-secondary mt-1 text-sm">
          Nome:
          <span class="text-primary-600 dark:text-primary-400 font-mono">{{
            name || "(vazio)"
          }}</span>
        </p>
        <p class="text-fg-secondary text-sm">
          Email:
          <span class="text-primary-600 dark:text-primary-400 font-mono">{{
            email || "(vazio)"
          }}</span>
        </p>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Com Máscara</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Campos com máscara para formatação automática de dados. Digite números e veja a formatação
        automática.
      </p>
      <div class="max-w-md space-y-4">
        <TorqTextField
          v-model="phone"
          label="Telefone"
          mask="(##) #####-####"
        />
        <TorqTextField
          v-model="cpf"
          label="CPF"
          mask="###.###.###-##"
        />
      </div>
      <div
        v-if="phone || cpf"
        class="bg-bg-secondary mt-4 rounded-lg p-3"
      >
        <p class="text-fg text-sm">
          <strong>Valores formatados:</strong>
        </p>
        <p class="text-fg-secondary mt-1 text-sm">
          Telefone:
          <span class="text-primary-600 dark:text-primary-400 font-mono">{{
            phone || "(vazio)"
          }}</span>
        </p>
        <p class="text-fg-secondary text-sm">
          CPF:
          <span class="text-primary-600 dark:text-primary-400 font-mono">{{
            cpf || "(vazio)"
          }}</span>
        </p>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Com Validação</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Campos com validação em tempo real usando Zod schema e feedback visual.
      </p>
      <div class="max-w-md space-y-4">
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
      <h2 class="text-fg mb-4 text-2xl font-semibold">Estados e Variantes</h2>
      <p class="text-fg-secondary mb-4 text-sm">Diferentes estados e variantes do campo.</p>
      <div class="max-w-md space-y-4">
        <TorqTextField
          v-model="name"
          label="Normal"
          hint="Campo normal"
        />
        <TorqTextField
          v-model="name"
          label="Desabilitado"
          disabled
          hint="Campo desabilitado"
        />
        <TorqTextField
          v-model="name"
          label="Somente Leitura"
          readonly
          hint="Campo somente leitura"
        />
        <TorqTextField
          v-model="description"
          label="Descrição"
          hint="Campo de texto longo"
        />
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Como Usar</h2>
      <div
        class="overflow-x-auto rounded-lg bg-[var(--color-gray-900)] p-4 dark:bg-[var(--color-gray-950)]"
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
