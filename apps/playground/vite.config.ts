import { torqPreset } from "@torq/preset-vite";
import vue from "@vitejs/plugin-vue";
import { existsSync, readdirSync, unlinkSync } from "fs";
import { dirname, resolve } from "path";
import { visualizer } from "rollup-plugin-visualizer";
import { fileURLToPath } from "url";
import type { Plugin } from "vite";
import { defineConfig } from "vite";

// resolve __dirname para es modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Função para limpar cache problemático do Vite
function cleanProblematicCache() {
  const cacheDirs = [
    resolve(__dirname, "./node_modules/.vite/deps"),
    resolve(__dirname, "../../node_modules/.vite/deps"),
  ];

  cacheDirs.forEach((depsDir) => {
    if (existsSync(depsDir)) {
      try {
        const files = readdirSync(depsDir);
        let cleaned = false;
        files.forEach((file) => {
          // Remove arquivos com nome incorreto (@torq_ds em vez de @torq/ds)
          if (file.includes("@torq_ds") || (file.includes("@torq") && file.includes("_ds"))) {
            const filePath = resolve(depsDir, file);
            console.log(`🧹 Removendo cache problemático: ${file}`);
            unlinkSync(filePath);
            cleaned = true;
          }
        });
        if (cleaned) {
          console.log("✅ Cache problemático limpo com sucesso!");
        }
      } catch (error) {
        // Ignora erros de leitura (diretório pode não existir)
      }
    }
  });
}

// Limpa cache problemático antes de iniciar
cleanProblematicCache();

// plugin para assistir mudanças em arquivos css dos packages
function watchPackagesCSS(): Plugin {
  return {
    name: "watch-packages-css",
    configureServer(server) {
      // adiciona arquivos css dos packages como dependências a serem assistidas
      const tokensCssPath = resolve(__dirname, "../../packages/tokens/src/tokens.css");
      const primitivesCssPath = resolve(__dirname, "../../packages/tokens/src/primitives.css");
      const semanticCssPath = resolve(__dirname, "../../packages/tokens/src/semantic-tokens.css");
      const dsStylePath = resolve(__dirname, "../../packages/ds/src/style.css");

      // garante que o servidor assiste esses arquivos
      server.watcher.add(tokensCssPath);
      server.watcher.add(primitivesCssPath);
      server.watcher.add(semanticCssPath);
      server.watcher.add(dsStylePath);

      // log para debug (pode remover depois)
      console.log("🔍 Assistindo mudanças em:");
      console.log("  -", tokensCssPath);
      console.log("  -", primitivesCssPath);
      console.log("  -", semanticCssPath);
      console.log("  -", dsStylePath);
    },
  };
}

