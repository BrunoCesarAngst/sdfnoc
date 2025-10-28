import { createApp } from "vue";
import App from "./App.vue";

// Tailwind local para dev (hot reload rápido)
import "./styles.css";

// CSS do Design System (classes utilitárias customizadas)
import "@torq/ds/style.css";

createApp(App).mount("#app");

// Smoke test: verifica se CSS foi carregado
if (import.meta.env.DEV) {
  setTimeout(() => {
    const bg = getComputedStyle(document.documentElement).getPropertyValue(
      "--color-bg"
    );
    console.log(
      bg
        ? "✅ [DS] CSS carregado com sucesso"
        : "❌ [DS] CSS não foi carregado!"
    );
  }, 100);
}
