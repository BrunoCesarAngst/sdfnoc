<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router';
import {
  TorqHeader,
  TorqBtn,
  TorqIcon,
  useTorqDarkMode,
  TorqNotificationContainer,
  TorqErrorDashboard,
  getGlobalNotifications,
} from '@torq/ds';
import { ref } from 'vue';

const route = useRoute();
const router = useRouter();
const { toggle, isDark } = useTorqDarkMode();
const notifications = getGlobalNotifications();
const showErrorDashboard = ref(false);

const navigation = [
  { name: 'Home', path: '/', icon: 'mdi:home' },
  { name: 'Notificações', path: '/notifications', icon: 'mdi:bell' },
  { name: 'Error Handler', path: '/error-handler', icon: 'mdi:alert-circle' },
  { name: 'Dashboard de Erros', path: '/error-dashboard', icon: 'mdi:view-dashboard' },
  { name: 'Logger', path: '/logger', icon: 'mdi:code-tags' },
  { name: 'Componentes', path: '/components', icon: 'mdi:view-grid' },
];

const isActive = (path: string) => {
  // Para a rota raiz, verifica correspondência exata
  if (path === '/') {
    return route.path === '/';
  }
  // Para outras rotas, verifica correspondência exata ou se é uma rota filha
  return route.path === path || route.path.startsWith(path + '/');
};

// Atalho de teclado para dashboard (Ctrl+Shift+E)
if (typeof window !== 'undefined') {
  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key === 'E') {
      e.preventDefault();
      showErrorDashboard.value = !showErrorDashboard.value;
    }
  });
}
</script>

<template>
  <div class="min-h-screen bg-bg">
    <TorqHeader @toggle-theme="toggle">
      <template #actions>
        <div class="flex items-center gap-2">
          <nav class="hidden md:flex gap-2">
            <TorqBtn
              v-for="item in navigation"
              :key="item.path"
              :variant="isActive(item.path) ? 'primary' : 'ghost'"
              size="sm"
              @click="router.push(item.path)"
            >
              <TorqIcon :icon="item.icon" size="16" class="mr-2" />
              {{ item.name }}
            </TorqBtn>
          </nav>
          <TorqBtn
            variant="ghost"
            size="sm"
            @click="showErrorDashboard = !showErrorDashboard"
            title="Dashboard de Erros (Ctrl+Shift+E)"
          >
            <TorqIcon icon="mdi:view-dashboard" size="20" />
          </TorqBtn>
        </div>
      </template>
      <template #toggle-icon>
        <TorqIcon :icon="isDark ? 'mdi:weather-sunny' : 'mdi:weather-night'" size="20" />
      </template>
    </TorqHeader>

    <!-- Menu mobile -->
    <div class="md:hidden border-b bg-surface p-2">
      <div class="flex flex-wrap gap-1">
        <TorqBtn
          v-for="item in navigation"
          :key="item.path"
          :variant="isActive(item.path) ? 'primary' : 'ghost'"
          size="sm"
          @click="router.push(item.path)"
        >
          <TorqIcon :icon="item.icon" size="14" />
        </TorqBtn>
      </div>
    </div>

    <!-- Conteúdo principal -->
    <main class="container mx-auto px-4 py-6">
      <slot />
    </main>

    <!-- Container de notificações -->
    <TorqNotificationContainer
      :notifications="notifications.notifications"
      position="top-right"
      @close="notifications.remove"
    />

    <!-- Dashboard de erros -->
    <TorqErrorDashboard
      :visible="showErrorDashboard"
      :auto-refresh="true"
      :refresh-interval="2000"
      @close="showErrorDashboard = false"
    />
  </div>
</template>

