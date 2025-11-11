// Imports do Vue
import { createApp } from "vue";
import { createPinia } from "pinia";
import App from "./App.vue";
import router from "./router";

// Estilos
import "./styles.css";
import "@torq/ds/style.css";

// Design System - i18n e utilitários
import { initI18n, errorHandler, getGlobalNotifications, logger } from "@torq/ds";

// MSW - ativa mocks apenas em desenvolvimento
if (import.meta.env.DEV) {
  try {
    const { startWorker } = await import("@/mocks/browser");
    const worker = await startWorker();

    // Verificar se o worker está realmente ativo
    if (worker) {
      console.log("✅ MSW Worker configurado e pronto para interceptar requisições");
    }
  } catch (error) {
    // Log apenas em desenvolvimento, não quebra a aplicação
    console.warn("⚠️ MSW não pôde ser iniciado:", error);
    console.warn("⚠️ As requisições para /api/* podem não funcionar corretamente");
  }
}

// Inicializar i18n
initI18n({ locale: "pt-BR" });

/**
 * Configura o error handler global do Vue
 * Captura erros de componentes e integra com o sistema de tratamento de erros
 */
function setupErrorHandler(app: ReturnType<typeof createApp>): void {
  app.config.errorHandler = (err: unknown, instance: unknown, info: string) => {
    // Usar logger do sistema ao invés de console.error direto
    logger.error(
      "Erro capturado no componente Vue",
      err instanceof Error ? err : new Error(String(err)),
      {
        info,
        instance,
      }
    );

    // Extrair nome do componente se disponível
    const componentName =
      (instance as { $?: { type?: { name?: string } } })?.$?.type?.name || "Unknown";

    // Integrar com o sistema de tratamento de erros
    const handledError = errorHandler.handleComponentError(
      err instanceof Error ? err : new Error(String(err)),
      componentName,
      info || "render",
      {
        source: "VueErrorHandler",
        action: info || "render",
        metadata: {
          componentName,
          componentProps: (instance as { $?: { props?: unknown } })?.$?.props,
        },
      }
    );

    // Mostrar notificação visual
    const notifications = getGlobalNotifications();
    if (notifications) {
      notifications.error(handledError.userMessage, "Erro no Componente", 6000);
    }
  };
}

/**
 * Exibe erro de inicialização na página
 */
function displayInitError(error: unknown, appElement: HTMLElement): void {
  appElement.innerHTML = `
    <div style="padding: 2rem; font-family: monospace; color: red;">
      <h1>Erro ao carregar a aplicação</h1>
      <pre>${error instanceof Error ? error.message : String(error)}</pre>
      <p>Verifique o console do navegador para mais detalhes.</p>
    </div>
  `;
}

/**
 * Inicializa a aplicação Vue com tratamento de erros
 */
function initApp(): void {
  try {
    // Verifica se o elemento #app existe antes de montar
    const appElement = document.getElementById("app");
    if (!appElement) {
      throw new Error("Elemento #app não encontrado no DOM");
    }

    const app = createApp(App);
    const pinia = createPinia();

    // Configurar captura global de erros
    setupErrorHandler(app);

    // Configurar router e montar aplicação
    app.use(pinia);
    app.use(router);
    app.mount("#app");
  } catch (error) {
    // Mostra erro visualmente na página se possível
    const appElement = document.getElementById("app");
    if (appElement) {
      displayInitError(error, appElement);
    }
    // Log do erro usando o sistema centralizado
    logger.error("Erro fatal ao inicializar aplicação", error);
    throw error;
  }
}

// Aguarda o DOM estar pronto antes de inicializar
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
