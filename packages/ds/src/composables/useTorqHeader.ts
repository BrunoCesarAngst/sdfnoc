/**
 * useTorqHeader - Composable Headless para Header
 *
 * Lógica reutilizável para gerenciar estado e comportamento do header.
 * Separa a lógica da apresentação, seguindo o padrão headless do Design System.
 */
import { computed, onMounted, onUnmounted, ref, watch, type ComputedRef, type Ref } from "vue";

// ==================== types ====================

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
  badge?: string | number;
}

import type { BreadcrumbItem } from "../components/breadcrumb-types";

export interface UseTorqHeaderProps {
  appName?: string;
  appSubtitle?: string;
  logo?: TorqHeaderLogo | null;
  navigationItems?: TorqHeaderNavigationItem[];
  activeNavigationId?: string | null;
  activePath?: string | null;
  showSearch?: boolean;
  searchTerm?: string;
  searchPlaceholder?: string;
  showThemeToggle?: boolean;
  isDark?: boolean;
  mobileMenuOpenLabel?: string;
  mobileMenuCloseLabel?: string;
  /** Itens do breadcrumb para renderização automática no secondary-left */
  breadcrumbItems?: readonly BreadcrumbItem[];
}

export type UseTorqHeaderEmit = (
  event:
    | "logo-click"
    | "navigate"
    | "toggle-theme"
    | "search"
    | "update:search-term"
    | "mobile-menu-toggle",
  ...args: unknown[]
) => void;

export interface UseTorqHeaderReturn {
  // Estado
  mobileMenuOpen: Ref<boolean>;
  searchQuery: Ref<string>;
  isScrolled: Ref<boolean>;
  searchFocused: Ref<boolean>;

  // Computed
  hasNavigation: ComputedRef<boolean>;
  activeItem: ComputedRef<TorqHeaderNavigationItem | null>;
  themeIcon: ComputedRef<string>;
  themeAriaLabel: ComputedRef<string>;
  mobileMenuLabel: ComputedRef<string>;

  // Métodos
  toggleMobileMenu: () => void;
  closeMobileMenu: () => void;
  handleLogoClick: () => void;
  handleNavigate: (item: TorqHeaderNavigationItem) => void;
  handleSearch: (term: string) => void;
  handleSearchInput: (value: string | number | null) => void;
  toggleTheme: () => void;
  isItemActive: (item: TorqHeaderNavigationItem) => boolean;
  focusSearch: () => void;
}

// ==================== composable ====================

