<script setup lang="ts">
import { ref } from "vue";
import {
  TorqHeader,
  TorqCard,
  TorqSection,
  TorqBreadcrumb,
  TorqBtn,
  type TorqHeaderNavigationItem,
} from "@torq/ds";

const searchTerm = ref("");
const activeNavId = ref("home");

const navigationItems: TorqHeaderNavigationItem[] = [
  { id: "home", label: "Home", icon: "mdi:home", to: "/" },
  { id: "components", label: "Componentes", icon: "mdi:view-grid", to: "/components" },
  { id: "docs", label: "Documentação", icon: "mdi:book-open", to: "/torq/docs" },
];

const simpleNavItems: TorqHeaderNavigationItem[] = [
  { id: "dashboard", label: "Dashboard", to: "/" },
  { id: "settings", label: "Configurações", to: "/settings" },
  { id: "profile", label: "Perfil", to: "/profile" },
];
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'Header' },
        ]"
      />
      <h1 class="text-4xl font-bold mt-4 mb-2 text-fg">TorqHeader</h1>
      <p class="text-lg text-fg-secondary">
        Cabeçalho da aplicação com navegação, busca e controle de tema. Componente principal para
        estruturar o topo da aplicação.
      </p>
    </TorqSection>

    <!-- Uso Básico -->
    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Uso Básico</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Header completo com nome da aplicação, navegação e busca.
      </p>
      <div class="border border-border rounded-lg overflow-hidden">
        <TorqHeader
          app-name="Torq Design System"
          app-subtitle="Sistema de Design Completo"
          :navigation-items="navigationItems"
          :active-navigation-id="activeNavId"
          :show-search="true"
          v-model:search-term="searchTerm"
          @navigation-click="(item) => (activeNavId = item.id)"
        />
      </div>
      <div class="mt-4 p-3 bg-bg-secondary rounded-lg">
        <p class="text-sm text-fg">
          <strong>Termo de busca:</strong>
          <span class="ml-2 font-mono text-primary-600 dark:text-primary-400">
            {{ searchTerm || "(vazio)" }}
          </span>
        </p>
        <p class="text-sm text-fg mt-1">
          <strong>Navegação ativa:</strong>
          <span class="ml-2 font-mono text-success-600 dark:text-success-400">
            {{ activeNavId }}
          </span>
        </p>
      </div>
    </TorqCard>

    <!-- Com Logo -->
    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Com Logo</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Header com logo personalizado.
      </p>
      <div class="border border-border rounded-lg overflow-hidden">
        <TorqHeader
          app-name="Minha Aplicação"
          :logo="{ src: '/logo.svg', alt: 'Logo' }"
          :navigation-items="simpleNavItems"
          :active-navigation-id="activeNavId"
          @navigation-click="(item) => (activeNavId = item.id)"
        />
      </div>
    </TorqCard>

    <!-- Sem Busca -->
    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Sem Busca</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Header sem campo de busca, apenas navegação.
      </p>
      <div class="border border-border rounded-lg overflow-hidden">
        <TorqHeader
          app-name="Aplicação Simples"
          :navigation-items="simpleNavItems"
          :active-navigation-id="activeNavId"
          :show-search="false"
          @navigation-click="(item) => (activeNavId = item.id)"
        />
      </div>
    </TorqCard>

    <!-- Sem Toggle de Tema -->
    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Sem Toggle de Tema</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Header sem o botão de alternância de tema.
      </p>
      <div class="border border-border rounded-lg overflow-hidden">
        <TorqHeader
          app-name="Aplicação"
          :navigation-items="simpleNavItems"
          :active-navigation-id="activeNavId"
          :show-theme-toggle="false"
          @navigation-click="(item) => (activeNavId = item.id)"
        />
      </div>
    </TorqCard>

    <!-- Como Usar -->
    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Como Usar</h2>
      <div
        class="bg-[var(--color-gray-900)] dark:bg-[var(--color-gray-950)] rounded-lg p-4 overflow-x-auto"
      >
        <pre class="text-sm text-[var(--color-gray-50)]"><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue';
import { TorqHeader, type TorqHeaderNavigationItem } from '@torq/ds';

const searchTerm = ref('');
const activeNavId = ref('home');

const navigationItems: TorqHeaderNavigationItem[] = [
  { id: 'home', label: 'Home', icon: 'mdi:home', to: '/' },
  { id: 'components', label: 'Componentes', icon: 'mdi:view-grid', to: '/components' },
];
&lt;/script&gt;

&lt;template&gt;
  &lt;TorqHeader
    app-name="Minha Aplicação"
    :navigation-items="navigationItems"
    :active-navigation-id="activeNavId"
    :show-search="true"
    v-model:search-term="searchTerm"
    @navigation-click="(item) => activeNavId = item.id"
  /&gt;
&lt;/template&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>

