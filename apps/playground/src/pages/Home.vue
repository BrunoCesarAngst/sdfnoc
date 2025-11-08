<script setup lang="ts">
import { useRouter } from "vue-router";
import { TorqCard, TorqBtn, TorqIcon, TorqSection } from "@torq/ds";

const router = useRouter();

const features = [
  {
    title: "Sistema de Notificações",
    description: "Notificações toast automáticas e manuais com diferentes variantes",
    icon: "mdi:bell",
    path: "/notifications",
    color: "bg-info-50 text-info-700",
  },
  {
    title: "Error Handler",
    description: "Tratamento centralizado de erros com notificações automáticas",
    icon: "mdi:alert-circle",
    path: "/error-handler",
    color: "bg-error-50 text-error-700",
  },
  {
    title: "Dashboard de Erros",
    description: "Visualize, filtre e analise todos os erros do sistema",
    icon: "mdi:view-dashboard",
    path: "/error-dashboard",
    color: "bg-warning-50 text-warning-700",
  },
  {
    title: "Logger",
    description: "Sistema de logging condicional para desenvolvimento e produção",
    icon: "mdi:code-tags",
    path: "/logger",
    color: "bg-success-50 text-success-700",
  },
  {
    title: "Componentes",
    description: "Todos os componentes do Design System em ação",
    icon: "mdi:view-grid",
    path: "/components",
    color: "bg-brand-50 text-brand-700",
  },
  {
    title: "Entidades do Motor",
    description: "Lista hierárquica com tabs para atributos, tabelas e regras vinculadas",
    icon: "mdi:source-branch",
    path: "/torq/entidades",
    color: "bg-brand-100 text-brand-700",
  },
  {
    title: "Opcionais",
    description: "CRUD completo com validações cruzadas entre atributos e motor",
    icon: "mdi:puzzle",
    path: "/torq/opcionais",
    color: "bg-success-100 text-success-700",
  },
  {
    title: "Serviços",
    description: "Gestão de catálogo e filiais com feedback imediato via mocks",
    icon: "mdi:briefcase",
    path: "/torq/servicos",
    color: "bg-info-100 text-info-700",
  },
  {
    title: "Regras do Motor",
    description: "Editor com JSON estruturado, escopos e sincronização com notificações",
    icon: "mdi:code-braces",
    path: "/torq/regras",
    color: "bg-brand-100 text-brand-700",
  },
];
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <h1 class="text-3xl font-bold mb-2">Torq Design System</h1>
      <p class="text-lg text-fg-secondary mb-4">
        Sistema completo de componentes Vue 3 com tratamento de erros, notificações e logging.
      </p>
    </TorqSection>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <TorqCard
        v-for="feature in features"
        :key="feature.path"
        class="cursor-pointer hover:shadow-lg transition-shadow"
        @click="router.push(feature.path)"
      >
        <div class="flex items-start gap-4">
          <div :class="['p-3 rounded-lg', feature.color]">
            <TorqIcon :icon="feature.icon" size="32" />
          </div>
          <div class="flex-1">
            <h3 class="text-lg font-semibold mb-2">{{ feature.title }}</h3>
            <p class="text-sm text-fg-secondary mb-3">{{ feature.description }}</p>
            <TorqBtn variant="primary" size="sm" @click.stop="router.push(feature.path)">
              Explorar
              <TorqIcon icon="mdi:arrow-right" size="16" class="ml-2" />
            </TorqBtn>
          </div>
        </div>
      </TorqCard>
    </div>

    <TorqSection>
      <h2 class="text-2xl font-semibold mb-4">Recursos Principais</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="space-y-2">
          <h3 class="font-semibold flex items-center gap-2">
            <TorqIcon icon="mdi:check-circle" size="20" class="text-success-600" />
            Sistema de Erros
          </h3>
          <ul class="text-sm text-fg-secondary space-y-1 list-disc list-inside">
            <li>Tratamento centralizado de erros</li>
            <li>Categorização automática (format, validation, component, network)</li>
            <li>Contexto completo de cada erro</li>
            <li>Integração com serviços de monitoramento</li>
          </ul>
        </div>
        <div class="space-y-2">
          <h3 class="font-semibold flex items-center gap-2">
            <TorqIcon icon="mdi:check-circle" size="20" class="text-success-600" />
            Notificações
          </h3>
          <ul class="text-sm text-fg-secondary space-y-1 list-disc list-inside">
            <li>Notificações toast automáticas</li>
            <li>6 posições diferentes</li>
            <li>Auto-dismiss configurável</li>
            <li>Animações suaves</li>
          </ul>
        </div>
        <div class="space-y-2">
          <h3 class="font-semibold flex items-center gap-2">
            <TorqIcon icon="mdi:check-circle" size="20" class="text-success-600" />
            Dashboard
          </h3>
          <ul class="text-sm text-fg-secondary space-y-1 list-disc list-inside">
            <li>Visualização em tempo real</li>
            <li>Filtros por categoria e busca</li>
            <li>Estatísticas detalhadas</li>
            <li>Atalho: Ctrl+Shift+E</li>
          </ul>
        </div>
        <div class="space-y-2">
          <h3 class="font-semibold flex items-center gap-2">
            <TorqIcon icon="mdi:check-circle" size="20" class="text-success-600" />
            Logger
          </h3>
          <ul class="text-sm text-fg-secondary space-y-1 list-disc list-inside">
            <li>Logs apenas em desenvolvimento</li>
            <li>Handler customizado para produção</li>
            <li>4 níveis de log (debug, info, warn, error)</li>
            <li>Configuração flexível</li>
          </ul>
        </div>
        <div class="space-y-2">
          <h3 class="font-semibold flex items-center gap-2">
            <TorqIcon icon="mdi:check-circle" size="20" class="text-success-600" />
            Fluxos Torq
          </h3>
          <ul class="text-sm text-fg-secondary space-y-1 list-disc list-inside">
            <li>Mocks tipados (Pinia + serviços) replicando o backend Grails</li>
            <li>Validações cruzadas entre opcionais, atributos e regras</li>
            <li>Event bus simulando AtualizacaoMotor com painel de notificações</li>
            <li>Componentes compostos (ToolbarCard, Table, Dialog) prontos para Storybook</li>
          </ul>
        </div>
      </div>
    </TorqSection>
  </div>
</template>
