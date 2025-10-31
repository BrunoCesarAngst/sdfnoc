import { createApp } from "vue";
import App from "./App.vue";

// Tailwind local para dev (hot reload rápido)
import "./styles.css";

// CSS do Design System (classes utilitárias customizadas)
import "@torq/ds/style.css";

// Função para inicializar a aplicação com tratamento de erros
function initApp() {
  try {
    // Verifica se o elemento #app existe antes de montar
    const appElement = document.getElementById("app");
    if (!appElement) {
      // eslint-disable-next-line no-console
      console.error("❌ [Playground] Elemento #app não encontrado!");
      throw new Error("Elemento #app não encontrado no DOM");
    }

    // eslint-disable-next-line no-console
    console.log("✅ [Playground] Iniciando aplicação Vue...");
    const app = createApp(App);
    app.mount("#app");
    // eslint-disable-next-line no-console
    console.log("✅ [Playground] Aplicação Vue montada com sucesso!");

    // Smoke test: verifica se CSS foi carregado
    if (import.meta.env.DEV) {
      setTimeout(() => {
        const bg = getComputedStyle(document.documentElement).getPropertyValue("--color-bg");
        if (!bg) {
          // eslint-disable-next-line no-console
          console.error("❌ [DS] CSS não foi carregado!");
        } else {
          // eslint-disable-next-line no-console
          console.log("✅ [DS] CSS carregado corretamente!");
        }
      }, 100);
    }
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("❌ [Playground] Erro ao inicializar aplicação:", error);
    // Mostra erro visualmente na página se possível
    const appElement = document.getElementById("app");
    if (appElement) {
      appElement.innerHTML = `
        <div style="padding: 2rem; font-family: monospace; color: red;">
          <h1>Erro ao carregar a aplicação</h1>
          <pre>${error instanceof Error ? error.message : String(error)}</pre>
          <p>Verifique o console do navegador para mais detalhes.</p>
        </div>
      `;
    }
    throw error;
  }
}

// Aguarda o DOM estar pronto antes de inicializar
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
