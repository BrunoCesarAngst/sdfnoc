// setup do vitest para testes com storybook portable stories
// importa estilos globais necessários para renderização dos componentes

import "@torq/ds/style.css";
import "@torq/tokens/theme.css";
import "@testing-library/jest-dom/vitest";

// configuração do dom para testes
import { beforeAll } from "vitest";

beforeAll(() => {
  // configurar atributo de tema padrão
  document.documentElement.setAttribute("data-theme", "light");
});
