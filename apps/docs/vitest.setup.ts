// Setup do Vitest para testes com Storybook Portable Stories
// Importa estilos globais necessários para renderização dos componentes

import "@torq/ds/style.css";
import "@torq/tokens/theme.css";
import "@testing-library/jest-dom/vitest";

// Configuração do DOM para testes
import { beforeAll } from "vitest";

beforeAll(() => {
  // Configurar atributo de tema padrão
  document.documentElement.setAttribute("data-theme", "light");
});
