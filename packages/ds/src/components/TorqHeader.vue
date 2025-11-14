<script setup lang="ts">
import { computed, useSlots } from "vue";
import TorqBtn from "./TorqBtn.vue";
import TorqIcon from "./TorqIcon.vue";
import TorqInput from "./TorqInput.vue";
import {
  useTorqHeader,
  type UseTorqHeaderProps,
  type TorqHeaderNavigationItem,
  type TorqHeaderLogo,
} from "../composables/useTorqHeader";

defineOptions({
  name: "TorqHeader",
});

// Props - re-exporta os tipos do composable para facilitar uso externo
export type { TorqHeaderLogo, TorqHeaderNavigationItem };

interface Props extends UseTorqHeaderProps {}

const props = withDefaults(defineProps<Props>(), {
  appName: "Torq Design System",
  appSubtitle: "",
  logo: null,
  navigationItems: () => [],
  activeNavigationId: null,
  activePath: null,
  showSearch: false,
  searchTerm: "",
  searchPlaceholder: "Buscar...",
  showThemeToggle: true,
  isDark: false,
  mobileMenuOpenLabel: "Abrir menu",
  mobileMenuCloseLabel: "Fechar menu",
});

const emit = defineEmits<{
  (event: "logo-click"): void;
  (event: "navigate", item: TorqHeaderNavigationItem): void;
  (event: "toggle-theme"): void;
  (event: "search", term: string): void;
  (event: "update:search-term", term: string): void;
  (event: "mobile-menu-toggle", value: boolean): void;
}>();

const slots = useSlots();

// Wrapper para converter o emit do Vue para o formato esperado pelo composable
const emitWrapper = (
  event: "logo-click" | "navigate" | "toggle-theme" | "search" | "update:search-term" | "mobile-menu-toggle",
  ...args: unknown[]
) => {
  if (event === "logo-click") {
    emit("logo-click");
  } else if (event === "navigate") {
    emit("navigate", args[0] as TorqHeaderNavigationItem);
  } else if (event === "toggle-theme") {
    emit("toggle-theme");
  } else if (event === "search") {
    emit("search", args[0] as string);
  } else if (event === "update:search-term") {
    emit("update:search-term", args[0] as string);
  } else if (event === "mobile-menu-toggle") {
    emit("mobile-menu-toggle", args[0] as boolean);
  }
};

// Usa o composable para toda a lógica
const {
  mobileMenuOpen,
  searchQuery,
  isScrolled,
  hasNavigation,
  activeItem,
  themeIcon,
  themeAriaLabel,
  mobileMenuLabel,
  toggleMobileMenu,
  closeMobileMenu,
  handleLogoClick,
  handleNavigate,
  handleSearch,
  handleSearchInput,
  toggleTheme,
  isItemActive,
} = useTorqHeader(props, emitWrapper);

// Computed para classes do header baseado no scroll
const headerClasses = computed(() => {
  return [
    "sticky top-0 z-50 w-full transition-all duration-300 ease-in-out",
    isScrolled.value
      ? "bg-bg/95 backdrop-blur-md shadow-sm border-b border-border/20"
      : "bg-bg",
  ];
});

// Computed para classes do container principal
const containerClasses = computed(() => {
  return [
    "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
    "flex items-center justify-between gap-4",
    "h-14 lg:h-16", // Altura mais compacta e moderna
  ];
});
</script>

