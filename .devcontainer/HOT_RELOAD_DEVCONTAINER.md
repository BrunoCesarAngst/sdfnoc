# 🔥 Hot Reload em DevContainer - Guia Completo

Este guia explica como o **Hot Reload** funciona em desenvolvimento remoto usando **VS Code DevContainer**.

## 🎯 Como Funciona em DevContainer

Quando você desenvolve remotamente usando DevContainer, há algumas diferenças importantes:

### Arquitetura

```
┌─────────────────────────────────────────────────────────┐
│  Seu Computador (Host)                                  │
│  ┌──────────────────────────────────────────────────┐  │
│  │  VS Code (Editor)                                │  │
│  │  └─ Port Forwarding (5173 → container:5173)    │  │
│  └──────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Navegador (Chrome/Firefox)                      │  │
│  │  └─ Conecta via localhost:5173 (port forwarding) │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                    ↕ WebSocket (HMR)
┌─────────────────────────────────────────────────────────┐
│  Container Docker (Remoto)                             │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Vite Dev Server                                  │  │
│  │  └─ Escuta em 0.0.0.0:5173 (dentro do container)│  │
│  └──────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────┐  │
│  │  File Watcher (Chokidar com Polling)             │  │
│  │  └─ Monitora mudanças nos arquivos               │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

### Fluxo de Hot Reload

1. **Você salva um arquivo** no VS Code
2. **VS Code sincroniza** o arquivo para o container (via bind mount)
3. **Chokidar detecta** a mudança (usando polling)
4. **Vite processa** a mudança e identifica módulos afetados
5. **Vite envia atualização** via WebSocket
6. **VS Code faz port forwarding** do WebSocket para seu computador
7. **Navegador recebe** a atualização e aplica (HMR)

## ⚙️ Configurações Específicas do DevContainer

### 1. Variáveis de Ambiente (`devcontainer.json`)

```json
{
  "containerEnv": {
    "CHOKIDAR_USEPOLLING": "1", // Ativa polling (necessário para bind mounts)
    "CHOKIDAR_INTERVAL": "100", // Verifica a cada 100ms
    "REMOTE_CONTAINERS": "true", // Indica que está em devcontainer
    "VITE_HMR_CLIENT_HOST": "localhost" // Cliente usa localhost (port forwarding)
  }
}
```

**Por que essas configurações?**

- **CHOKIDAR_USEPOLLING**: Bind mounts do Docker podem não notificar mudanças corretamente. O polling verifica periodicamente.
- **REMOTE_CONTAINERS**: Permite que o Vite detecte que está em devcontainer e ajuste o HMR.
- **VITE_HMR_CLIENT_HOST**: O navegador acessa via `localhost` (port forwarding), mas o servidor está em `0.0.0.0` dentro do container.

### 2. Port Forwarding (`devcontainer.json`)

```json
{
  "forwardPorts": [5173, 6006],
  "portsAttributes": {
    "5173": {
      "label": "Playground (Vite Dev Server)",
      "onAutoForward": "notify",
      "protocol": "http",
      "elevateIfNeeded": true
    }
  }
}
```

**O que isso faz?**

- **forwardPorts**: VS Code automaticamente faz port forwarding dessas portas
- **onAutoForward: "notify"**: Notifica você quando a porta é forwardada
- **elevateIfNeeded**: Solicita permissões se necessário (Linux/Mac)

### 3. Configuração do Vite (`vite.config.ts`)

```typescript
server: {
  host: "0.0.0.0",  // Escuta em todos os IPs (necessário para port forwarding)
  port: 5173,
  hmr: {
    // Detecta automaticamente se está em devcontainer
    host: process.env.REMOTE_CONTAINERS === "true" ? "localhost" : undefined,
    clientHost: process.env.VITE_HMR_CLIENT_HOST || "localhost",
    port: 5173,
  }
}
```

**Por que `host: "0.0.0.0"`?**

O servidor precisa escutar em `0.0.0.0` (todos os IPs) para que o port forwarding do VS Code funcione. Se escutar apenas em `127.0.0.1`, o VS Code não conseguirá fazer o forwarding.

**Por que `clientHost: "localhost"`?**

O navegador (cliente) está no seu computador local, então ele acessa via `localhost:5173` (que é forwardado para o container). O servidor dentro do container precisa saber que o cliente está em `localhost`.

### 4. File Watching com Polling

```typescript
watch: {
  usePolling: process.env.CHOKIDAR_USEPOLLING === "1",
  interval: 100,  // Verifica a cada 100ms
  ignored: [
    "**/node_modules/**",
    "**/.git/**",
    "**/dist/**",
  ]
}
```

**Por que polling?**

Bind mounts do Docker podem não notificar mudanças de arquivo corretamente em alguns sistemas. O polling verifica mudanças periodicamente, garantindo que funcione em qualquer ambiente.

## 🚀 Como Usar

### 1. Iniciar o DevContainer

1. Abra o projeto no VS Code
2. VS Code detecta o `.devcontainer/devcontainer.json`
3. Clique em "Reopen in Container"
4. Aguarde o container iniciar e os serviços iniciarem automaticamente

### 2. Verificar se os Serviços Estão Rodando

```bash
# Verificar se o playground está rodando
pnpm status

