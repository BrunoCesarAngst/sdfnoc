import { ref, watchEffect, onMounted } from "vue";

export function useTorqDarkMode() {
  // Lê do localStorage ou usa false como padrão
  const isDark = ref(false);

  // Inicializa o tema ao montar o componente
  onMounted(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      isDark.value = true;
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      isDark.value = false;
      document.documentElement.removeAttribute("data-theme");
    }
  });

  // Aplica o tema ao mudar o estado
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


