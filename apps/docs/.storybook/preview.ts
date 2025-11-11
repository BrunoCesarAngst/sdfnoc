import type { Preview } from "@storybook/vue3";
import "./style.css";
// Importar CSS diretamente do dist ao invés do alias de pacote
import "../../../packages/ds/dist/index.css";
import "@torq/tokens/theme.css";
// MSW para mocks de API
import { initialize, mswLoader } from "msw-storybook-addon";

// Inicializar MSW
initialize();

const preview: Preview = {
  // 👇 Enables auto-generated documentation for all stories
  tags: ["autodocs"],
  loaders: [mswLoader],
  parameters: {
    // 📚 Docs configuration with table of contents
    docs: {
      // Enable table of contents
      toc: {
        contentsSelector: ".sbdocs-content",
        headingSelector: "h1, h2, h3",
        ignoreSelector: ".docs-story h2",
        title: "Índice",
        disable: false,
      },
      // Customize documentation page name
      defaultName: "Documentação",
    },
    // 🎛️ Configuração completa do Controls addon
    controls: {
      // Matchers automáticos para tipos específicos
      matchers: {
        color: /(background|color)$/i, // Color picker para props com "color" ou "background"
        date: /Date$/i, // Date picker para props terminando em "Date"
      },
      // Expandir documentação de cada propriedade
      expanded: true,
      // Ordenar controles (none, alpha, requiredFirst)
      sort: "requiredFirst",
      // Preset colors para color picker (opcional)
      // presetColors: [
      //   { color: '#ff4785', title: 'Coral' },
      //   { color: '#03b9b9', title: 'Turquoise' },
      // ],
      // Desabilitar criar/editar stories da UI (opcional)
      // disableSaveFromUI: false,
    },
    a11y: {
      config: {
        rules: [
          {
            id: "color-contrast",
            enabled: true,
          },
        ],
      },
      // Opções do addon
      options: {
        // Mostrar apenas erros reais (não warnings)
        impact: ["serious", "critical"],
        // Desabilitar verificação de contraste para elementos com text-inherit
        runOnly: {
          type: "tag",
          values: ["wcag2aa", "wcag21aa"],
        },
      },
    },
    // Configuração do Chromatic para Visual Tests
    chromatic: {
      // Viewports para captura visual
      viewports: [320, 768, 1280],
      // Delay antes de capturar (para aguardar animações)
      delay: 100,
      // Modo de captura
      mode: "auto", // 'auto', 'light', 'dark'
      // Atrasar animações
      animations: "enabled", // 'enabled', 'disabled'
      // Pular stories específicas (se necessário)
      // skip: false,
    },
    // Configuração do addon de Coverage
    coverage: {
      // Incluir arquivos do design system
      include: [
        "src/**/*.{vue,ts,js}",
        "../../packages/ds/src/components/TorqBtn.vue",
        "../../packages/ds/src/composables/useTorqBtn.ts",
        "../../packages/ds/src/components/TorqInput.vue",
        "../../packages/ds/src/composables/useTorqInput.ts",
        "../../packages/ds/src/components/TorqTextField.vue",
        "../../packages/ds/src/composables/useTorqTextField.ts",
        "../../packages/ds/src/components/TorqDialog.vue",
        "../../packages/ds/src/composables/useTorqDialog.ts",
        "../../packages/ds/src/components/TorqDataTable.vue",
        "../../packages/ds/src/composables/useTorqDataTable.ts",
        "../../packages/ds/src/components/TorqTreeView.vue",
        "../../packages/ds/src/composables/useTorqTreeView.ts",
      ],
      // Excluir arquivos de teste e configuração
      exclude: [
        "node_modules/",
        "dist/",
        "**/*.d.ts",
        "**/*.config.*",
        "**/__snapshots__/",
        "**/*.stories.*",
        "**/*.spec.*",
        "**/*.test.*",
        ".storybook/",
        "storybook-static/",
      ],
      // Watermarks personalizadas (thresholds visuais)
      // Progressivo: começando com 50% como base, alvo de 90%
      watermarks: {
        statements: [50, 90], // Vermelho < 50%, Amarelo < 90%, Verde >= 90%
        branches: [50, 90],
        functions: [50, 90],
        lines: [50, 90],
      },
    },
  },
};

export default preview;