# Ver logs do playground
tail -f .devcontainer/logs/playground.log
```

### 3. Acessar a Aplicação

- **Playground**: http://localhost:5173
- **Storybook**: http://localhost:6006

O VS Code automaticamente faz port forwarding. Você verá uma notificação quando as portas forem forwardadas.

### 4. Desenvolver com Hot Reload

1. Edite qualquer arquivo (componente, CSS, etc.)
2. Salve o arquivo (Ctrl+S / Cmd+S)
3. O hot reload acontece automaticamente no navegador!

## 🔍 Verificando se o Hot Reload Está Funcionando

### 1. Console do Navegador

Abra o DevTools (F12) e verifique:

```javascript
// Deve aparecer mensagens como:
[HMR] connected
[HMR] updating...
```

### 2. Console do VS Code (Terminal)

No terminal do container, você deve ver:

```
🔄 Mudança detectada no DS: packages/ds/src/components/TorqButton.vue
```

### 3. Network Tab (DevTools)

No DevTools → Network → WS (WebSocket), você deve ver uma conexão ativa para `ws://localhost:5173/...`

## 🐛 Troubleshooting

### Hot Reload não funciona

1. **Verifique se o servidor está rodando**:

   ```bash
   pnpm status
   # ou
   netstat -tlnp | grep 5173
   ```

2. **Verifique as variáveis de ambiente**:

   ```bash
   echo $CHOKIDAR_USEPOLLING  # deve ser "1"
   echo $REMOTE_CONTAINERS    # deve ser "true"
   ```

3. **Limpe o cache do Vite**:

   ```bash
   pnpm dev:clean
   ```

4. **Reinicie os serviços**:
   ```bash
   pnpm stop
   pnpm start
   ```

### Mudanças não aparecem

1. **Verifique se o file watcher está funcionando**:
   - Edite um arquivo e veja se aparece no console: `🔄 Mudança detectada...`

2. **Aumente o intervalo de polling** (se muito lento):

   ```json
   "CHOKIDAR_INTERVAL": "200"  // 200ms em vez de 100ms
   ```

3. **Verifique se os arquivos estão sendo salvos**:
   - VS Code pode não salvar automaticamente. Use Ctrl+S / Cmd+S

### WebSocket não conecta

1. **Verifique o port forwarding**:
   - No VS Code, vá em "Ports" (aba lateral)
   - Verifique se a porta 5173 está forwardada
   - Clique com botão direito → "Open in Browser"

2. **Verifique o firewall**:
   - Alguns firewalls bloqueiam WebSockets
   - Tente desabilitar temporariamente para testar

3. **Verifique a configuração do HMR**:
   ```bash
   # No terminal do container
   echo $VITE_HMR_CLIENT_HOST  # deve ser "localhost"
   ```

### Performance lenta

1. **Reduza arquivos monitorados**:
   - Verifique se `watch.ignored` está configurado corretamente
   - Adicione mais pastas à lista de ignorados se necessário

2. **Aumente o intervalo de polling**:

   ```json
   "CHOKIDAR_INTERVAL": "200"  // Mais lento, mas menos CPU
   ```

3. **Use volumes nomeados** (já configurado):
   - `node_modules` está em volume nomeado (melhor performance)

## ✅ Checklist de Verificação

Antes de começar a desenvolver, verifique:

- [ ] DevContainer está rodando
- [ ] Port forwarding está ativo (porta 5173)
- [ ] Servidor Vite está rodando (`pnpm status`)
- [ ] Variáveis de ambiente estão corretas (`echo $CHOKIDAR_USEPOLLING`)
- [ ] Navegador está conectado (verifique console do navegador)
- [ ] WebSocket está conectado (verifique Network → WS no DevTools)

## 📚 Referências

- [VS Code Dev Containers](https://code.visualstudio.com/docs/devcontainers/containers)
- [Vite HMR Guide](https://vitejs.dev/guide/api-hmr.html)
- [Chokidar File Watcher](https://github.com/paulmillr/chokidar)

## 💡 Dicas

1. **Use o terminal integrado do VS Code**: É mais fácil ver os logs
2. **Monitore os logs**: `tail -f .devcontainer/logs/playground.log`
3. **Use o painel "Ports"**: Facilita verificar o port forwarding
4. **Salve arquivos manualmente**: Não confie apenas no auto-save
5. **Reinicie se necessário**: `pnpm restart` reinicia todos os serviços