// plugin para assistir mudanças nos componentes do DS e forçar hot reload
function watchDSPackages(): Plugin {
  return {
    name: "watch-ds-packages",
    configureServer(server) {
      // caminho para os componentes do DS
      const dsComponentsPath = resolve(__dirname, "../../packages/ds/src/components");
      const dsComposablesPath = resolve(__dirname, "../../packages/ds/src/composables");
      const dsIndexPath = resolve(__dirname, "../../packages/ds/src/index.ts");
      const dsDistIndexPath = resolve(__dirname, "../../packages/ds/dist/index.js");
      const dsDistIndexDtsPath = resolve(__dirname, "../../packages/ds/dist/index.d.ts");

      // Função auxiliar para limpar cache problemático
      async function cleanProblematicDepsCache() {
        const cacheDirs = [
          resolve(__dirname, "./node_modules/.vite/deps"),
          resolve(__dirname, "../../node_modules/.vite/deps"),
        ];

        for (const depsDir of cacheDirs) {
          if (existsSync(depsDir)) {
            try {
              const files = readdirSync(depsDir);
              for (const file of files) {
                if (file.includes("@torq_ds") || (file.includes("@torq") && file.includes("_ds"))) {
                  const filePath = resolve(depsDir, file);
                  console.log(`🧹 Limpando cache problemático: ${file}`);
                  unlinkSync(filePath);
                }
              }
            } catch (error) {
              // Ignora erros
            }
          }
        }
      }

      // assiste a pasta de componentes e composables
      server.watcher.add(dsComponentsPath);
      server.watcher.add(dsComposablesPath);
      server.watcher.add(dsIndexPath);

      // assiste os arquivos buildados (quando o watch mode do DS rebuilda)
      if (dsDistIndexPath) {
        server.watcher.add(dsDistIndexPath);
      }
      if (dsDistIndexDtsPath) {
        server.watcher.add(dsDistIndexDtsPath);
      }

      // quando detecta mudanças, invalida o cache e força reload
      server.watcher.on("change", async (file) => {
        const normalizedFile = file.replace(/\\/g, "/");

        if (
          normalizedFile.includes("packages/ds/src/components") ||
          normalizedFile.includes("packages/ds/src/composables") ||
          normalizedFile.includes("packages/ds/src/index.ts") ||
          normalizedFile.includes("packages/ds/dist/index.js") ||
          normalizedFile.includes("packages/ds/dist/index.d.ts")
        ) {
          console.log("🔄 Mudança detectada no DS:", normalizedFile);

          // Limpa cache problemático antes de invalidar módulos
          await cleanProblematicDepsCache();

          // invalida todos os módulos que importam @torq/ds
          const modules = Array.from(server.moduleGraph.urlToModuleMap.values());
          for (const module of modules) {
            if (
              module.id &&
              (module.id.includes("@torq/ds") || module.id.includes("packages/ds/src"))
            ) {
              server.moduleGraph.invalidateModule(module);
            }
            // também invalida módulos que dependem de @torq/ds
            if (module.importers && module.importers.size > 0) {
              for (const importer of module.importers) {
                if (
                  importer.id &&
                  (importer.id.includes("@torq/ds") || importer.id.includes("packages/ds/src"))
                ) {
                  server.moduleGraph.invalidateModule(importer);
                }
              }
            }
          }

          // invalida o módulo principal do DS (agora usando o arquivo fonte)
          const dsModuleId = resolve(__dirname, "../../packages/ds/src/index.ts");
          const dsModule =
            server.moduleGraph.urlToModuleMap.get(dsModuleId) ||
            server.moduleGraph.urlToModuleMap.get("packages/ds/src/index.ts");

          if (dsModule) {
            await server.reloadModule(dsModule);
          }

          // Não força full-reload se o HMR nativo puder lidar com isso
          // O Vite detecta mudanças em arquivos .vue automaticamente e faz HMR
          // Apenas força reload completo se necessário (mudanças em tipos/estrutura)
          if (
            normalizedFile.includes("packages/ds/src/index.ts") ||
            normalizedFile.includes("packages/ds/dist")
          ) {
            server.ws.send({
              type: "full-reload",
            });
          }
        }
      });

      console.log("🔍 Assistindo mudanças nos componentes do DS:");
      console.log("  -", dsComponentsPath);
      console.log("  -", dsComposablesPath);
      console.log("  -", dsIndexPath);
      console.log("  -", dsDistIndexPath);
    },
  };
}

// plugin para assistir mudanças no safelist e forçar reload do Tailwind
function watchSafelist(): Plugin {
  return {
    name: "watch-safelist",
    configureServer(server) {
      // caminhos dos arquivos de safelist e config do Tailwind
      const safelistPath = resolve(__dirname, "../../packages/ds/safelist.temp.js");
      const safelistTsPath = resolve(__dirname, "../../packages/ds/src/safelist.ts");
      const tailwindConfigPath = resolve(__dirname, "./tailwind.config.js");

      // verifica se os arquivos existem antes de assistir
      if (existsSync(safelistPath)) {
        server.watcher.add(safelistPath);
      }
      if (existsSync(safelistTsPath)) {
        server.watcher.add(safelistTsPath);
      }
      if (existsSync(tailwindConfigPath)) {
        server.watcher.add(tailwindConfigPath);
      }

      // quando detecta mudanças, força reload completo para regenerar CSS do Tailwind
      server.watcher.on("change", async (file) => {
        const normalizedFile = file.replace(/\\/g, "/");

        if (
          normalizedFile.includes("safelist.temp.js") ||
          normalizedFile.includes("safelist.ts") ||
          normalizedFile.includes("tailwind.config.js")
        ) {
          console.log("🔄 Mudança detectada no safelist/Tailwind config:", normalizedFile);
          console.log("   Forçando reload completo para regenerar CSS...");

          // aguarda um pouco para garantir que o arquivo foi escrito completamente
          await new Promise((resolve) => setTimeout(resolve, 100));

          // invalida todos os módulos CSS e relacionados ao Tailwind
          const modules = Array.from(server.moduleGraph.urlToModuleMap.values());
          for (const module of modules) {
            if (
              module.id &&
              (module.id.includes(".css") ||
                module.id.includes("tailwind") ||
                module.id.includes("safelist") ||
                module.id.includes("tailwind.config"))
            ) {
              server.moduleGraph.invalidateModule(module);
            }
          }

          // também invalida módulos que importam o tailwind.config.js
          const configModule = server.moduleGraph.urlToModuleMap.get(tailwindConfigPath);
          if (configModule) {
            server.moduleGraph.invalidateModule(configModule);
            // invalida todos os importers do config
            if (configModule.importers) {
              for (const importer of configModule.importers) {
                server.moduleGraph.invalidateModule(importer);
              }
            }
          }

          // força reload completo para regenerar o CSS do Tailwind
          server.ws.send({
            type: "full-reload",
          });
        }
      });

      console.log("🔍 Assistindo mudanças no safelist e Tailwind config:");
      if (existsSync(safelistPath)) {
        console.log("  -", safelistPath);
      }
      if (existsSync(safelistTsPath)) {
        console.log("  -", safelistTsPath);
      }
      if (existsSync(tailwindConfigPath)) {
        console.log("  -", tailwindConfigPath);
      }
    },
  };
}

