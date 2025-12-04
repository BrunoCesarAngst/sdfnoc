<script setup lang="ts">
import { computed, useSlots } from "vue";
import {
  useTorqHeader,
  type TorqHeaderLogo,
  type TorqHeaderNavigationItem,
  type UseTorqHeaderProps,
} from "@/composables/navigation/useTorqHeader";
import TorqBreadcrumb from "@/components/navigation/TorqBreadcrumb.vue";
import TorqBtn from "@/components/base/TorqBtn.vue";
import TorqIcon from "@/components/base/TorqIcon.vue";
import TorqInput from "@/components/form/TorqInput.vue";
import { headerRecipe } from "@/recipes/navigation/header";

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
  (event: "update:mobile-menu-open", value: boolean): void;
  (event: "update:is-scrolled", value: boolean): void;
  (event: "update:search-focused", value: boolean): void;
  (event: "mobile-menu-toggle", value: boolean): void; // Mantido por compatibilidade, deprecado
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
    | "update:mobile-menu-open"
    | "update:is-scrolled"
    | "update:search-focused"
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
  } else if (event === "update:mobile-menu-open") {
    emit("update:mobile-menu-open", args[0] as boolean);
  } else if (event === "update:is-scrolled") {
    emit("update:is-scrolled", args[0] as boolean);
  } else if (event === "update:search-focused") {
    emit("update:search-focused", args[0] as boolean);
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

// Classes CSS geradas pelo recipe (ponto único de verdade)
const recipe = computed(() => headerRecipe(isScrolled.value));
const headerClasses = computed(() => recipe.value.header.join(" "));
const containerClasses = computed(() => recipe.value.container.join(" "));
const leftZoneClasses = computed(() => recipe.value.leftZone.join(" "));
const navigationClasses = computed(() => recipe.value.navigation.join(" "));
const rightZoneClasses = computed(() => recipe.value.rightZone.join(" "));
const searchClasses = computed(() => recipe.value.search.join(" "));
const searchInputWrapperClasses = computed(() => recipe.value.searchInputWrapper.join(" "));
const searchInputClasses = computed(() => recipe.value.searchInput.join(" "));
const kbdClasses = computed(() => recipe.value.kbd.join(" "));
const brandButtonClasses = computed(() => recipe.value.brandButton.join(" "));
const logoClasses = computed(() => recipe.value.logo.join(" "));
const appNameClasses = computed(() => recipe.value.appName.join(" "));
const appNameTextClasses = computed(() => recipe.value.appNameText.join(" "));
const appSubtitleClasses = computed(() => recipe.value.appSubtitle.join(" "));
const mobileMenuClasses = computed(() => recipe.value.mobileMenu.join(" "));
const mobileMenuContentClasses = computed(() => recipe.value.mobileMenuContent.join(" "));
const secondaryRowClasses = computed(() => recipe.value.secondaryRow.join(" "));
const secondaryRowContentClasses = computed(() => recipe.value.secondaryRowContent.join(" "));
const secondaryRightClasses = computed(() => recipe.value.secondaryRight.join(" "));
</script>

<template>
  <header
    :class="headerClasses"
    data-component="torq-header"
    role="banner"
    aria-label="Cabeçalho principal"
  >
    <div :class="containerClasses">
      <!-- Zona Esquerda: Identidade + Contexto -->
      <div :class="leftZoneClasses">
        <button
          :class="brandButtonClasses"
          :aria-label="appName"
          @click="handleLogoClick"
        >
          <slot name="logo">
            <template v-if="logo?.src">
              <img
                :src="logo.src"
                :alt="logo.alt || appName"
                :class="logoClasses"
              />
            </template>
            <template v-else>
              <div :class="appNameClasses">
                <span :class="appNameTextClasses">
                  {{ appName }}
                </span>
                <span
                  v-if="appSubtitle"
                  :class="appSubtitleClasses"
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
        :class="navigationClasses"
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
              :class="recipe.badgeSmall"
            >
              {{ item.badge }}
            </span>
          </TorqBtn>
        </slot>
      </nav>

      <!-- Zona Direita: Ações Rápidas + Busca + Usuário -->
      <div :class="rightZoneClasses">
        <!-- Área de Ações Rápidas (Slot) -->
        <slot name="quick-actions" />

        <!-- Busca - Desktop -->
        <div
          v-if="showSearch"
          :class="searchClasses"
          role="search"
          aria-label="Busca"
        >
          <slot
            name="search"
            :search-term="searchQuery"
            :set-search-term="handleSearchInput"
            :submit="handleSearch"
          >
            <div :class="searchInputWrapperClasses">
              <div class="pointer-events-none absolute top-1/2 left-3 z-10 -translate-y-1/2">
                <TorqIcon
                  icon="mdi:magnify"
                  size="18"
                  class="text-fg-muted"
                />
              </div>
              <TorqInput
                :model-value="searchQuery"
                type="search"
                :placeholder="searchPlaceholder"
                size="sm"
                :class="searchInputClasses"
                data-header-search-input
                :aria-label="`${searchPlaceholder} (Pressione Ctrl+K para focar)`"
                @update:model-value="handleSearchInput"
                @keyup.enter="handleSearch(searchQuery)"
              />
              <!-- Dica de atalho de teclado (visível apenas quando não está focado) -->
              <span
                v-if="!searchFocused && !searchQuery"
                class="text-fg-muted pointer-events-none absolute top-1/2 right-3 hidden -translate-y-1/2 text-xs md:block"
              >
                <kbd :class="kbdClasses"> Ctrl </kbd>
                <span class="mx-1">+</span>
                <kbd :class="kbdClasses"> K </kbd>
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
              class="text-fg-muted"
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
        :class="mobileMenuClasses"
        data-testid="torq-header-mobile-menu"
        role="navigation"
        aria-label="Menu mobile"
      >
        <div :class="mobileMenuContentClasses">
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
                    class="text-fg-muted"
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
                :class="recipe.badge"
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
      :class="secondaryRowClasses"
    >
      <div :class="secondaryRowContentClasses">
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
        <div :class="secondaryRightClasses">
          <slot name="secondary-right" />
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
/*
 * Estilos mínimos necessários que não podem ser expressas via classes Tailwind
 * A maioria dos estilos vem do recipe via tokens semânticos
 */
.touch-manipulation {
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
}
</style>
