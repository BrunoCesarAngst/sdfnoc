# 🔧 Solução para Erro 504 (Outdated Request)

## O que é o erro 504?

O erro `504 (Outdated Request)` acontece quando:

- O servidor Vite está reiniciando
- O navegador tenta fazer uma requisição enquanto o servidor está reiniciando
- A requisição fica "desatualizada" porque o servidor mudou de estado

## ✅ Correções Aplicadas

### 1. Timeout no HMR

```typescript
hmr: {
  timeout: 30000, // 30 segundos - evita requisições expiradas
}
```

### 2. Aguardar escrita completa do arquivo

```typescript
watch: {
  awaitWriteFinish: {
    stabilityThreshold: 100, // aguarda 100ms de estabilidade
    pollInterval: 50,        // verifica a cada 50ms
  },
}
```

Isso evita que o servidor reinicie múltiplas vezes quando você salva um arquivo.

### 3. Ignorar vite.config.ts no watch

O Vite já monitora mudanças no `vite.config.ts` internamente, então não precisamos assistir explicitamente (isso causava loops de reinicialização).

## 🚀 Como Resolver Agora

### Passo 1: Recarregar a página no navegador

**Opção A - Recarregamento completo (recomendado):**

- Pressione `Ctrl+Shift+R` (Windows/Linux) ou `Cmd+Shift+R` (Mac)
- Isso força um recarregamento completo, ignorando cache

**Opção B - Recarregamento normal:**

- Pressione `F5` ou `Ctrl+R` (Windows/Linux) ou `Cmd+R` (Mac)

### Passo 2: Verificar se o servidor está estável

No console do servidor, você deve ver:

```
🔍 Watch Debug: Assistindo pasta do Playground: ...
```

E quando salvar um arquivo:

```
📝 Mudança detectada no Playground: apps/playground/src/pages/...
```

**Se o servidor estiver reiniciando constantemente:**

1. Pare o servidor (Ctrl+C)
2. Limpe o cache: `rm -rf apps/playground/node_modules/.vite`
3. Reinicie: `pnpm dev:playground`

### Passo 3: Verificar console do navegador

Abra o DevTools (F12) e verifique:

1. **Console tab**: Não deve ter erros 504
2. **Network tab → WS**: Deve ter uma conexão WebSocket ativa
3. **Network tab**: Requisições devem ter status 200, não 504

## 🔍 Se o problema persistir

### Verificar se o servidor está rodando na porta correta

```bash
# Verificar qual porta está sendo usada
pnpm status

# Ou manualmente
netstat -tlnp | grep 5173
```

**Importante**: O servidor pode estar rodando na porta 5174 se 5173 estiver ocupada (porque `strictPort: false`).

### Verificar variáveis de ambiente

```bash
echo $CHOKIDAR_USEPOLLING  # deve ser "1"
echo $CHOKIDAR_INTERVAL    # deve ser "100" ou não definido
```

### Limpar tudo e reiniciar

```bash
# 1. Parar o servidor
pkill -f vite

# 2. Limpar cache
rm -rf apps/playground/node_modules/.vite
rm -rf node_modules/.vite

# 3. Reiniciar
cd apps/playground
pnpm dev
```

## 📝 Teste de Hot Reload

Após recarregar a página, teste:

1. Abra `apps/playground/src/pages/NotificationsPage.vue`
2. Faça uma mudança simples (ex: mude "oi Sistema" para "Sistema")
3. Salve o arquivo (Ctrl+S / Cmd+S)
4. **Deve aparecer no console do servidor**: `📝 Mudança detectada...`
5. **Navegador deve atualizar automaticamente** (sem recarregar a página)

Se funcionar, o hot reload está OK! 🎉

## ⚠️ Nota sobre Porta

Se você ver que o servidor está rodando na porta **5174** em vez de **5173**, atualize a URL no navegador:

- De: `http://localhost:5173`
- Para: `http://localhost:5174`

Ou configure o port forwarding no VS Code para a porta correta.