export function useTorqHeader(
  props: UseTorqHeaderProps,
  emit: UseTorqHeaderEmit,
): UseTorqHeaderReturn {
  // ===== estado =====

  const mobileMenuOpen = ref(false);
  const searchQuery = ref(props.searchTerm ?? "");
  const isScrolled = ref(false);
  const searchFocused = ref(false);

  // ===== computed =====

  const hasNavigation = computed(() => {
    return (props.navigationItems?.length ?? 0) > 0;
  });

  const activeItem = computed<TorqHeaderNavigationItem | null>(() => {
    if (!props.navigationItems) return null;
    return (
      props.navigationItems.find((item) => {
        if (typeof item.isActive === "boolean") return item.isActive;
        if (props.activeNavigationId) return props.activeNavigationId === item.id;
        if (props.activePath && item.to) {
          if (item.to === "/") return props.activePath === "/";
          return props.activePath === item.to || props.activePath.startsWith(`${item.to}/`);
        }
        return false;
      }) || null
    );
  });

  const themeIcon = computed(() => {
    return props.isDark ? "mdi:weather-sunny" : "mdi:weather-night";
  });

  const themeAriaLabel = computed(() => {
    return props.isDark ? "Alternar para tema claro" : "Alternar para tema escuro";
  });

  const mobileMenuLabel = computed(() => {
    return mobileMenuOpen.value
      ? props.mobileMenuCloseLabel || "Fechar menu"
      : props.mobileMenuOpenLabel || "Abrir menu";
  });

  // ===== métodos =====

  function toggleMobileMenu(): void {
    mobileMenuOpen.value = !mobileMenuOpen.value;
    emit("mobile-menu-toggle", mobileMenuOpen.value);
  }

  function closeMobileMenu(): void {
    if (mobileMenuOpen.value) {
      mobileMenuOpen.value = false;
      emit("mobile-menu-toggle", false);
    }
  }

  function handleLogoClick(): void {
    emit("logo-click");
  }

  function handleNavigate(item: TorqHeaderNavigationItem): void {
    emit("navigate", item);
    if (mobileMenuOpen.value) {
      closeMobileMenu();
    }
  }

  function handleSearch(term: string): void {
    const query = term.trim();
    if (!query) return;
    emit("search", query);
  }

  function handleSearchInput(value: string | number | null): void {
    const stringValue = value === null ? "" : String(value);
    searchQuery.value = stringValue;
    emit("update:search-term", stringValue);
  }

  function toggleTheme(): void {
    emit("toggle-theme");
  }

  function isItemActive(item: TorqHeaderNavigationItem): boolean {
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

  function focusSearch(): void {
    if (props.showSearch && typeof document !== "undefined") {
      const searchInput = document.querySelector<HTMLInputElement>(
        '[data-component="torq-header"] input[type="search"]',
      );
      if (searchInput) {
        searchInput.focus();
        searchFocused.value = true;
      }
    }
  }

  // ===== scroll detection =====

  function handleScroll(): void {
    isScrolled.value = window.scrollY > 10;
  }

  // ===== keyboard shortcuts =====

  function handleKeydown(event: KeyboardEvent): void {
    // Ctrl+K ou Cmd+K para focar busca
    if ((event.ctrlKey || event.metaKey) && event.key === "k") {
      event.preventDefault();
      focusSearch();
    }

    // Alt+1, Alt+2, etc. para navegar entre itens (se houver navegação)
    if (event.altKey && !event.ctrlKey && !event.metaKey && props.navigationItems) {
      const num = parseInt(event.key, 10);
      if (!isNaN(num) && num >= 1 && num <= props.navigationItems.length) {
        event.preventDefault();
        const item = props.navigationItems[num - 1];
        if (item) {
          handleNavigate(item);
        }
      }
    }

    // Escape para fechar menu mobile
    if (event.key === "Escape" && mobileMenuOpen.value) {
      event.preventDefault();
      closeMobileMenu();
    }
  }

  // ===== watchers =====

  watch(
    () => props.searchTerm,
    (value) => {
      if (typeof value === "string" && value !== searchQuery.value) {
        searchQuery.value = value;
      }
    },
  );

  watch(searchQuery, (value) => {
    emit("update:search-term", value);
  });

  watch(
    () => props.activePath,
    () => {
      if (mobileMenuOpen.value) {
        closeMobileMenu();
      }
    },
  );

  // ===== lifecycle =====

  onMounted(() => {
    if (typeof window !== "undefined") {
      window.addEventListener("scroll", handleScroll, { passive: true });
      document.addEventListener("keydown", handleKeydown);
      // Fecha menu mobile ao clicar fora
      document.addEventListener("click", (e) => {
        const target = e.target as HTMLElement;
        if (
          mobileMenuOpen.value &&
          !target.closest('[data-component="torq-header"]') &&
          !target.closest('[data-testid="torq-header-mobile-menu"]')
        ) {
          closeMobileMenu();
        }
      });
      // Detecta quando busca perde foco
      document.addEventListener("focusin", (e) => {
        const target = e.target;
        if (target instanceof HTMLInputElement && target.type === "search") {
          searchFocused.value = true;
        }
      });
      document.addEventListener("focusout", (e) => {
        const target = e.target;
        if (target instanceof HTMLInputElement && target.type === "search") {
          // Delay para permitir que outros elementos recebam foco
          setTimeout(() => {
            if (document.activeElement?.tagName !== "INPUT") {
              searchFocused.value = false;
            }
          }, 100);
        }
      });
    }
  });

  onUnmounted(() => {
    if (typeof window !== "undefined") {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("keydown", handleKeydown);
    }
  });

  // ===== return =====

  return {
    // Estado
    mobileMenuOpen,
    searchQuery,
    isScrolled,
    searchFocused,

    // Computed
    hasNavigation,
    activeItem,
    themeIcon,
    themeAriaLabel,
    mobileMenuLabel,

    // Métodos
    toggleMobileMenu,
    closeMobileMenu,
    handleLogoClick,
    handleNavigate,
    handleSearch,
    handleSearchInput,
    toggleTheme,
    isItemActive,
    focusSearch,
  };
}
