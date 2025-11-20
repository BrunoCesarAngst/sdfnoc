# 🔥 Configuração de Hot Reload - Torq Design System

Este documento explica todas as configurações relacionadas ao **Hot Module Replacement (HMR)** e **Hot Reload** no projeto Torq Design System.

## 📋 O que é Hot Reload?

**Hot Reload** (recarregamento quente) é uma funcionalidade que permite que você veja as mudanças no código **instantaneamente** no navegador, sem precisar recarregar a página manualmente. Quando você salva um arquivo, o sistema detecta a mudança e atualiza apenas a parte que mudou, mantendo o estado da aplicação.

**HMR (Hot Module Replacement)** é uma técnica mais avançada que substitui apenas os módulos que mudaram, preservando o estado da aplicação (variáveis, formulários preenchidos, etc.).

## 🏗️ Arquitetura do Projeto

Este é um **monorepo** (múltiplos pacotes em um único repositório) usando:

- **pnpm workspaces** - gerencia os pacotes
- **Turborepo** - orquestra as tarefas de build/dev
- **Vite** - servidor de desenvolvimento e build tool
- **Vue 3** - framework frontend

### Estrutura de Pacotes

```
workspace/
├── apps/
│   └── playground/     # Aplicação principal (usa os packages)
├── packages/
│   ├── ds/             # Design System (componentes Vue)
│   ├── tokens/         # Tokens de design (CSS)
│   └── preset-vite/    # Configuração do Vite
```

## ⚙️ Configurações Principais

### 1. Servidor Vite (`apps/playground/vite.config.ts`)

#### Porta e Host

```typescript
server: {
  port: 5173,
  host: "0.0.0.0",  // Permite acesso de qualquer IP (necessário para Docker)
  strictPort: false, // Usa outra porta se 5173 estiver ocupada
}
```

**Explicação**: O servidor escuta na porta 5173 e aceita conexões de qualquer IP. Isso é necessário quando rodamos em Docker, pois o container precisa ser acessível do host.

#### Watch (Monitoramento de Arquivos)

```typescript
watch: {
  usePolling: process.env.CHOKIDAR_USEPOLLING === "1",
  interval: process.env.CHOKIDAR_INTERVAL ? parseInt(...) : undefined,
  ignored: [
    "**/node_modules/**",
    "**/.git/**",
    "**/dist/**",
    "**/.turbo/**",
    "**/coverage/**",
  ],
}
```

**Explicação**:

- **Polling**: Em Docker, o sistema de arquivos pode não notificar mudanças corretamente. O polling verifica mudanças periodicamente (a cada 100ms por padrão).
- **Ignored**: Ignora pastas que não precisam ser monitoradas, melhorando a performance.

#### HMR (Hot Module Replacement)

```typescript
hmr: {
  host: process.env.VITE_HMR_HOST || undefined,
  port: 5173,
  protocol: undefined, // automático (ws ou wss)
  clientPort: process.env.VITE_HMR_CLIENT_PORT ? parseInt(...) : undefined,
}
```

**Explicação**: Configura como o navegador se conecta ao servidor para receber atualizações. O protocolo é detectado automaticamente (WebSocket seguro ou não).

#### File System (FS)

```typescript
fs: {
  allow: [".."], // permite acessar packages/ e apps/
  deny: [".env", ".env.*"],
}
```

**Explicação**: Permite que o Vite sirva arquivos dos packages do monorepo (necessário para hot reload funcionar entre pacotes).

### 2. Aliases de Resolução

```typescript
resolve: {
  alias: {
    "@torq/ds": resolve(__dirname, "../../packages/ds/src/index.ts"),
    "@torq/ds/style.css": resolve(__dirname, "../../packages/ds/src/style.css"),
    "@torq/tokens/tokens.css": resolve(__dirname, "../../packages/tokens/src/tokens.css"),
  },
  dedupe: ["@torq/ds"],
}
```

**Explicação**:

- **Aliases**: Redirecionam imports para os arquivos **fonte** (não os buildados) em desenvolvimento. Isso permite que o Vite faça HMR nativo nos componentes Vue.
- **Dedupe**: Garante que apenas uma versão do `@torq/ds` seja usada, evitando conflitos.

### 3. Otimização de Dependências

```typescript
optimizeDeps: {
  exclude: ["@torq/ds"], // não pré-empacota (usa fonte direto)
  include: ["vue", "vue-router", "pinia"], // pré-empacota para performance
  force: process.env.VITE_FORCE_OPTIMIZE === "1",
}
```

**Explicação**:

- **Exclude**: Não pré-empacota o `@torq/ds` para usar os arquivos fonte diretamente (hot reload funciona melhor).
- **Include**: Pré-empacota dependências grandes para melhorar o tempo de inicialização.
- **Force**: Força re-otimização quando necessário (resolve problemas de cache).

### 4. Plugins Customizados de Watch

O projeto tem 3 plugins customizados que monitoram mudanças específicas:

#### a) `watchPackagesCSS()` - Monitora CSS dos Packages

Monitora mudanças em arquivos CSS dos packages (`tokens.css`, `style.css`) e força reload quando mudam.

**Por que é necessário?**: O Vite não detecta automaticamente mudanças em CSS importados de packages externos.

#### b) `watchDSPackages()` - Monitora Componentes do DS

Monitora mudanças em:

- Componentes Vue (`packages/ds/src/components/**/*.vue`)
- Composables (`packages/ds/src/composables/**/*.ts`)
- Arquivo principal (`packages/ds/src/index.ts`)
- Arquivos buildados (`packages/ds/dist/**`)

**O que faz quando detecta mudança?**:

1. Limpa cache problemático do Vite
2. Invalida todos os módulos que importam `@torq/ds`
3. Recarrega o módulo principal
4. Para arquivos `.vue`: usa HMR nativo
5. Para arquivos `.ts` ou `index.ts`: força reload completo

#### c) `watchSafelist()` - Monitora Safelist do Tailwind

Monitora mudanças no safelist do Tailwind e força reload completo para regenerar o CSS.

**Por que é necessário?**: O Tailwind precisa regenerar o CSS quando classes são adicionadas ao safelist.

### 5. Configuração do Turborepo (`turbo.json`)

```json
{
  "dev": {
    "cache": false, // não cacheia (sempre executa)
    "persistent": true // processo continua rodando
  }
}
```

**Explicação**:

- **cache: false**: Não cacheia resultados do modo dev (garante que mudanças sejam detectadas).
- **persistent: true**: Indica que é um processo que fica rodando (servidor de desenvolvimento).

### 6. Configuração do Docker (`docker-compose.yml`)

```yaml
environment:
  CHOKIDAR_USEPOLLING: "1" # Ativa polling
  CHOKIDAR_INTERVAL: "100" # Verifica a cada 100ms
  VITE_FORCE_OPTIMIZE: "1" # Força re-otimização
```

**Explicação**:

- **CHOKIDAR_USEPOLLING**: Necessário porque volumes Docker podem não notificar mudanças corretamente.
- **CHOKIDAR_INTERVAL**: Intervalo de verificação (100ms = 10 vezes por segundo).
- **VITE_FORCE_OPTIMIZE**: Força o Vite a re-otimizar dependências ao iniciar (resolve problemas de cache).

## 🔄 Fluxo de Hot Reload

### Quando você edita um componente do DS:

1. **Arquivo salvo** → `packages/ds/src/components/TorqButton.vue`
2. **Vite build (watch mode)** detecta mudança e rebuilda o DS
3. **Plugin `watchDSPackages`** detecta mudança no arquivo fonte
4. **Plugin invalida** todos os módulos que importam `@torq/ds`
5. **Vite HMR** envia atualização para o navegador
6. **Navegador** substitui apenas o componente que mudou (mantém estado)

### Quando você edita CSS dos tokens:

1. **Arquivo salvo** → `packages/tokens/src/tokens.css`
2. **Plugin `watchPackagesCSS`** detecta mudança
3. **Plugin força reload** do CSS no navegador
4. **Navegador** atualiza estilos (sem perder estado)

