import { ref, watchEffect } from "vue";

export function useDarkMode() {
  const isDark = ref(false);

  watchEffect(() => {
    const el = document.documentElement;

    if (isDark.value) {
      el.setAttribute("data-theme", "dark");
    } else {
      el.removeAttribute("data-theme");
    }
  });

  const toggle = () => {
    isDark.value = !isDark.value;
  };

  const setTheme = (theme: "light" | "dark") => {
    isDark.value = theme === "dark";
  };

  return {
    isDark,
    toggle,
    setTheme,
  };
}