export default defineConfig({
  plugins: [
    vue({
      script: {
        // ignorar erros de tipo no template (falsos positivos conhecidos)
        propsDestructure: false,
      },
      template: {
        compilerOptions: {
          // suprimir avisos de tipo no template
          isCustomElement: () => false,
        },
      },
    }),
    torqPreset(),
    watchPackagesCSS(),
    watchDSPackages(),
    watchSafelist(),
    // análise de bundle size - gera relatório em dist/stats.html (apenas em build)
    visualizer({
      filename: "dist/stats.html",
      open: false,
      gzipSize: true,
      brotliSize: true,
      template: "treemap",
    }),
  ],
  server: {
    port: 5173,
    host: "0.0.0.0",
    watch: {
      // polling para docker (resolve problemas de watch em volumes montados)
      usePolling: process.env.CHOKIDAR_USEPOLLING === "1",
      interval: process.env.CHOKIDAR_INTERVAL ? parseInt(process.env.CHOKIDAR_INTERVAL) : undefined,
    },
    // hmr (hot module replacement) para docker
    hmr: {
      protocol: "ws",
      host: "localhost",
      clientPort: 5173,
    },
  },
  // resolve aliases para usar arquivos fonte diretamente em desenvolvimento
  resolve: {
    alias: {
      "@": resolve(__dirname, "./src"),
      // usa o arquivo fonte do tokens.css para desenvolvimento (hot reload)
      "@torq/tokens/tokens.css": resolve(__dirname, "../../packages/tokens/src/tokens.css"),
      // mantém compatibilidade com theme.css (redireciona para tokens.css)
      "@torq/tokens/theme.css": resolve(__dirname, "../../packages/tokens/src/tokens.css"),
      // usa o arquivo fonte do style.css do ds para desenvolvimento
      "@torq/ds/style.css": resolve(__dirname, "../../packages/ds/src/style.css"),
      // IMPORTANTE: usa arquivos fonte diretamente em desenvolvimento para hot reload nativo
      // Isso permite que o Vite faça HMR (Hot Module Replacement) nos componentes Vue do DS
      "@torq/ds": resolve(__dirname, "../../packages/ds/src/index.ts"),
    },
    // resolve workspace packages corretamente
    dedupe: ["@torq/ds"],
  },
  optimizeDeps: {
    // exclui @torq/ds da otimização automática para evitar problemas com workspace packages
    // o Vite vai usar o package.json do pacote para resolver corretamente
    exclude: ["@torq/ds"],
    // força re-otimização ao detectar mudanças
    force: process.env.VITE_FORCE_OPTIMIZE === "1",
  },
  // cache do vite - ajustado para docker
  cacheDir: "node_modules/.vite",
  // limpa cache antigo ao iniciar em modo dev
  clearScreen: false,
  // code splitting e otimizações de build
  build: {
    // code splitting automático baseado em imports dinâmicos
    rollupOptions: {
      output: {
        // separa vendor (node_modules) em chunk separado
        manualChunks: (id) => {
          // separa vue e suas dependências
          if (id.includes("node_modules/vue")) {
            return "vendor-vue";
          }
          // separa outras dependências de node_modules
          if (id.includes("node_modules")) {
            return "vendor";
          }
          // separa componentes do design system em chunks separados
          if (id.includes("@torq/ds") && id.includes("/components/")) {
            const componentName = id.split("/components/")[1]?.split(".")[0];
            if (componentName && componentName.startsWith("Torq")) {
              return `ds-${componentName}`;
            }
          }
        },
        // nomes de arquivos para chunks
        chunkFileNames: "assets/js/[name]-[hash].js",
        entryFileNames: "assets/js/[name]-[hash].js",
        assetFileNames: (assetInfo) => {
          if (assetInfo.name?.endsWith(".css")) {
            return "assets/css/[name]-[hash][extname]";
          }
          return "assets/[name]-[hash][extname]";
        },
      },
    },
    // aumenta limite de aviso para chunks maiores
    chunkSizeWarningLimit: 1000,
    // minificação otimizada
    minify: "esbuild",
    // gera source maps para produção (útil para debug)
    sourcemap: false,
  },
});