<template>
  <header
    :class="headerClasses"
    data-component="torq-header"
    role="banner"
    aria-label="Cabeçalho principal"
  >
    <div :class="containerClasses">
      <!-- Logo/Brand Section -->
      <div class="flex items-center gap-3 flex-shrink-0 min-w-0">
        <button
          class="flex items-center gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300 focus-visible:ring-offset-2 rounded-lg px-2 py-1.5 transition-colors hover:bg-bg-secondary touch-manipulation"
          :aria-label="appName"
          @click="handleLogoClick"
        >
          <slot name="logo">
            <template v-if="logo?.src">
              <img
                :src="logo.src"
                :alt="logo.alt || appName"
                class="h-7 w-7 sm:h-9 sm:w-9 rounded-md object-contain flex-shrink-0"
              />
            </template>
            <template v-else>
              <div class="flex flex-col leading-tight min-w-0">
                <span class="text-sm sm:text-base font-semibold text-fg truncate">
                  {{ appName }}
                </span>
                <span
                  v-if="appSubtitle"
                  class="text-xs text-fg-secondary truncate hidden sm:block"
                >
                  {{ appSubtitle }}
                </span>
              </div>
            </template>
          </slot>
        </button>
      </div>

      <!-- Navigation - Desktop -->
      <nav
        v-if="hasNavigation || slots.navigation"
        class="hidden lg:flex items-center gap-1 flex-1 justify-center px-4"
        role="navigation"
        aria-label="Navegação principal"
      >
        <slot
          name="navigation"
          :items="navigationItems"
          :is-active="isItemActive"
          :navigate="handleNavigate"
          :active-item="activeItem"
        >
          <TorqBtn
            v-for="item in navigationItems"
            :key="item.id"
            :variant="isItemActive(item) ? 'primary' : 'ghost'"
            size="sm"
            class="rounded-full flex-shrink-0 relative"
            :aria-current="isItemActive(item) ? 'page' : undefined"
            @click="handleNavigate(item)"
          >
            <TorqIcon v-if="item.icon" :icon="item.icon" size="18" class="mr-1.5" />
            <span>{{ item.label }}</span>
            <span
              v-if="item.badge"
              class="absolute -top-1 -right-1 bg-danger-600 text-white text-xs font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1"
            >
              {{ item.badge }}
            </span>
          </TorqBtn>
        </slot>
      </nav>

      <!-- Search - Desktop -->
      <div
        v-if="showSearch"
        class="hidden md:flex items-center flex-shrink-0"
        role="search"
        aria-label="Busca"
      >
        <slot
          name="search"
          :search-term="searchQuery"
          :set-search-term="handleSearchInput"
          :submit="handleSearch"
        >
          <div class="relative flex items-center gap-2">
            <div class="relative w-56">
              <div class="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none z-10">
                <TorqIcon icon="mdi:magnify" size="18" class="text-fg-tertiary" />
              </div>
              <TorqInput
                :model-value="searchQuery"
                type="search"
                :placeholder="searchPlaceholder"
                size="sm"
                class="w-full pl-10"
                @update:model-value="handleSearchInput"
                @keyup.enter="handleSearch(searchQuery)"
              />
            </div>
            <TorqBtn
              variant="secondary"
              size="sm"
              class="flex-shrink-0"
              @click="handleSearch(searchQuery)"
            >
              Ir
            </TorqBtn>
          </div>
        </slot>
      </div>

      <!-- Actions Section -->
      <div class="flex items-center gap-1 flex-shrink-0">
        <!-- Custom Actions Slot -->
        <slot name="actions" :toggle-theme="toggleTheme" :is-dark="isDark">
          <TorqBtn
            v-if="showThemeToggle"
            variant="ghost"
            size="sm"
            :aria-label="themeAriaLabel"
            class="touch-manipulation"
            @click="toggleTheme"
          >
            <TorqIcon :icon="themeIcon" size="20" />
          </TorqBtn>
        </slot>

        <!-- Avatar Slot -->
        <slot name="avatar" />

        <!-- Mobile Menu Toggle -->
        <TorqBtn
          v-if="hasNavigation || slots.navigation || slots['mobile-menu']"
          variant="ghost"
          size="sm"
          class="lg:hidden touch-manipulation"
          :aria-label="mobileMenuLabel"
          :aria-expanded="mobileMenuOpen"
          aria-controls="torq-header-mobile-menu"
          @click="toggleMobileMenu"
        >
          <TorqIcon :icon="mobileMenuOpen ? 'mdi:close' : 'mdi:menu'" size="24" />
        </TorqBtn>
      </div>
    </div>

    <!-- Mobile Menu -->
    <transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-4"
    >
      <div
        v-if="mobileMenuOpen"
        id="torq-header-mobile-menu"
        class="lg:hidden bg-bg shadow-xl"
        data-testid="torq-header-mobile-menu"
        role="navigation"
        aria-label="Menu mobile"
      >
        <div class="max-w-7xl mx-auto px-4 sm:px-6 py-4 space-y-2">
          <!-- Mobile Search -->
          <div
            v-if="showSearch"
            class="mb-4"
            role="search"
            aria-label="Busca mobile"
          >
            <slot
              name="mobile-search"
              :search-term="searchQuery"
              :set-search-term="handleSearchInput"
              :submit="handleSearch"
            >
              <div class="relative w-full">
                <div class="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none z-10">
                  <TorqIcon icon="mdi:magnify" size="20" class="text-fg-tertiary" />
                </div>
                <TorqInput
                  :model-value="searchQuery"
                  type="search"
                  :placeholder="searchPlaceholder"
                  size="md"
                  class="w-full pl-10"
                  @update:model-value="handleSearchInput"
                  @keyup.enter="handleSearch(searchQuery)"
                />
              </div>
            </slot>
          </div>

          <!-- Mobile Navigation -->
          <slot
            name="mobile-menu"
            :items="navigationItems"
            :is-active="isItemActive"
            :navigate="handleNavigate"
            :active-item="activeItem"
            :close="closeMobileMenu"
          >
            <TorqBtn
              v-for="item in navigationItems"
              :key="item.id"
              :variant="isItemActive(item) ? 'primary' : 'ghost'"
              size="md"
              class="w-full justify-start"
              :aria-current="isItemActive(item) ? 'page' : undefined"
              @click="handleNavigate(item)"
            >
              <TorqIcon v-if="item.icon" :icon="item.icon" size="20" class="mr-3" />
              <span class="flex-1 text-left">{{ item.label }}</span>
              <span
                v-if="item.badge"
                class="bg-danger-600 text-white text-xs font-bold rounded-full min-w-[20px] h-[20px] flex items-center justify-center px-1.5"
              >
                {{ item.badge }}
              </span>
            </TorqBtn>
          </slot>

          <!-- Mobile Extra Content -->
          <slot name="mobile-extra" :close="closeMobileMenu" />
        </div>
      </div>
    </transition>

    <!-- Secondary Row (Breadcrumbs, etc) -->
    <div
      v-if="slots['secondary-left'] || slots['secondary-right']"
      class="bg-bg"
    >
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-4">
        <div class="flex-1 min-w-0">
          <slot name="secondary-left" />
        </div>
        <div class="flex items-center gap-2 flex-shrink-0">
          <slot name="secondary-right" />
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
/* Animações suaves para melhor UX */
.touch-manipulation {
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
}

/* Melhorias de acessibilidade para foco */
button:focus-visible {
  outline: 2px solid var(--color-primary-500);
  outline-offset: 2px;
  border-radius: 0.5rem;
}
</style>
