import { torqPreset } from "@torq/preset-vite";
import vue from "@vitejs/plugin-vue";
import { existsSync, readdirSync, unlinkSync, watch } from "fs";
import { dirname, resolve } from "path";
import { visualizer } from "rollup-plugin-visualizer";
import { fileURLToPath } from "url";
import type { Plugin } from "vite";
import { defineConfig } from "vite";

// resolve __dirname para es modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Detectar se está em container Docker (fallback se variáveis não estiverem definidas)
const isInDocker = existsSync("/.dockerenv");
const isRemoteContainer = process.env.REMOTE_CONTAINERS === "true" || isInDocker;

// Log das variáveis de ambiente no início para debug
console.log("🔍 Variáveis de ambiente do Vite:", {
  CHOKIDAR_USEPOLLING: process.env.CHOKIDAR_USEPOLLING,
  CHOKIDAR_INTERVAL: process.env.CHOKIDAR_INTERVAL,
  REMOTE_CONTAINERS: process.env.REMOTE_CONTAINERS,
  VITE_HMR_CLIENT_HOST: process.env.VITE_HMR_CLIENT_HOST,
  VITE_HOST: process.env.VITE_HOST,
  NODE_ENV: process.env.NODE_ENV,
  isInDocker: isInDocker,
  isRemoteContainer: isRemoteContainer,
});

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

