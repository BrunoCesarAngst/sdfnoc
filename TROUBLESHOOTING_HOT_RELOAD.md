# 🔧 Troubleshooting Hot Reload - Guia Rápido

Se o hot reload não está funcionando, siga estes passos:

## 🚨 Problema: Mudanças não aparecem automaticamente

### Passo 1: Verificar se o servidor está rodando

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

### Passo 2: Executar diagnóstico

```bash
# Executar script de diagnóstico
bash scripts/diagnostico-hot-reload.sh
```

Este script verifica:

- ✅ Se o servidor está rodando
- ✅ Variáveis de ambiente
- ✅ Estrutura de arquivos
- ✅ Cache do Vite
- ✅ Logs do servidor

### Passo 3: Verificar variáveis de ambiente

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

### Passo 4: Limpar cache do Vite

```bash
# Limpar cache
pnpm dev:clean

# Ou limpar completamente
rm -rf apps/playground/node_modules/.vite
rm -rf node_modules/.vite

# Reiniciar servidor
pnpm dev:playground
```

### Passo 5: Verificar console do servidor

Quando você salva um arquivo, você deve ver no console do servidor:

```
📝 Mudança detectada no Playground: apps/playground/src/pages/...
```

**Se não aparecer:**

- O file watcher não está funcionando
- Verifique se `CHOKIDAR_USEPOLLING=1` está definido
- Verifique se o arquivo está dentro de `apps/playground/src/`

### Passo 6: Verificar console do navegador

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

### Passo 7: Verificar se o arquivo está sendo assistido

O Vite assiste automaticamente arquivos em:

- `apps/playground/src/**/*.{vue,ts,js,tsx,jsx}`
- `packages/ds/src/**/*.{vue,ts}` (via plugin customizado)

**Arquivos que NÃO são assistidos:**

- Arquivos em `node_modules/`
- Arquivos em `dist/`
- Arquivos em `.git/`

### Passo 8: Teste manual

1. Abra um arquivo `.vue` no playground (ex: `apps/playground/src/pages/NotificationsPage.vue`)
2. Faça uma mudança simples (ex: adicione um comentário)
3. Salve o arquivo (Ctrl+S / Cmd+S)
4. Verifique o console do servidor - deve aparecer: `📝 Mudança detectada...`
5. Verifique o navegador - deve atualizar automaticamente

**Se o console mostra a mudança mas o navegador não atualiza:**

- Problema com HMR/WebSocket
- Verifique console do navegador para erros
- Tente recarregar a página manualmente (F5)

## 🔍 Problemas Comuns

### Problema: "Mudança detectada" aparece mas navegador não atualiza

**Causa:** HMR não está conectado ou há erro no WebSocket

**Solução:**

1. Verifique console do navegador (F12) para erros
2. Verifique Network → WS para conexão WebSocket
3. Recarregue a página (F5)
4. Limpe cache do navegador (Ctrl+Shift+R / Cmd+Shift+R)

### Problema: Nenhuma mensagem "Mudança detectada" aparece

**Causa:** File watcher não está funcionando

**Solução:**

1. Verifique `CHOKIDAR_USEPOLLING=1` está definido
2. Reinicie o servidor
3. Verifique se o arquivo está em `apps/playground/src/`
4. Tente aumentar o intervalo: `CHOKIDAR_INTERVAL=200`

### Problema: Hot reload funciona mas é muito lento

**Causa:** Polling muito frequente ou muitos arquivos sendo assistidos

**Solução:**

1. Aumente o intervalo: `CHOKIDAR_INTERVAL=200` (200ms em vez de 100ms)
2. Verifique se `watch.ignored` está configurado corretamente
3. Limpe cache do Vite

### Problema: Hot reload funciona para alguns arquivos mas não para outros

**Causa:** Arquivos podem estar em locais não assistidos

**Solução:**

1. Verifique se o arquivo está em `apps/playground/src/`
2. Arquivos do DS precisam estar em `packages/ds/src/`
3. Verifique console do servidor para ver quais arquivos são detectados

### Problema: Em devcontainer, hot reload não funciona

**Causa:** Configuração de port forwarding ou HMR incorreta

**Solução:**

1. Verifique se o port forwarding está ativo (aba "Ports" no VS Code)
2. Verifique variáveis de ambiente no `devcontainer.json`
3. Recrie o container: `Dev Containers: Rebuild Container`
4. Verifique se `VITE_HMR_CLIENT_HOST` está definido corretamente

## 🛠️ Comandos Úteis

```bash
# Verificar status dos serviços
pnpm status

# Limpar cache e reiniciar
pnpm dev:clean && pnpm dev:playground

# Ver logs do servidor (se rodando em background)
tail -f .devcontainer/logs/playground.log

# Verificar processos do Vite
ps aux | grep vite

# Matar processo do Vite (se travado)
pkill -f vite
```

## 📝 Checklist Rápido

Antes de reportar um problema, verifique:

- [ ] Servidor está rodando (`pnpm status`)
- [ ] Variáveis de ambiente estão definidas (`echo $CHOKIDAR_USEPOLLING`)
- [ ] Console do servidor mostra "Mudança detectada" quando salva arquivo
- [ ] Console do navegador mostra `[HMR] connected`
- [ ] WebSocket está conectado (Network → WS no DevTools)
- [ ] Cache foi limpo (`pnpm dev:clean`)
- [ ] Servidor foi reiniciado após mudanças

## 🆘 Ainda não funciona?

1. Execute o diagnóstico completo:

   ```bash
   bash scripts/diagnostico-hot-reload.sh
   ```

2. Verifique os logs:

   ```bash
   tail -f .devcontainer/logs/playground.log
   ```

3. Tente recarregar completamente:

   ```bash
   pnpm stop
   pnpm dev:clean
   pnpm start
   ```

4. Se estiver em devcontainer, recrie o container:
   - VS Code: `Dev Containers: Rebuild Container`
