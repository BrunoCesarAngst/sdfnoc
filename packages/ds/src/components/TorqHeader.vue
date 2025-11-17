<script setup lang="ts">
import { computed, useSlots } from "vue";
import {
  useTorqHeader,
  type TorqHeaderLogo,
  type TorqHeaderNavigationItem,
  type UseTorqHeaderProps,
} from "../composables/useTorqHeader";
import TorqBreadcrumb from "./TorqBreadcrumb.vue";
import TorqBtn from "./TorqBtn.vue";
import TorqIcon from "./TorqIcon.vue";
import TorqInput from "./TorqInput.vue";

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
  event:
    | "logo-click"
    | "navigate"
    | "toggle-theme"
    | "search"
    | "update:search-term"
    | "mobile-menu-toggle",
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
  searchFocused,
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
    isScrolled.value ? "backdrop-blur-md" : "",
  ];
});

// Computed para estilos inline do header (usando tokens)
const headerStyles = computed(() => {
  return {
    backgroundColor: isScrolled.value
      ? "var(--color-bg-surface-elevated)"
      : "var(--color-bg-surface-elevated)",
    boxShadow: isScrolled.value ? "var(--shadow-sm)" : "none",
    borderBottom: `1px solid var(--color-border-subtle)`,
    height: "var(--size-header-height)",
  };
});

// Computed para classes do container principal
const containerClasses = computed(() => {
  return ["max-w-7xl mx-auto", "flex items-center justify-between"];
});

// Computed para estilos do container (usando tokens)
const containerStyles = computed(() => {
  return {
    paddingLeft: "var(--spacing-4)",
    paddingRight: "var(--spacing-4)",
    gap: "var(--spacing-4)",
  };
});
</script>