### Quando você edita um arquivo do playground:

1. **Arquivo salvo** → `apps/playground/src/pages/HomePage.vue`
2. **Vite detecta** mudança automaticamente
3. **HMR nativo** substitui o componente
4. **Navegador** atualiza instantaneamente

## 🐛 Troubleshooting

### Hot reload não funciona

1. **Verifique se está em modo dev**: `pnpm dev` ou `pnpm dev:playground`
2. **Limpe o cache**: `rm -rf node_modules/.vite apps/playground/node_modules/.vite`
3. **Verifique variáveis de ambiente**: `CHOKIDAR_USEPOLLING=1` em Docker
4. **Verifique se o DS está em watch mode**: `pnpm dev:ds` deve estar rodando

### Mudanças no DS não aparecem

1. **Verifique se o DS está em watch mode**: `pnpm dev:ds` ou `pnpm turbo dev --filter=@torq/ds`
2. **Verifique se o alias está correto**: deve apontar para `src/index.ts`, não `dist/index.js`
3. **Limpe o cache**: `rm -rf node_modules/.vite`
4. **Force re-otimização**: `VITE_FORCE_OPTIMIZE=1 pnpm dev`

### Hot reload lento

1. **Reduza arquivos monitorados**: verifique se `watch.ignored` está configurado corretamente
2. **Aumente intervalo de polling** (se em Docker): `CHOKIDAR_INTERVAL=200`
3. **Desabilite plugins desnecessários** em desenvolvimento

### Problemas em Docker

1. **Use polling**: `CHOKIDAR_USEPOLLING=1`
2. **Ajuste intervalo**: `CHOKIDAR_INTERVAL=100` (ou maior se ainda lento)
3. **Verifique volumes**: certifique-se que os volumes estão montados corretamente
4. **Verifique portas**: porta 5173 deve estar mapeada

## ✅ Checklist de Verificação

- [ ] Servidor Vite está rodando na porta 5173
- [ ] Variável `CHOKIDAR_USEPOLLING=1` está definida (se em Docker)
- [ ] DS está em modo watch (`pnpm dev:ds`)
- [ ] Aliases apontam para arquivos fonte (não `dist/`)
- [ ] Cache do Vite foi limpo recentemente
- [ ] Navegador está conectado via WebSocket (verifique console do navegador)
- [ ] Plugins customizados estão ativos (verifique logs do servidor)

## 🖥️ Desenvolvimento Remoto (DevContainer)

Se você está desenvolvendo remotamente usando **VS Code DevContainer**, há configurações específicas otimizadas para esse ambiente.

### Configurações Específicas do DevContainer

O projeto detecta automaticamente quando está rodando em devcontainer e ajusta o HMR:

- **REMOTE_CONTAINERS=true**: Indica que está em devcontainer
- **VITE_HMR_CLIENT_HOST=localhost**: Cliente (navegador) usa localhost via port forwarding
- **Port Forwarding Automático**: VS Code faz port forwarding das portas 5173 e 6006

### Documentação Completa

Para mais detalhes sobre hot reload em devcontainer, consulte:

- **`.devcontainer/HOT_RELOAD_DEVCONTAINER.md`** - Guia completo específico para devcontainer

### Verificação Rápida

```bash
# Verificar se está em devcontainer
echo $REMOTE_CONTAINERS  # deve ser "true"

# Verificar port forwarding
# No VS Code: aba "Ports" deve mostrar porta 5173 forwardada

# Verificar se o servidor está rodando
pnpm status
```

## 📚 Referências

- [Vite HMR Guide](https://vitejs.dev/guide/api-hmr.html)
- [Vite Server Options](https://vitejs.dev/config/server-options.html)
- [Chokidar (file watcher)](https://github.com/paulmillr/chokidar)
- [Turborepo Docs](https://turbo.build/repo/docs)
- [VS Code Dev Containers](https://code.visualstudio.com/docs/devcontainers/containers)
