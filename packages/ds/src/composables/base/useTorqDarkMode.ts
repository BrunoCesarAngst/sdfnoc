import { computed, watchEffect, onMounted, type ComputedRef } from "vue";

export interface UseTorqDarkModeOptions {
  /** Props controladas para tornar o componente stateless */
  isDark?: boolean;
  onUpdateIsDark?: (value: boolean) => void;
}

export interface UseTorqDarkModeReturn {
  isDark: ComputedRef<boolean>;
  toggle: () => void;
  setTheme: (theme: "light" | "dark") => void;
}

export function useTorqDarkMode(options: UseTorqDarkModeOptions = {}): UseTorqDarkModeReturn {
  const { onUpdateIsDark } = options;

  // Lê do localStorage ou usa false como padrão
  const loadTheme = (): boolean => {
    if (typeof localStorage === "undefined") return false;
    const savedTheme = localStorage.getItem("theme");
    return savedTheme === "dark";
  };

  // ===== estado controlado (stateless pattern) =====
  const isDark = computed({
    get: () => options.isDark ?? loadTheme(),
    set: (value) => onUpdateIsDark?.(value),
  });

  // inicializa o tema ao montar o componente
  onMounted(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      onUpdateIsDark?.(true);
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      onUpdateIsDark?.(false);
      document.documentElement.removeAttribute("data-theme");
    }
  });

  // aplica o tema ao mudar o estado
  watchEffect(() => {
    const el = document.documentElement;

    if (isDark.value) {
      el.setAttribute("data-theme", "dark");
      localStorage.setItem("theme", "dark");
    } else {
      el.removeAttribute("data-theme");
      localStorage.setItem("theme", "light");
    }
  });

  const toggle = () => {
    onUpdateIsDark?.(!isDark.value);
  };

  const setTheme = (theme: "light" | "dark") => {
    onUpdateIsDark?.(theme === "dark");
  };

  return {
    isDark,
    toggle,
    setTheme,
  };
}
