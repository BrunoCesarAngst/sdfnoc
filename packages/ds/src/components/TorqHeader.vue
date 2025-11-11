<script setup lang="ts">
import { computed, ref, toRefs, useSlots, watch } from "vue";
import TorqBtn from "./TorqBtn.vue";
import TorqIcon from "./TorqIcon.vue";

export interface TorqHeaderLogo {
  src: string;
  alt?: string;
}

export interface TorqHeaderNavigationItem {
  id: string;
  label: string;
  icon?: string;
  to?: string;
  isActive?: boolean;
}

export interface TorqHeaderProps {
  appName?: string;
  appSubtitle?: string;
  logo?: TorqHeaderLogo | null;
  navigationItems?: TorqHeaderNavigationItem[];
  activeNavigationId?: string | null;
  activePath?: string | null;
  showSearch?: boolean;
  searchTerm?: string;
  searchPlaceholder?: string;
  searchButtonLabel?: string;
  clearSearchOnSubmit?: boolean;
  showThemeToggle?: boolean;
  isDark?: boolean;
  themeToggleAriaLabel?: string;
  mobileMenuOpenLabel?: string;
  mobileMenuCloseLabel?: string;
}

const props = withDefaults(defineProps<TorqHeaderProps>(), {
  appName: "Torq Design System",
  appSubtitle: "",
  logo: null,
  navigationItems: () => [],
  activeNavigationId: null,
  activePath: null,
  showSearch: false,
  searchTerm: "",
  searchPlaceholder: "Buscar",
  searchButtonLabel: "Ir",
  clearSearchOnSubmit: true,
  showThemeToggle: true,
  isDark: false,
  themeToggleAriaLabel: "",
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
const mobileMenuOpen = ref(false);
const searchTerm = ref(props.searchTerm ?? "");
const {
  appName,
  appSubtitle,
  logo,
  showSearch,
  searchPlaceholder,
  searchButtonLabel,
  showThemeToggle,
  isDark,
} = toRefs(props);

watch(
  () => props.searchTerm,
  (value) => {
    if (typeof value === "string" && value !== searchTerm.value) {
      searchTerm.value = value;
    }
  }
);

watch(searchTerm, (value) => {
  emit("update:search-term", value);
});

watch(
  () => props.activePath,
  () => {
    if (mobileMenuOpen.value) {
      setMobileMenu(false);
    }
  }
);

const navigationItems = computed(() => props.navigationItems ?? []);

const hasNavigation = computed(() => {
  return navigationItems.value.length > 0 || !!slots.navigation;
});

const hasBottomRow = computed(() => {
  return !!slots["secondary-left"] || !!slots["secondary-right"] || showSearch.value;
});

const themeIcon = computed(() => {
  return props.isDark ? "mdi:weather-sunny" : "mdi:weather-night";
});

const themeAriaLabel = computed(() => {
  if (props.themeToggleAriaLabel) return props.themeToggleAriaLabel;
  return props.isDark ? "Alternar para tema claro" : "Alternar para tema escuro";
});

const mobileMenuLabel = computed(() => {
  return mobileMenuOpen.value ? props.mobileMenuCloseLabel : props.mobileMenuOpenLabel;
});

function setMobileMenu(open: boolean) {
  mobileMenuOpen.value = open;
  emit("mobile-menu-toggle", open);
}

function toggleMobileMenu() {
  setMobileMenu(!mobileMenuOpen.value);
}

function handleLogoClick() {
  emit("logo-click");
}

function handleNavigate(item: TorqHeaderNavigationItem) {
  emit("navigate", item);
  if (mobileMenuOpen.value) {
    setMobileMenu(false);
  }
}

function handleSearchSubmit() {
  const query = searchTerm.value.trim();
  if (!query) return;
  emit("search", query);
  if (props.clearSearchOnSubmit) {
    searchTerm.value = "";
  }
}

function setSearchTerm(value: string) {
  searchTerm.value = value;
}

function toggleTheme() {
  emit("toggle-theme");
}

function isItemActive(item: TorqHeaderNavigationItem) {
  if (typeof item.isActive === "boolean") {
    return item.isActive;
  }
  if (props.activeNavigationId) {
    return props.activeNavigationId === item.id;
  }
  if (props.activePath && item.to) {
    if (item.to === "/") {
      return props.activePath === "/";
    }
    return props.activePath === item.to || props.activePath.startsWith(`${item.to}/`);
  }
  return false;
}
</script>

<template>
  <header
    class="sticky top-0 z-40 bg-bg shadow-xl border-b border-border/60"
    data-component="torq-header"
  >
    <div
      class="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center gap-3"
      data-testid="torq-header-top"
    >
      <button
        class="flex items-center gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300 rounded-lg px-2 py-1"
        :aria-label="appName"
        @click="handleLogoClick"
      >
        <slot name="logo">
          <template v-if="logo?.src">
            <img
              :src="logo?.src"
              :alt="logo?.alt || appName"
              class="h-9 w-9 rounded-md object-contain"
            />
          </template>
          <template v-else>
            <div class="hidden sm:flex flex-col leading-tight">
              <span class="text-sm font-semibold text-primary-600">{{ appName }}</span>
              <span v-if="appSubtitle" class="text-xs text-fg-secondary">{{ appSubtitle }}</span>
            </div>
          </template>
        </slot>
      </button>

      <TorqBtn
        v-if="hasNavigation"
        variant="ghost"
        size="sm"
        class="md:hidden"
        :aria-label="mobileMenuLabel"
        @click="toggleMobileMenu"
      >
        <TorqIcon :icon="mobileMenuOpen ? 'mdi:close' : 'mdi:menu'" size="20" />
      </TorqBtn>

      <nav
        v-if="hasNavigation"
        class="hidden md:flex items-center gap-1 flex-1 overflow-x-auto pr-2"
      >
        <slot
          name="navigation"
          :items="navigationItems"
          :is-active="isItemActive"
          :navigate="handleNavigate"
        >
          <TorqBtn
            v-for="item in navigationItems"
            :key="item.id"
            size="sm"
            :variant="isItemActive(item) ? 'primary' : 'ghost'"
            class="rounded-full flex-shrink-0"
            @click="handleNavigate(item)"
          >
            <TorqIcon v-if="item.icon" :icon="item.icon" size="16" class="mr-2" />
            {{ item.label }}
          </TorqBtn>
        </slot>
      </nav>

      <div v-if="showSearch" class="hidden md:flex items-center gap-2">
        <slot
          name="search"
          :search-term="searchTerm"
          :set-search-term="setSearchTerm"
          :submit="handleSearchSubmit"
        >
          <div class="flex items-center gap-2 bg-bg rounded-full border border-border px-3 py-1.5">
            <TorqIcon icon="mdi:magnify" size="18" class="text-fg-tertiary" />
            <input
              v-model="searchTerm"
              type="search"
              class="bg-transparent text-sm text-fg placeholder:text-fg-tertiary focus:outline-none w-[220px]"
              :placeholder="searchPlaceholder"
              @keyup.enter="handleSearchSubmit"
            />
          </div>
        </slot>
      </div>

      <div class="flex items-center gap-1">
        <slot name="actions" :toggle-theme="toggleTheme" :is-dark="isDark">
          <TorqBtn
            v-if="showThemeToggle"
            variant="ghost"
            size="sm"
            :aria-label="themeAriaLabel"
            @click="toggleTheme"
          >
            <TorqIcon :icon="themeIcon" size="20" />
          </TorqBtn>
        </slot>
        <slot name="avatar" />
      </div>
    </div>

    <div
      v-if="hasBottomRow"
      class="bg-bg border-t border-border/40"
      data-testid="torq-header-bottom"
    >
      <div class="max-w-7xl mx-auto px-4 md:px-6 py-2 flex items-center justify-between gap-2">
        <div class="flex-1 min-w-0">
          <slot name="secondary-left" />
        </div>
        <div class="flex items-center gap-2">
          <slot name="secondary-right" />
        </div>
        <div v-if="showSearch" class="flex items-center gap-2 md:hidden">
          <slot
            name="mobile-search"
            :search-term="searchTerm"
            :set-search-term="setSearchTerm"
            :submit="handleSearchSubmit"
          >
            <div
              class="flex items-center gap-2 bg-bg rounded-full border border-border px-3 py-1.5"
            >
              <TorqIcon icon="mdi:magnify" size="18" class="text-fg-tertiary" />
              <input
                v-model="searchTerm"
                type="search"
                class="bg-transparent text-sm text-fg placeholder:text-fg-tertiary focus:outline-none"
                :placeholder="searchPlaceholder"
                @keyup.enter="handleSearchSubmit"
              />
            </div>
            <TorqBtn variant="secondary" size="sm" @click="handleSearchSubmit">
              {{ searchButtonLabel }}
            </TorqBtn>
          </slot>
        </div>
      </div>
    </div>

    <transition name="torq-header-fade">
      <div
        v-if="mobileMenuOpen"
        class="lg:hidden bg-bg border-t border-border/40 shadow-2xl"
        data-testid="torq-header-mobile-menu"
      >
        <div class="max-w-7xl mx-auto px-4 py-3 grid gap-2">
          <slot
            name="mobile-menu"
            :items="navigationItems"
            :is-active="isItemActive"
            :navigate="handleNavigate"
          >
            <TorqBtn
              v-for="item in navigationItems"
              :key="item.id"
              :variant="isItemActive(item) ? 'primary' : 'ghost'"
              size="md"
              class="justify-start"
              @click="handleNavigate(item)"
            >
              <TorqIcon v-if="item.icon" :icon="item.icon" size="18" class="mr-2" />
              {{ item.label }}
            </TorqBtn>
          </slot>
          <slot name="mobile-extra" />
        </div>
      </div>
    </transition>
  </header>
</template>

<style scoped>
.torq-header-fade-enter-active,
.torq-header-fade-leave-active {
  transition: opacity 0.2s ease;
}

.torq-header-fade-enter-from,
.torq-header-fade-leave-to {
  opacity: 0;
}
</style>
