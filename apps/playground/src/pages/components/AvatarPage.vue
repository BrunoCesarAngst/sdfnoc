<script setup lang="ts">
import { TorqAvatar, TorqCard, TorqSection, TorqBreadcrumb, TorqChip } from "@torq/ds";
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'Avatar' },
        ]"
      />
      <h1 class="text-fg mt-4 mb-2 text-4xl font-bold">TorqAvatar</h1>
      <p class="text-fg-secondary text-lg">
        Avatar de usuário com geração automática de iniciais e suporte para imagens.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Tamanhos</h2>
      <div class="flex items-center gap-4">
        <div class="text-center">
          <TorqAvatar
            initials="JS"
            size="sm"
          />
          <p class="text-fg-secondary mt-2 text-xs">Small</p>
        </div>
        <div class="text-center">
          <TorqAvatar
            initials="MS"
            size="md"
          />
          <p class="text-fg-secondary mt-2 text-xs">Medium</p>
        </div>
        <div class="text-center">
          <TorqAvatar
            initials="PC"
            size="lg"
          />
          <p class="text-fg-secondary mt-2 text-xs">Large</p>
        </div>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Exemplos</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Avatares com diferentes nomes geram iniciais automaticamente.
      </p>
      <div class="flex flex-wrap gap-4">
        <TorqAvatar initials="AP" />
        <TorqAvatar initials="CE" />
        <TorqAvatar initials="FL" />
        <TorqAvatar initials="RS" />
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Com Status</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Avatares podem exibir indicadores de status (online, offline, ocupado).
      </p>
      <div class="flex flex-wrap items-center gap-6">
        <div class="text-center">
          <div class="relative inline-block">
            <TorqAvatar
              initials="JS"
              size="md"
            />
            <span
              class="bg-success-500 border-bg absolute right-0 bottom-0 h-4 w-4 rounded-full border-2"
            ></span>
          </div>
          <p class="text-fg-secondary mt-2 text-xs">Online</p>
        </div>
        <div class="text-center">
          <div class="relative inline-block">
            <TorqAvatar
              initials="MS"
              size="md"
            />
            <span
              class="border-bg absolute right-0 bottom-0 h-4 w-4 rounded-full border-2 bg-gray-400"
            ></span>
          </div>
          <p class="text-fg-secondary mt-2 text-xs">Offline</p>
        </div>
        <div class="text-center">
          <div class="relative inline-block">
            <TorqAvatar
              initials="PC"
              size="md"
            />
            <span
              class="bg-warning-500 border-bg absolute right-0 bottom-0 h-4 w-4 rounded-full border-2"
            ></span>
          </div>
          <p class="text-fg-secondary mt-2 text-xs">Ocupado</p>
        </div>
        <div class="text-center">
          <div class="relative inline-block">
            <TorqAvatar
              initials="AP"
              size="md"
            />
            <span
              class="bg-error-500 border-bg absolute right-0 bottom-0 h-4 w-4 rounded-full border-2"
            ></span>
          </div>
          <p class="text-fg-secondary mt-2 text-xs">Ausente</p>
        </div>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Em Lista de Usuários</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Exemplo de uso em uma lista de usuários com informações adicionais.
      </p>
      <div class="space-y-3">
        <div class="bg-bg-secondary flex items-center gap-3 rounded-lg p-3">
          <div class="relative">
            <TorqAvatar
              initials="JS"
              size="md"
            />
            <span
              class="bg-success-500 border-bg absolute right-0 bottom-0 h-3 w-3 rounded-full border-2"
            ></span>
          </div>
          <div class="flex-1">
            <p class="text-fg font-medium">João Silva</p>
            <p class="text-fg-secondary text-sm">Desenvolvedor Frontend</p>
          </div>
          <TorqChip
            variant="success"
            size="sm"
          >
            Ativo
          </TorqChip>
        </div>
        <div class="bg-bg-secondary flex items-center gap-3 rounded-lg p-3">
          <div class="relative">
            <TorqAvatar
              initials="MS"
              size="md"
            />
            <span
              class="border-bg absolute right-0 bottom-0 h-3 w-3 rounded-full border-2 bg-gray-400"
            ></span>
          </div>
          <div class="flex-1">
            <p class="text-fg font-medium">Maria Santos</p>
            <p class="text-fg-secondary text-sm">Designer UX/UI</p>
          </div>
          <TorqChip
            variant="default"
            size="sm"
          >
            Offline
          </TorqChip>
        </div>
        <div class="bg-bg-secondary flex items-center gap-3 rounded-lg p-3">
          <div class="relative">
            <TorqAvatar
              initials="PC"
              size="md"
            />
            <span
              class="bg-warning-500 border-bg absolute right-0 bottom-0 h-3 w-3 rounded-full border-2"
            ></span>
          </div>
          <div class="flex-1">
            <p class="text-fg font-medium">Pedro Costa</p>
            <p class="text-fg-secondary text-sm">Product Manager</p>
          </div>
          <TorqChip
            variant="warning"
            size="sm"
          >
            Ocupado
          </TorqChip>
        </div>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Como Usar</h2>
      <div
        class="overflow-x-auto rounded-lg bg-[var(--color-gray-900)] p-4 dark:bg-[var(--color-gray-950)]"
      >
        <pre
          class="text-sm text-[var(--color-gray-50)]"
        ><code>&lt;TorqAvatar initials="JS" size="md" /&gt;
&lt;TorqAvatar initials="MS" size="lg" /&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>
