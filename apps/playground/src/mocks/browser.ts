import { setupWorker } from "msw/browser";

import { logger } from "@torq/ds";
import { handlers } from "./handlers";

export const worker = setupWorker(...handlers);

// Garantir que o worker seja iniciado apenas uma vez
let workerStarted = false;
let workerStarting = false;

export async function startWorker() {
  // Se já está iniciado, retorna
  if (workerStarted) {
    return worker;
  }

  // Se já está iniciando, aguarda
  if (workerStarting) {
    // Aguarda até que o worker seja iniciado
    while (!workerStarted) {
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    return worker;
  }

  workerStarting = true;

  try {
    await worker.start({
      onUnhandledRequest: (request, print) => {
        // Ignorar recursos estáticos, extensões do navegador e APIs externas
        const url = new URL(request.url);

        // Fazer bypass de APIs externas para evitar problemas de CORS
        // Retornar 'bypass' faz com que o MSW não intercepte essas requisições
        if (
          url.origin.includes("api.iconify.design") ||
          url.origin.includes("api.unisvg.com") ||
          url.origin.includes("api.simplesvg.com") ||
          url.origin.includes("chrome-extension://") ||
          url.origin.includes("moz-extension://") ||
          url.origin.includes("fonts.googleapis.com") ||
          url.origin.includes("fonts.gstatic.com")
        ) {
          return "bypass";
        }

        // Fazer bypass de recursos do Vite e estáticos
        const isStaticAsset =
          url.pathname.startsWith("/@") ||
          url.pathname.startsWith("/src/") ||
          url.pathname.includes(".svg") ||
          url.pathname.includes(".png") ||
          url.pathname.includes(".jpg") ||
          url.pathname.includes(".jpeg") ||
          url.pathname.includes(".gif") ||
          url.pathname.includes(".css") ||
          url.pathname.includes(".js") ||
          url.pathname.includes(".ts") ||
          url.pathname.includes(".vue") ||
          url.pathname.includes(".woff") ||
          url.pathname.includes(".woff2") ||
          url.pathname.includes(".ttf") ||
          url.pathname.includes(".ico") ||
          url.pathname.includes(".eot");

        if (isStaticAsset) {
          return "bypass";
        }

        // Apenas logar requisições que realmente deveriam ser tratadas
        // (ou seja, requisições para /api/* que não foram tratadas)
        if (url.pathname.startsWith("/api/")) {
          print.warning();
        }
      },
      quiet: true,
    });
    workerStarted = true;
    workerStarting = false;

    logger.debug("✅ MSW Worker iniciado com sucesso");
  } catch (error) {
    workerStarting = false;
    // Não relança o erro para não quebrar a aplicação
    logger.error(
      "❌ Erro ao iniciar MSW worker",
      error instanceof Error ? error : new Error(String(error)),
    );
  }

  return worker;
}