<template>
  <header
    :class="headerClasses"
    :style="headerStyles"
    data-component="torq-header"
    role="banner"
    aria-label="Cabeçalho principal"
  >
    <div
      :class="containerClasses"
      :style="containerStyles"
    >
      <!-- Zona Esquerda: Identidade + Contexto -->
      <div
        class="flex min-w-0 flex-shrink-0 items-center"
        style="gap: var(--spacing-3)"
      >
        <button
          class="torq-header-brand-button flex touch-manipulation items-center text-left transition-colors focus-visible:outline-none"
          style="
            gap: var(--spacing-2_5);
            border-radius: var(--radius-lg);
            padding: var(--spacing-2) var(--spacing-2);
          "
          :aria-label="appName"
          @click="handleLogoClick"
        >
          <slot name="logo">
            <template v-if="logo?.src">
              <img
                :src="logo.src"
                :alt="logo.alt || appName"
                class="flex-shrink-0 object-contain"
                style="
                  height: var(--spacing-7);
                  width: var(--spacing-7);
                  border-radius: var(--radius-md);
                "
              />
            </template>
            <template v-else>
              <div
                class="flex min-w-0 flex-col"
                style="line-height: var(--line-height-tight)"
              >
                <span
                  class="truncate"
                  style="
                    color: var(--color-fg-strong);
                    font-size: var(--text-sm);
                    font-weight: var(--font-weight-semibold);
                  "
                >
                  {{ appName }}
                </span>
                <span
                  v-if="appSubtitle"
                  class="hidden truncate sm:block"
                  style="color: var(--color-fg-muted); font-size: var(--text-xs)"
                >
                  {{ appSubtitle }}
                </span>
              </div>
            </template>
          </slot>
        </button>
      </div>

      <!-- Zona Centro: Navegação Principal -->
      <nav
        v-if="hasNavigation || slots.navigation"
        class="hidden flex-1 items-center justify-center lg:flex"
        role="navigation"
        aria-label="Navegação principal"
        style="
          gap: var(--spacing-1);
          padding-left: var(--spacing-4);
          padding-right: var(--spacing-4);
        "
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
            class="relative flex-shrink-0 rounded-full"
            :aria-current="isItemActive(item) ? 'page' : undefined"
            @click="handleNavigate(item)"
          >
            <TorqIcon
              v-if="item.icon"
              :icon="item.icon"
              size="18"
              class="mr-1.5"
            />
            <span>{{ item.label }}</span>
            <span
              v-if="item.badge"
              class="bg-danger-600 absolute -top-1 -right-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1 text-xs font-bold text-white"
            >
              {{ item.badge }}
            </span>
          </TorqBtn>
        </slot>
      </nav>

      <!-- Zona Direita: Ações Rápidas + Busca + Usuário -->
      <div
        class="flex flex-shrink-0 items-center"
        style="gap: var(--spacing-2)"
      >
        <!-- Área de Ações Rápidas (Slot) -->
        <slot name="quick-actions" />

        <!-- Busca - Desktop -->
        <div
          v-if="showSearch"
          class="hidden flex-shrink-0 items-center md:flex"
          role="search"
          aria-label="Busca"
          style="gap: var(--spacing-2)"
        >
          <slot
            name="search"
            :search-term="searchQuery"
            :set-search-term="handleSearchInput"
            :submit="handleSearch"
          >
            <div
              class="relative flex items-center"
              style="width: 14rem"
            >
              <div class="pointer-events-none absolute top-1/2 left-3 z-10 -translate-y-1/2">
                <TorqIcon
                  icon="mdi:magnify"
                  size="18"
                  style="color: var(--color-fg-muted)"
                />
              </div>
              <TorqInput
                :model-value="searchQuery"
                type="search"
                :placeholder="searchPlaceholder"
                size="sm"
                class="w-full"
                style="padding-left: var(--spacing-10)"
                data-header-search-input
                :aria-label="`${searchPlaceholder} (Pressione Ctrl+K para focar)`"
                @update:model-value="handleSearchInput"
                @keyup.enter="handleSearch(searchQuery)"
              />
              <!-- Dica de atalho de teclado (visível apenas quando não está focado) -->
              <span
                v-if="!searchFocused && !searchQuery"
                class="pointer-events-none absolute top-1/2 right-3 hidden -translate-y-1/2 text-xs md:block"
                style="color: var(--color-fg-muted)"
              >
                <kbd
                  class="rounded px-1.5 py-0.5"
                  style="
                    background-color: var(--color-bg-subtle);
                    border: 1px solid var(--color-border-subtle);
                  "
                >
                  Ctrl
                </kbd>
                <span class="mx-1">+</span>
                <kbd
                  class="rounded px-1.5 py-0.5"
                  style="
                    background-color: var(--color-bg-subtle);
                    border: 1px solid var(--color-border-subtle);
                  "
                >
                  K
                </kbd>
              </span>
            </div>
          </slot>
        </div>

        <!-- Área de Usuário e Ações -->
        <!-- Custom Actions Slot -->
        <slot
          name="actions"
          :toggle-theme="toggleTheme"
          :is-dark="isDark"
        >
          <TorqBtn
            v-if="showThemeToggle"
            variant="ghost"
            size="sm"
            :aria-label="themeAriaLabel"
            class="touch-manipulation"
            @click="toggleTheme"
          >
            <TorqIcon
              :icon="themeIcon"
              size="20"
              style="color: var(--color-fg-muted)"
            />
          </TorqBtn>
        </slot>

        <!-- Avatar Slot -->
        <slot name="avatar" />

        <!-- Mobile Menu Toggle -->
        <TorqBtn
          v-if="hasNavigation || slots.navigation || slots['mobile-menu']"
          variant="ghost"
          size="sm"
          class="touch-manipulation lg:hidden"
          :aria-label="mobileMenuLabel"
          :aria-expanded="mobileMenuOpen"
          aria-controls="torq-header-mobile-menu"
          @click="toggleMobileMenu"
        >
          <TorqIcon
            :icon="mobileMenuOpen ? 'mdi:close' : 'mdi:menu'"
            size="24"
          />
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
        class="lg:hidden"
        data-testid="torq-header-mobile-menu"
        role="navigation"
        aria-label="Menu mobile"
        style="background-color: var(--color-bg-surface-elevated); box-shadow: var(--shadow-xl)"
      >
        <div
          class="mx-auto max-w-7xl"
          style="
            padding: var(--spacing-4);
            display: flex;
            flex-direction: column;
            gap: var(--spacing-2);
          "
        >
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
                <div class="pointer-events-none absolute top-1/2 left-3 z-10 -translate-y-1/2">
                  <TorqIcon
                    icon="mdi:magnify"
                    size="20"
                    style="color: var(--color-fg-muted)"
                  />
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
              <TorqIcon
                v-if="item.icon"
                :icon="item.icon"
                size="20"
                class="mr-3"
              />
              <span class="flex-1 text-left">{{ item.label }}</span>
              <span
                v-if="item.badge"
                class="bg-danger-600 flex h-[20px] min-w-[20px] items-center justify-center rounded-full px-1.5 text-xs font-bold text-white"
              >
                {{ item.badge }}
              </span>
            </TorqBtn>
          </slot>

          <!-- Mobile Extra Content -->
          <slot
            name="mobile-extra"
            :close="closeMobileMenu"
          />
        </div>
      </div>
    </transition>

    <!-- Secondary Row (Breadcrumbs, etc) -->
    <div
      v-if="slots['secondary-left'] || slots['secondary-right'] || breadcrumbItems?.length"
      style="
        background-color: var(--color-bg-subtle);
        border-top: 1px solid var(--color-border-subtle);
      "
    >
      <div
        class="mx-auto flex max-w-7xl items-center justify-between"
        style="padding: var(--spacing-2_5) var(--spacing-4); gap: var(--spacing-4)"
      >
        <div class="min-w-0 flex-1">
          <!-- Slot permite customização completa -->
          <slot name="secondary-left">
            <!-- Renderização automática do breadcrumb se prop fornecida e slot não usado -->
            <TorqBreadcrumb
              v-if="breadcrumbItems?.length && !slots['secondary-left']"
              :items="breadcrumbItems"
            />
          </slot>
        </div>
        <div
          class="flex flex-shrink-0 items-center"
          style="gap: var(--spacing-2)"
        >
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

/* Botão de brand/logo com hover e foco usando tokens */
.torq-header-brand-button {
  color: var(--color-fg-strong);
}

.torq-header-brand-button:hover {
  background-color: var(--color-bg-hover);
}

.torq-header-brand-button:focus-visible {
  outline: 2px solid var(--color-border-focus);
  outline-offset: 2px;
  box-shadow: var(--shadow-focus-ring);
}

/* Melhorias de acessibilidade para foco em todos os botões */
button:focus-visible {
  outline: 2px solid var(--color-border-focus);
  outline-offset: 2px;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-focus-ring);
}
</style>