// plugin de debug para verificar se o watch está funcionando
function watchDebug(): Plugin {
  return {
    name: "watch-debug",
    configureServer(server) {
      const playgroundSrcPath = resolve(__dirname, "./src");
      const playgroundSrcAbsolute = resolve(playgroundSrcPath);

      // Garante que a pasta src do playground está sendo assistida
      // IMPORTANTE: Adicionar tanto o caminho relativo quanto absoluto
      server.watcher.add(playgroundSrcPath);
      server.watcher.add(playgroundSrcAbsolute);

      // Também adicionar explicitamente arquivos Vue
      console.log("🔍 Adicionando watch explícito para:", playgroundSrcAbsolute);

      // Log quando detecta QUALQUER mudança (para debug completo)
      server.watcher.on("change", async (file) => {
        const normalizedFile = file.replace(/\\/g, "/");
        const absolutePath = resolve(file);

        // Log TODAS as mudanças primeiro para debug
        console.log("🔔 Watch detectou mudança:", normalizedFile);

        // Log apenas arquivos do playground (não do DS para não poluir)
        if (
          normalizedFile.includes("/apps/playground/src/") ||
          normalizedFile.includes("playground/src/") ||
          absolutePath.includes(playgroundSrcAbsolute)
        ) {
          console.log("📝 Mudança detectada no Playground:", normalizedFile);
          console.log("   📍 Caminho absoluto:", absolutePath);

          // Aguardar um pouco para garantir que o arquivo foi escrito completamente
          await new Promise((resolve) => setTimeout(resolve, 50));

          // Tentar encontrar o módulo de várias formas
          let module =
            server.moduleGraph.getModuleById(absolutePath) ||
            server.moduleGraph.getModuleById(normalizedFile) ||
            server.moduleGraph.getModuleById(file);

          // Se não encontrou pelo ID, tentar pelo URL
          if (!module) {
            // Para arquivos Vue, o Vite usa ?vue como query string
            const vueModuleId = `${absolutePath}?vue`;
            module = server.moduleGraph.getModuleById(vueModuleId);
          }

          // Tentar encontrar em todos os módulos
          if (!module) {
            for (const [url, mod] of server.moduleGraph.urlToModuleMap.entries()) {
              if (url.includes(normalizedFile) || url.includes(absolutePath)) {
                module = mod;
                console.log("   🔍 Módulo encontrado por URL:", url);
                break;
              }
            }
          }

          if (module) {
            console.log("   ✅ Módulo encontrado, invalidando...");
            server.moduleGraph.invalidateModule(module);

            // Para arquivos Vue, também tentar reload do módulo
            if (normalizedFile.endsWith(".vue")) {
              try {
                await server.reloadModule(module);
                console.log("   ✅ Módulo Vue recarregado");
              } catch (err) {
                console.log("   ⚠️ Erro ao recarregar módulo:", err);
                // Se falhar, força full-reload
                server.ws.send({ type: "full-reload" });
              }
            } else {
              // Para outros arquivos, força full-reload
              server.ws.send({ type: "full-reload" });
            }
          } else {
            console.log("   ⚠️ Módulo não encontrado no moduleGraph");
            console.log("   📊 Total de módulos no graph:", server.moduleGraph.urlToModuleMap.size);
            // Força reload da página para garantir que a mudança seja aplicada
            server.ws.send({ type: "full-reload" });
            console.log("   🔄 Full-reload enviado");
          }
        }
      });

      // Log quando arquivo é adicionado
      server.watcher.on("add", (file) => {
        const normalizedFile = file.replace(/\\/g, "/");
        if (normalizedFile.includes("/apps/playground/src/")) {
          console.log("➕ Arquivo adicionado no Playground:", normalizedFile);
        }
      });

      // Log quando arquivo é removido
      server.watcher.on("unlink", (file) => {
        const normalizedFile = file.replace(/\\/g, "/");
        if (normalizedFile.includes("/apps/playground/src/")) {
          console.log("➖ Arquivo removido no Playground:", normalizedFile);
        }
      });

      console.log("🔍 Watch Debug: Assistindo pasta do Playground:", playgroundSrcPath);
      console.log("   📍 Caminho absoluto:", resolve(playgroundSrcPath));

      // Verifica se o watcher está configurado corretamente
      const watcherOptions = server.watcher.options;
      console.log("🔍 Watch Config:", {
        usePolling: watcherOptions?.usePolling,
        interval: watcherOptions?.interval,
        ignored: watcherOptions?.ignored,
        persistent: watcherOptions?.persistent,
      });

      // Verificar se a pasta está realmente sendo assistida
      setTimeout(() => {
        const watchedPaths = server.watcher.getWatched();
        const playgroundWatched = Object.keys(watchedPaths).find(
          (path) => path.includes("playground/src") || path.includes("apps/playground"),
        );
        if (playgroundWatched) {
          console.log("   ✅ Playground está sendo assistido:", playgroundWatched);
        } else {
          console.log("   ⚠️ Playground pode não estar sendo assistido corretamente");
          console.log(
            "   📊 Pastas assistidas (primeiras 5):",
            Object.keys(watchedPaths).slice(0, 5),
          );
        }
      }, 2000);

      // Verificar conexão HMR
      server.ws.on("connection", (socket) => {
        console.log("🔌 Cliente HMR conectado");
        socket.on("close", () => {
          console.log("🔌 Cliente HMR desconectado");
        });
      });

      // Log quando HMR envia atualização
      const originalSend = server.ws.send;
      server.ws.send = function (payload: any) {
        if (payload?.type === "update" || payload?.type === "full-reload") {
          console.log(`🔄 HMR: ${payload.type} enviado`);
          if (payload?.updates) {
            console.log(`   📦 Módulos atualizados: ${payload.updates.length}`);
            payload.updates.forEach((update: any) => {
              console.log(`      - ${update.path || update.type}`);
            });
          }
        }
        return originalSend.call(this, payload);
      };

      // Hook adicional: quando o Vite processa uma mudança
      server.middlewares.use((req, res, next) => {
        // Isso ajuda a garantir que mudanças sejam processadas
        next();
      });

      // Listener adicional para garantir que mudanças sejam detectadas
      // Isso é um fallback caso o watch normal não funcione
      const watchDir = playgroundSrcAbsolute;

      // Usar fs.watch como fallback
      if (existsSync(watchDir)) {
        console.log("🔍 Configurando watch adicional com fs.watch para:", watchDir);
        const watcher = watch(watchDir, { recursive: true }, (eventType, filename) => {
          if (
            filename &&
            (filename.endsWith(".vue") || filename.endsWith(".ts") || filename.endsWith(".js"))
          ) {
            const fullPath = resolve(watchDir, filename);
            console.log("🔔 fs.watch detectou mudança:", fullPath, eventType);
            // Forçar invalidação após um pequeno delay
            setTimeout(() => {
              server.ws.send({ type: "full-reload" });
              console.log("   🔄 Full-reload enviado via fs.watch fallback");
            }, 100);
          }
        });

        // Limpar watcher quando o servidor fechar
        server.httpServer?.on("close", () => {
          watcher.close();
        });
      }
    },

    // Hook de build para garantir que arquivos Vue sejam processados
    handleHotUpdate(ctx) {
      const file = ctx.file;
      console.log("🔥 handleHotUpdate chamado para:", file);
      if (file.includes("/apps/playground/src/") || file.includes("playground/src/")) {
        console.log("🔥 Hot Update detectado para arquivo do Playground:", file);
        // Retornar undefined faz o Vite processar normalmente
        // Retornar um array vazio cancela o update
        // Retornar módulos específicos atualiza apenas esses módulos
        return undefined; // Deixa o Vite processar normalmente
      }
    },
  };
}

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

      // assiste a pasta de componentes e composables (recursivo)
      server.watcher.add([dsComponentsPath, dsComposablesPath, dsIndexPath]);

      // assiste os arquivos buildados (quando o watch mode do DS rebuilda)
      // verifica se os arquivos existem antes de assistir
      if (existsSync(dsDistIndexPath)) {
        server.watcher.add(dsDistIndexPath);
      }
      if (existsSync(dsDistIndexDtsPath)) {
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
          const modulesToInvalidate = new Set();

          for (const module of modules) {
            if (
              module.id &&
              (module.id.includes("@torq/ds") ||
                module.id.includes("packages/ds/src") ||
                module.id.includes("packages/ds/dist"))
            ) {
              modulesToInvalidate.add(module);
              // também invalida módulos que dependem de @torq/ds
              if (module.importers && module.importers.size > 0) {
                for (const importer of module.importers) {
                  if (importer.id) {
                    modulesToInvalidate.add(importer);
                  }
                }
              }
            }
          }

          // invalida todos os módulos de uma vez (mais eficiente)
          for (const module of modulesToInvalidate) {
            server.moduleGraph.invalidateModule(module);
          }

          // invalida o módulo principal do DS (agora usando o arquivo fonte)
          const dsModuleId = resolve(__dirname, "../../packages/ds/src/index.ts");
          const dsModule =
            server.moduleGraph.urlToModuleMap.get(dsModuleId) ||
            server.moduleGraph.urlToModuleMap.get("packages/ds/src/index.ts") ||
            server.moduleGraph.urlToModuleMap.get("../../packages/ds/src/index.ts");

          if (dsModule) {
            await server.reloadModule(dsModule);
          }

          // Para arquivos .vue, o HMR nativo do Vite deve funcionar
          // Para arquivos .ts/.js, pode precisar de reload mais agressivo
          const isVueFile = normalizedFile.endsWith(".vue");
          const isIndexFile =
            normalizedFile.includes("packages/ds/src/index.ts") ||
            normalizedFile.includes("packages/ds/dist");

          // Apenas força full-reload se necessário (mudanças em tipos/estrutura ou arquivos buildados)
          if (!isVueFile || isIndexFile) {
            // pequeno delay para garantir que o arquivo foi escrito completamente
            await new Promise((resolve) => setTimeout(resolve, 50));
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
    watchDebug(), // plugin de debug - remove depois se não precisar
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
    strictPort: false, // permite usar outra porta se 5173 estiver ocupada
    watch: {
      // polling para docker (resolve problemas de watch em volumes montados)
      // SEMPRE usar polling em container remoto para garantir que funcione
      // IMPORTANTE: Se as variáveis não estiverem definidas, detectar container e usar polling
      usePolling:
        process.env.CHOKIDAR_USEPOLLING === "1" ||
        isRemoteContainer || // Usa detecção automática
        true, // SEMPRE usar polling (mais seguro, funciona em todos os ambientes)
      interval: process.env.CHOKIDAR_INTERVAL ? parseInt(process.env.CHOKIDAR_INTERVAL) : 100, // Sempre usar 100ms se não estiver definido
      // ignora arquivos desnecessários para melhor performance
      // IMPORTANTE: não ignorar arquivos do src do playground!
      ignored: [
        "**/node_modules/**",
        "**/.git/**",
        "**/dist/**",
        "**/.turbo/**",
        "**/coverage/**",
        // Ignora mudanças no próprio vite.config.ts para evitar loops de reinicialização
        // O Vite já monitora isso internamente, não precisamos assistir explicitamente
        "**/vite.config.ts",
        "**/vite.config.js",
        // NÃO ignorar src do playground - necessário para hot reload
        "!**/apps/playground/src/**",
        "!**/packages/ds/src/**",
        "!**/packages/tokens/src/**",
      ],
      // Força o watch mesmo em sistemas que podem ter problemas
      persistent: true,
      // Ignora inicialização (evita muitos logs no início)
      ignoreInitial: false,
      // Aguarda um pouco antes de processar mudanças (evita múltiplas reinicializações)
      // IMPORTANTE: Reduzir threshold para detectar mudanças mais rapidamente
      awaitWriteFinish: {
        stabilityThreshold: 50, // Reduzido de 100 para 50ms - detecta mudanças mais rápido
        pollInterval: 25, // Reduzido de 50 para 25ms - verifica mais frequentemente
      },
      // Garantir que arquivos Vue sejam assistidos corretamente
      followSymlinks: false,
      // Ignorar apenas o que realmente não precisa
      atomic: true, // Aguarda operações atômicas completarem
    },
    // hmr (hot module replacement) - configuração otimizada para devcontainer e Docker
    // Em devcontainer: VS Code faz port forwarding, então o cliente usa localhost
    // Em Docker direto: cliente e servidor usam o mesmo host
    hmr: {
      // Para devcontainer, o VS Code faz port forwarding
      // O servidor escuta em 0.0.0.0, mas o cliente (navegador) acessa via localhost
      // Em container remoto, sempre usar localhost para o cliente
      // IMPORTANTE: Detectar container mesmo sem variável de ambiente
      host: isRemoteContainer ? "localhost" : process.env.VITE_HMR_HOST || undefined, // undefined = auto-detect (melhor)
      port: 5173,
      // protocolo automático (ws ou wss baseado na conexão)
      protocol: undefined,
      // clientPort permite especificar porta diferente para o cliente (útil em proxies/port forwarding)
      clientPort: process.env.VITE_HMR_CLIENT_PORT
        ? parseInt(process.env.VITE_HMR_CLIENT_PORT)
        : undefined,
      // clientHost: em container remoto, sempre usar localhost (port forwarding do VS Code)
      // Em outros ambientes, detecta automaticamente baseado na URL do navegador
      // IMPORTANTE: Se VITE_HMR_CLIENT_HOST estiver definido, usar; senão, detectar container
      clientHost: process.env.VITE_HMR_CLIENT_HOST || (isRemoteContainer ? "localhost" : undefined),
      // Timeout para conexões HMR (evita erros 504)
      timeout: 30000, // 30 segundos
    },
    // middleware para melhorar hot reload
    middlewareMode: false,
    // fs serve - permite servir arquivos fora da raiz do projeto (útil para monorepo)
    fs: {
      // permite servir arquivos dos packages do monorepo
      allow: [
        "..", // permite acessar packages/ e apps/ do monorepo
      ],
      // denega arquivos sensíveis
      deny: [".env", ".env.*"],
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
    // inclui dependências que podem precisar de pré-bundle
    include: ["vue", "vue-router", "pinia"],
    // força re-otimização ao detectar mudanças
    force: process.env.VITE_FORCE_OPTIMIZE === "1",
    // esbuild options para melhor performance
    esbuildOptions: {
      target: "esnext",
    },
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
