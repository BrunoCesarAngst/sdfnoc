<script setup lang="ts">
import { ref } from "vue";
import { z } from "zod";
import { TorqInput, TorqCard, TorqSection, TorqBreadcrumb } from "@torq/ds";

const name = ref("");
const email = ref("");
const password = ref("");
const phone = ref("");
const errorField = ref("");
const successField = ref("");

// Schema Zod para validação de email
const emailSchema = z.string().email("Email inválido").optional().or(z.literal(""));

// Schema para campo obrigatório
const requiredSchema = z.string().min(1, "Campo obrigatório");

// Schema para campo com mínimo de caracteres
const minLengthSchema = z.string().min(3, "Mínimo 3 caracteres");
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
        Campo de entrada simples com label e placeholder. Digite nos campos abaixo para ver o valor atualizado.
      </p>
      <div class="space-y-4 max-w-md">
        <TorqInput v-model="name" label="Nome" placeholder="Digite seu nome" />
        <TorqInput v-model="email" type="email" label="Email" placeholder="email@example.com" />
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
        <TorqInput v-model="name" label="Somente Leitura" placeholder="Campo somente leitura" readonly />
        <TorqInput v-model="name" label="Obrigatório" placeholder="Campo obrigatório" required />
      </div>
    </TorqCard>

    <!-- Com Validação -->
    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Com Validação</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Exemplo de campo com validação usando Zod schema. A validação ocorre ao perder o foco.
      </p>
      <div class="space-y-4 max-w-md">
        <TorqInput
          v-model="email"
          type="email"
          label="Email"
          placeholder="email@example.com"
          :zod-schema="emailSchema"
          validate-on-input
        />
        <TorqInput
          v-model="errorField"
          label="Campo com Erro"
          placeholder="Digite algo e apague para ver o erro"
          :zod-schema="requiredSchema"
        />
        <TorqInput
          v-model="successField"
          label="Campo Válido"
          placeholder="Digite algo válido (mínimo 3 caracteres)"
          :zod-schema="minLengthSchema"
        />
      </div>
    </TorqCard>

    <!-- Variantes -->
    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Variantes Visuais</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Diferentes estilos visuais para o input baseados no estado de validação. Cada variante tem cor de borda,
        fundo e ícone distintos para melhor comunicação visual.
      </p>
      <div class="space-y-4 max-w-md">
        <div>
          <TorqInput v-model="name" label="Default" variant="default" placeholder="Variante padrão" />
          <p class="text-xs text-fg-secondary mt-1">Borda cinza, sem ícone - estado normal</p>
        </div>
        <div>
          <TorqInput v-model="name" label="Success" variant="success" placeholder="Campo válido" />
          <p class="text-xs text-fg-secondary mt-1">Borda verde, fundo verde claro, ícone de check ✓</p>
        </div>
        <div>
          <TorqInput v-model="name" label="Warning" variant="warning" placeholder="Atenção necessária" />
          <p class="text-xs text-fg-secondary mt-1">Borda amarela, fundo amarelo claro, ícone de alerta ⚠</p>
        </div>
        <div>
          <TorqInput v-model="name" label="Error" variant="error" placeholder="Campo com erro" />
          <p class="text-xs text-fg-secondary mt-1">Borda vermelha, fundo vermelho claro, ícone de erro ✗</p>
        </div>
      </div>
      <div class="mt-4 p-3 bg-bg-secondary rounded-lg">
        <p class="text-sm text-fg-secondary">
          <strong>Nota:</strong> As variantes são usadas para indicar estados de validação. O estado "error" é
          automaticamente aplicado quando há um erro de validação. Cada variante agora possui:
        </p>
        <ul class="mt-2 text-sm text-fg-secondary list-disc list-inside space-y-1">
          <li>Borda colorida mais espessa (2px) para melhor visibilidade</li>
          <li>Fundo levemente colorido para destacar o estado</li>
          <li>Ícone indicativo no lado direito do campo</li>
          <li>Suporte completo para modo escuro</li>
        </ul>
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
