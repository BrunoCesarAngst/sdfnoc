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
      <h1 class="text-4xl font-bold mt-4 mb-2 text-fg">TorqAvatar</h1>
      <p class="text-lg text-fg-secondary">
        Avatar de usuário com geração automática de iniciais e suporte para imagens.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Tamanhos</h2>
      <div class="flex gap-4 items-center">
        <div class="text-center">
          <TorqAvatar initials="JS" size="sm" />
          <p class="text-xs text-fg-secondary mt-2">Small</p>
        </div>
        <div class="text-center">
          <TorqAvatar initials="MS" size="md" />
          <p class="text-xs text-fg-secondary mt-2">Medium</p>
        </div>
        <div class="text-center">
          <TorqAvatar initials="PC" size="lg" />
          <p class="text-xs text-fg-secondary mt-2">Large</p>
        </div>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Exemplos</h2>
      <p class="text-sm text-fg-secondary mb-4">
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
      <h2 class="text-2xl font-semibold mb-4 text-fg">Com Status</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Avatares podem exibir indicadores de status (online, offline, ocupado).
      </p>
      <div class="flex flex-wrap items-center gap-6">
        <div class="text-center">
          <div class="relative inline-block">
            <TorqAvatar initials="JS" size="md" />
            <span class="absolute bottom-0 right-0 w-4 h-4 bg-success-500 border-2 border-bg rounded-full"></span>
          </div>
          <p class="text-xs text-fg-secondary mt-2">Online</p>
        </div>
        <div class="text-center">
          <div class="relative inline-block">
            <TorqAvatar initials="MS" size="md" />
            <span class="absolute bottom-0 right-0 w-4 h-4 bg-gray-400 border-2 border-bg rounded-full"></span>
          </div>
          <p class="text-xs text-fg-secondary mt-2">Offline</p>
        </div>
        <div class="text-center">
          <div class="relative inline-block">
            <TorqAvatar initials="PC" size="md" />
            <span class="absolute bottom-0 right-0 w-4 h-4 bg-warning-500 border-2 border-bg rounded-full"></span>
          </div>
          <p class="text-xs text-fg-secondary mt-2">Ocupado</p>
        </div>
        <div class="text-center">
          <div class="relative inline-block">
            <TorqAvatar initials="AP" size="md" />
            <span class="absolute bottom-0 right-0 w-4 h-4 bg-error-500 border-2 border-bg rounded-full"></span>
          </div>
          <p class="text-xs text-fg-secondary mt-2">Ausente</p>
        </div>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Em Lista de Usuários</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Exemplo de uso em uma lista de usuários com informações adicionais.
      </p>
      <div class="space-y-3">
        <div class="flex items-center gap-3 p-3 bg-bg-secondary rounded-lg">
          <div class="relative">
            <TorqAvatar initials="JS" size="md" />
            <span class="absolute bottom-0 right-0 w-3 h-3 bg-success-500 border-2 border-bg rounded-full"></span>
          </div>
          <div class="flex-1">
            <p class="font-medium text-fg">João Silva</p>
            <p class="text-sm text-fg-secondary">Desenvolvedor Frontend</p>
          </div>
          <TorqChip variant="success" size="sm">Ativo</TorqChip>
        </div>
        <div class="flex items-center gap-3 p-3 bg-bg-secondary rounded-lg">
          <div class="relative">
            <TorqAvatar initials="MS" size="md" />
            <span class="absolute bottom-0 right-0 w-3 h-3 bg-gray-400 border-2 border-bg rounded-full"></span>
          </div>
          <div class="flex-1">
            <p class="font-medium text-fg">Maria Santos</p>
            <p class="text-sm text-fg-secondary">Designer UX/UI</p>
          </div>
          <TorqChip variant="default" size="sm">Offline</TorqChip>
        </div>
        <div class="flex items-center gap-3 p-3 bg-bg-secondary rounded-lg">
          <div class="relative">
            <TorqAvatar initials="PC" size="md" />
            <span class="absolute bottom-0 right-0 w-3 h-3 bg-warning-500 border-2 border-bg rounded-full"></span>
          </div>
          <div class="flex-1">
            <p class="font-medium text-fg">Pedro Costa</p>
            <p class="text-sm text-fg-secondary">Product Manager</p>
          </div>
          <TorqChip variant="warning" size="sm">Ocupado</TorqChip>
        </div>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Como Usar</h2>
      <div
        class="bg-[var(--color-gray-900)] dark:bg-[var(--color-gray-950)] rounded-lg p-4 overflow-x-auto"
      >
        <pre
          class="text-sm text-[var(--color-gray-50)]"
        ><code>&lt;TorqAvatar initials="JS" size="md" /&gt;
&lt;TorqAvatar initials="MS" size="lg" /&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>
