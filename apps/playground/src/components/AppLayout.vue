<script setup lang="ts">
import {
  TorqAvatar,
  TorqBreadcrumb,
  TorqBtn,
  TorqErrorDashboard,
  TorqFooter,
  TorqHeader,
  TorqIcon,
  TorqNotificationContainer,
  useTorqDarkMode,
  type TorqFooterLink,
  type TorqFooterSection,
  type TorqHeaderNavigationItem,
} from "@torq/ds";
import { computed, ref } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();
const { toggle, isDark } = useTorqDarkMode();
const showErrorDashboard = ref(false);
const searchTerm = ref("");

const footerSections: TorqFooterSection[] = [
  {
    id: "documentation",
    title: "Documentação",
    links: [
      { id: "docs", label: "Guia Torq", to: "/torq/docs", icon: "mdi:book-open-page-variant" },
      { id: "components", label: "Componentes", to: "/components", icon: "mdi:view-grid" },
      {
        id: "storybook",
        label: "Storybook",
        href: "http://localhost:6006",
        icon: "mdi:book-open-variant",
        external: true,
      },
    ],
  },
  {
    id: "resources",
    title: "Recursos",
    links: [
      {
        id: "notifications",
        label: "Notificações",
        to: "/notifications",
        icon: "mdi:bell-outline",
      },
      {
        id: "error-handler",
        label: "Error Handler",
        to: "/error-handler",
        icon: "mdi:alert-circle-outline",
      },
      { id: "logger", label: "Logger", to: "/logger", icon: "mdi:code-tags" },
    ],
  },
  {
    id: "about",
    title: "Sobre",
    links: [
      {
        id: "support",
        label: "Suporte",
        href: "mailto:support@example.com",
        icon: "mdi:email-outline",
        external: true,
      },
    ],
  },
];

const socialLinks: TorqFooterLink[] = [
  {
    id: "twitter",
    label: "Twitter",
    href: "https://twitter.com",
    icon: "mdi:twitter",
    external: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: "mdi:linkedin",
    external: true,
  },
];

function handleFooterLinkClick(link: TorqFooterLink) {
  if (link.to && !link.external) {
    router.push(link.to);
  }
}

const navigationItems: TorqHeaderNavigationItem[] = [
  { id: "home", label: "Home", to: "/", icon: "mdi:home" },
  { id: "components", label: "Componentes", to: "/components", icon: "mdi:view-grid" },
  { id: "notifications", label: "Notificações", to: "/notifications", icon: "mdi:bell-outline" },
  {
    id: "error-handler",
    label: "Error Handler",
    to: "/error-handler",
    icon: "mdi:alert-circle-outline",
  },
  {
    id: "error-dashboard",
    label: "Dashboard de Erros",
    to: "/error-dashboard",
    icon: "mdi:view-dashboard-outline",
  },
  { id: "logger", label: "Logger", to: "/logger", icon: "mdi:code-tags" },
  { id: "docs", label: "Guia Torq", to: "/torq/docs", icon: "mdi:book-open-page-variant" },
  { id: "entidades", label: "Entidades", to: "/torq/entidades", icon: "mdi:source-branch" },
  { id: "opcionais", label: "Opcionais", to: "/torq/opcionais", icon: "mdi:puzzle-outline" },
  { id: "servicos", label: "Serviços", to: "/torq/servicos", icon: "mdi:briefcase-outline" },
  { id: "regras", label: "Regras", to: "/torq/regras", icon: "mdi:code-braces" },
  { id: "configs", label: "Configurações", to: "/torq/configs", icon: "mdi:cog-outline" },
  {
    id: "product-configurator",
    label: "Configurador",
    to: "/product-configurator",
    icon: "mdi:wrench",
  },
];

const breadcrumbItems = computed<Array<{ label: string; to?: { path: string } | undefined }>>(
  () => {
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
  },
);

function handleNavigation(item: TorqHeaderNavigationItem) {
  const targetPath = item.to ?? "/";
  if (route.path !== targetPath) {
    router.push(targetPath);
  }
}

