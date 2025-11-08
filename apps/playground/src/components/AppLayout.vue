<script setup lang="ts">
import { computed, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import {
  TorqBtn,
  TorqIcon,
  TorqBreadcrumb,
  TorqAvatar,
  useTorqDarkMode,
  TorqNotificationContainer,
  TorqErrorDashboard,
  getGlobalNotifications,
} from "@torq/ds";

const route = useRoute();
const router = useRouter();
const { toggle, isDark } = useTorqDarkMode();
const notifications = getGlobalNotifications();
const showErrorDashboard = ref(false);
const mobileMenuOpen = ref(false);
const searchTerm = ref("");

const navigation = [
  { name: "Home", path: "/", icon: "mdi:home" },
  { name: "Componentes", path: "/components", icon: "mdi:view-grid" },
  { name: "Notificações", path: "/notifications", icon: "mdi:bell-outline" },
  { name: "Error Handler", path: "/error-handler", icon: "mdi:alert-circle-outline" },
  { name: "Dashboard de Erros", path: "/error-dashboard", icon: "mdi:view-dashboard-outline" },
  { name: "Logger", path: "/logger", icon: "mdi:code-tags" },
  { name: "Guia Torq", path: "/torq/docs", icon: "mdi:book-open-page-variant" },
  { name: "Entidades", path: "/torq/entidades", icon: "mdi:source-branch" },
  { name: "Opcionais", path: "/torq/opcionais", icon: "mdi:puzzle-outline" },
  { name: "Serviços", path: "/torq/servicos", icon: "mdi:briefcase-outline" },
  { name: "Regras", path: "/torq/regras", icon: "mdi:code-braces" },
];

const isActive = (path: string) => {
  if (path === "/") {
    return route.path === "/";
  }
  return route.path === path || route.path.startsWith(`${path}/`);
};

const breadcrumbItems = computed(() => {
  const items = route.matched
    .filter((match) => match.meta?.title)
    .map((match) => {
      const rawTitle = (match.meta.title as string) || "";
      const label = rawTitle.split(" - ")[0];
      return {
        label,
        to: match.path ? { path: match.path } : undefined,
      };
    });

  if (!items.length || items[0].label !== "Home") {
    items.unshift({ label: "Home", to: { path: "/" } });
  }

  return items.map((item, index) => ({
    ...item,
    to: index === items.length - 1 ? undefined : item.to,
  }));
});

function handleNavigation(path: string) {
  mobileMenuOpen.value = false;
  if (route.path !== path) {
    router.push(path);
  }
}

function handleSearch() {
  const query = searchTerm.value.trim();
  if (!query) return;
  router.push({ name: "components", query: { q: query } });
  searchTerm.value = "";
}

function handleLogoClick() {
  router.push("/");
}

function toggleErrorDashboard() {
  showErrorDashboard.value = !showErrorDashboard.value;
}

if (typeof window !== "undefined") {
  window.addEventListener("keydown", (e) => {
    if (e.ctrlKey && e.shiftKey && e.key === "E") {
      e.preventDefault();
      toggleErrorDashboard();
    }
  });
}
</script>

<template>
  <div class="min-h-screen bg-bg">
    <header class="sticky top-0 z-40 border-b border-border/80 bg-surface/90 backdrop-blur-sm">
      <div class="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center gap-3">
        <button
          class="flex items-center gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300 rounded-lg px-2 py-1"
          @click="handleLogoClick"
        >
          <img src="/logo.svg" alt="Torq" class="h-9 w-9" />
          <div class="hidden sm:flex flex-col leading-tight">
            <span class="text-sm font-semibold text-primary-600">Torq Playground</span>
            <span class="text-xs text-fg-secondary">Design System em ação</span>
          </div>
        </button>

        <TorqBtn
          variant="ghost"
          size="sm"
          class="md:hidden"
          aria-label="Abrir menu"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <TorqIcon :icon="mobileMenuOpen ? 'mdi:close' : 'mdi:menu'" size="20" />
        </TorqBtn>

        <nav class="hidden md:flex items-center gap-1 flex-1 overflow-x-auto pr-2">
          <TorqBtn
            v-for="item in navigation"
            :key="item.path"
            size="sm"
            :variant="isActive(item.path) ? 'primary' : 'ghost'"
            class="rounded-full flex-shrink-0"
            @click="handleNavigation(item.path)"
          >
            <TorqIcon :icon="item.icon" size="16" class="mr-2" />
            {{ item.name }}
          </TorqBtn>
        </nav>

        <div class="hidden md:flex items-center gap-2">
          <div class="flex items-center gap-2 bg-bg rounded-full border border-border px-3 py-1.5">
            <TorqIcon icon="mdi:magnify" size="18" class="text-fg-tertiary" />
            <input
              v-model="searchTerm"
              type="search"
              class="bg-transparent text-sm text-fg placeholder:text-fg-tertiary focus:outline-none w-[220px]"
              placeholder="Buscar"
              @keyup.enter="handleSearch"
            />
          </div>
        </div>

        <div class="flex items-center gap-1">
          <TorqBtn
            variant="ghost"
            size="sm"
            title="Dashboard de Erros (Ctrl+Shift+E)"
            @click="toggleErrorDashboard"
          >
            <TorqIcon icon="mdi:view-dashboard" size="20" />
          </TorqBtn>
          <TorqBtn variant="ghost" size="sm" aria-label="Alternar tema" @click="toggle">
            <TorqIcon :icon="isDark ? 'mdi:weather-sunny' : 'mdi:weather-night'" size="20" />
          </TorqBtn>
          <TorqAvatar initials="BA" size="sm" />
        </div>
      </div>

      <div class="border-t border-border/60 bg-surface/80">
        <div class="max-w-7xl mx-auto px-4 md:px-6 py-2 flex items-center justify-between gap-2">
          <TorqBreadcrumb :items="breadcrumbItems" />

          <div class="flex items-center gap-2 md:hidden">
            <div
              class="flex items-center gap-2 bg-bg rounded-full border border-border px-3 py-1.5"
            >
              <TorqIcon icon="mdi:magnify" size="18" class="text-fg-tertiary" />
              <input
                v-model="searchTerm"
                type="search"
                class="bg-transparent text-sm text-fg placeholder:text-fg-tertiary focus:outline-none"
                placeholder="Buscar"
                @keyup.enter="handleSearch"
              />
            </div>
            <TorqBtn variant="secondary" size="sm" @click="handleSearch">Ir</TorqBtn>
          </div>
        </div>
      </div>

      <transition name="fade">
        <div
          v-if="mobileMenuOpen"
          class="lg:hidden border-t border-border/60 bg-bg-secondary backdrop-blur-sm"
        >
          <div class="max-w-7xl mx-auto px-4 py-3 grid gap-2">
            <TorqBtn
              v-for="item in navigation"
              :key="item.path"
              :variant="isActive(item.path) ? 'primary' : 'ghost'"
              size="md"
              class="justify-start"
              @click="handleNavigation(item.path)"
            >
              <TorqIcon :icon="item.icon" size="18" class="mr-2" />
              {{ item.name }}
            </TorqBtn>
            <TorqBtn variant="ghost" size="md" class="justify-start" @click="toggleErrorDashboard">
              <TorqIcon icon="mdi:view-dashboard" size="18" class="mr-2" />
              Dashboard de Erros
            </TorqBtn>
          </div>
        </div>
      </transition>
    </header>

    <main class="max-w-7xl mx-auto px-4 md:px-6 py-6">
      <slot />
    </main>

    <TorqNotificationContainer
      :notifications="notifications.notifications"
      position="top-right"
      @close="notifications.remove"
    />

    <TorqErrorDashboard
      :visible="showErrorDashboard"
      :auto-refresh="true"
      :refresh-interval="2000"
      @close="showErrorDashboard = false"
    />
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
