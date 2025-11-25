# 🔥 Hot Reload - Guia Completo

Este documento explica tudo sobre **Hot Module Replacement (HMR)** e **Hot Reload** no projeto Torq Design System.

## 📋 O que é Hot Reload?

**Hot Reload** (recarregamento quente) permite ver mudanças no código **instantaneamente** no navegador, sem recarregar a página manualmente. Quando você salva um arquivo, o sistema detecta a mudança e atualiza apenas a parte alterada, mantendo o estado da aplicação.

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

### 4. Configuração do Docker (`docker-compose.yml`)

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

## 🖥️ Desenvolvimento Remoto (DevContainer)

Se você está desenvolvendo remotamente usando **VS Code DevContainer**, há configurações específicas otimizadas para esse ambiente.

### Configurações Específicas do DevContainer

O projeto detecta automaticamente quando está rodando em devcontainer e ajusta o HMR:

- **REMOTE_CONTAINERS=true**: Indica que está em devcontainer
- **VITE_HMR_CLIENT_HOST=localhost**: Cliente (navegador) usa localhost via port forwarding
- **Port Forwarding Automático**: VS Code faz port forwarding das portas 5173 e 6006

**Documentação completa**: [.devcontainer/HOT_RELOAD_DEVCONTAINER.md](../.devcontainer/HOT_RELOAD_DEVCONTAINER.md)

## 🐛 Troubleshooting

### 🚨 Problema: Mudanças não aparecem automaticamente

#### Passo 1: Verificar se o servidor está rodando

```bash
# Verificar se a porta 5173 está em uso
pnpm status

# Ou manualmente
netstat -tlnp | grep 5173
# ou
ss -tlnp | grep 5173
```

**Se não estiver rodando:**

```bash
# Iniciar o servidor
pnpm dev:playground

# Ou se estiver em devcontainer
pnpm start
```

#### Passo 2: Verificar variáveis de ambiente

```bash
# Verificar variáveis importantes
echo "CHOKIDAR_USEPOLLING=$CHOKIDAR_USEPOLLING"
echo "CHOKIDAR_INTERVAL=$CHOKIDAR_INTERVAL"
echo "REMOTE_CONTAINERS=$REMOTE_CONTAINERS"
```

**Em devcontainer, devem estar definidas:**

- `CHOKIDAR_USEPOLLING=1` (obrigatório para Docker)
- `CHOKIDAR_INTERVAL=100` (opcional, padrão é 100ms)
- `REMOTE_CONTAINERS=true` (opcional, para detecção automática)

**Se não estiverem definidas:**

```bash
# Definir temporariamente
export CHOKIDAR_USEPOLLING=1
export CHOKIDAR_INTERVAL=100

# Reiniciar o servidor
pnpm dev:playground
```

#### Passo 3: Limpar cache do Vite

```bash
# Limpar cache
pnpm dev:clean

# Ou limpar completamente
rm -rf apps/playground/node_modules/.vite
rm -rf node_modules/.vite

# Reiniciar servidor
pnpm dev:playground
```

#### Passo 4: Verificar console do servidor

Quando você salva um arquivo, você deve ver no console do servidor:

```
📝 Mudança detectada no Playground: apps/playground/src/pages/...
```

**Se não aparecer:**

- O file watcher não está funcionando
- Verifique se `CHOKIDAR_USEPOLLING=1` está definido
- Verifique se o arquivo está dentro de `apps/playground/src/`

#### Passo 5: Verificar console do navegador

Abra o DevTools (F12) e verifique:

1. **Console tab**: Deve mostrar:

   ```
   [HMR] connected
   ```

2. **Network tab → WS (WebSocket)**: Deve ter uma conexão ativa para `ws://localhost:5173/...`

**Se não houver conexão WebSocket:**

- O HMR não está conectado
- Verifique se o port forwarding está ativo (em devcontainer)
- Verifique se há erros no console

### Problemas Comuns

#### Problema: "Mudança detectada" aparece mas navegador não atualiza

**Causa:** HMR não está conectado ou há erro no WebSocket

**Solução:**

1. Verifique console do navegador (F12) para erros
2. Verifique Network → WS para conexão WebSocket
3. Recarregue a página (F5)
4. Limpe cache do navegador (Ctrl+Shift+R / Cmd+Shift+R)

#### Problema: Nenhuma mensagem "Mudança detectada" aparece

**Causa:** File watcher não está funcionando

**Solução:**

1. Verifique `CHOKIDAR_USEPOLLING=1` está definido
2. Reinicie o servidor
3. Verifique se o arquivo está em `apps/playground/src/`
4. Tente aumentar o intervalo: `CHOKIDAR_INTERVAL=200`

#### Problema: Hot reload funciona mas é muito lento

**Causa:** Polling muito frequente ou muitos arquivos sendo assistidos

**Solução:**

1. Aumente o intervalo: `CHOKIDAR_INTERVAL=200` (200ms em vez de 100ms)
2. Verifique se `watch.ignored` está configurado corretamente
3. Limpe cache do Vite

#### Problema: Hot reload funciona para alguns arquivos mas não para outros

**Causa:** Arquivos podem estar em locais não assistidos

**Solução:**

1. Verifique se o arquivo está em `apps/playground/src/`
2. Arquivos do DS precisam estar em `packages/ds/src/`
3. Verifique console do servidor para ver quais arquivos são detectados

#### Problema: Em devcontainer, hot reload não funciona

**Causa:** Configuração de port forwarding ou HMR incorreta

**Solução:**

1. Verifique se o port forwarding está ativo (aba "Ports" no VS Code)
2. Verifique variáveis de ambiente no `devcontainer.json`
3. Recrie o container: `Dev Containers: Rebuild Container`
4. Verifique se `VITE_HMR_CLIENT_HOST` está definido corretamente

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

Antes de reportar um problema, verifique:

- [ ] Servidor está rodando (`pnpm status`)
- [ ] Variáveis de ambiente estão definidas (`echo $CHOKIDAR_USEPOLLING`)
- [ ] Console do servidor mostra "Mudança detectada" quando salva arquivo
- [ ] Console do navegador mostra `[HMR] connected`
- [ ] WebSocket está conectado (Network → WS no DevTools)
- [ ] Cache foi limpo (`pnpm dev:clean`)
- [ ] Servidor foi reiniciado após mudanças

## 📚 Referências

- [Vite HMR Guide](https://vitejs.dev/guide/api-hmr.html)
- [Vite Server Options](https://vitejs.dev/config/server-options.html)
- [Chokidar (file watcher)](https://github.com/paulmillr/chokidar)
- [Turborepo Docs](https://turbo.build/repo/docs)
- [VS Code Dev Containers](https://code.visualstudio.com/docs/devcontainers/containers)