function handleSearch(term?: string) {
  const query = (term ?? searchTerm.value).trim();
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
  <div class="bg-bg flex min-h-screen w-screen flex-col">
    <TorqHeader
      v-model:search-term="searchTerm"
      class="shrink-0"
      app-name="Torq Playground"
      app-subtitle="Design System em ação"
      :logo="{ src: '/logo.svg', alt: 'Torq' }"
      :navigation-items="navigationItems"
      :active-path="route.path"
      show-search
      show-theme-toggle
      :is-dark="isDark"
      search-placeholder="Buscar"
      search-button-label="Ir"
      @logo-click="handleLogoClick"
      @navigate="handleNavigation"
      @toggle-theme="toggle"
      @search="handleSearch"
    >
      <template #actions="{ toggleTheme, isDark: headerIsDark }">
        <TorqBtn
          variant="ghost"
          size="sm"
          title="Dashboard de Erros (Ctrl+Shift+E)"
          @click="toggleErrorDashboard"
        >
          <TorqIcon
            icon="mdi:view-dashboard"
            size="20"
          />
        </TorqBtn>
        <TorqBtn
          variant="ghost"
          size="sm"
          aria-label="Alternar tema"
          @click="toggleTheme"
        >
          <TorqIcon
            :icon="headerIsDark ? 'mdi:weather-sunny' : 'mdi:weather-night'"
            size="20"
          />
        </TorqBtn>
      </template>

      <template #avatar>
        <TorqAvatar
          initials="BA"
          size="md"
        />
      </template>

      <template #secondary-left>
        <TorqBreadcrumb :items="breadcrumbItems" />
      </template>

      <template #mobile-extra>
        <TorqBtn
          variant="ghost"
          size="md"
          class="justify-start"
          @click="toggleErrorDashboard"
        >
          <TorqIcon
            icon="mdi:view-dashboard"
            size="18"
            class="mr-2"
          />
          Dashboard de Erros
        </TorqBtn>
      </template>
    </TorqHeader>

    <main class="app-layout-main relative z-0 w-full flex-1 overflow-auto px-4 py-6 md:px-6">
      <slot />
    </main>

    <TorqFooter
      app-name="Torq Playground"
      :sections="footerSections"
      :show-social-links="true"
      :social-links="socialLinks"
      :show-back-to-top="true"
      @link-click="handleFooterLinkClick"
    />

    <!-- Container de notificações - usa instância global internamente -->
    <TorqNotificationContainer position="top-right" />

    <TorqErrorDashboard
      :visible="showErrorDashboard"
      :auto-refresh="true"
      :refresh-interval="2000"
      @close="showErrorDashboard = false"
    />
  </div>
</template>

<style scoped>
.app-layout-main {
  padding-top: calc(var(--size-header-height) + 1.5rem);
  /* Garantir que todo o conteúdo fique abaixo do header (z-index: 9999) */
  position: relative;
  z-index: 0;
}
</style>

<style>
/* REGRA CRÍTICA: Garantir que o header sempre fique acima de tudo */
header[data-component="torq-header"],
.torq-header-base {
  z-index: 9999 !important;
  position: fixed !important;
}

/* REGRA GLOBAL: Todo conteúdo dentro do main deve ficar abaixo do header */
main.app-layout-main {
  position: relative;
  z-index: 0 !important;
}

/* Override específico para elementos com z-index alto que podem ultrapassar o header */
/* TorqTabs dropdown: z-1000 -> forçar abaixo do header */
/* TorqBreadcrumb dropdown: z-1000 -> forçar abaixo do header */
/* TorqToolbar sticky: z-100 -> forçar abaixo do header */
main.app-layout-main [class*="z-1000"],
main.app-layout-main [class*="z-[1000]"],
main.app-layout-main [class*="z-100"],
main.app-layout-main [class*="z-[100]"],
main.app-layout-main [class*="z-50"],
main.app-layout-main [class*="z-[50]"],
main.app-layout-main [class*="z-40"],
main.app-layout-main [class*="z-[40]"] {
  z-index: 10 !important; /* Forçar abaixo do header (9999) */
}

/* Permitir que elementos específicos com position fixed/sticky dentro do main
   fiquem abaixo do header, mas não acima */
main.app-layout-main [class*="sticky"],
main.app-layout-main
  [class*="fixed"]:not([class*="z-5"]):not([class*="z-4"]):not([class*="z-3"]):not(
    [class*="z-2"]
  ):not([class*="z-1"]) {
  z-index: 10 !important; /* Menor que o header (9999) */
}

/* Garantir que dropdowns, menus e popovers dentro do main não ultrapassem o header */
/* TorqTabs dropdown: z-1000 -> deve ficar abaixo do header */
/* TorqBreadcrumb dropdown: z-1000 -> deve ficar abaixo do header */
/* TorqToolbar sticky: z-100 -> deve ficar abaixo do header */
main.app-layout-main .torq-tabs-dropdown,
main.app-layout-main .torq-breadcrumb-dropdown,
main.app-layout-main [class*="dropdown"],
main.app-layout-main [class*="menu"],
main.app-layout-main [class*="popover"] {
  z-index: 10 !important; /* Menor que o header (9999) */
}

/* Garantir que elementos com backdrop-blur não ultrapassem o header */
main.app-layout-main [class*="backdrop-blur"] {
  position: relative;
  z-index: 0 !important;
}

/* Garantir que cards, ícones e outros componentes normais não ultrapassem o header */
main.app-layout-main .torq-card,
main.app-layout-main .torq-icon,
main.app-layout-main [class*="torq-"]:not(header):not([data-component="torq-header"]) {
  position: relative;
  z-index: 0 !important;
}
</style>
