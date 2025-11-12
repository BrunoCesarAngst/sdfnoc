# 🚀 Início Automático de Serviços

Este documento explica como os serviços (Playground e Storybook) são iniciados automaticamente quando o Dev Container é criado.

## 📋 Como Funciona

### 1. Setup Automático (`postCreateCommand`)

Quando o Dev Container é criado, o `postCreateCommand` executa o script `setup-dev.sh` que:

1. ✅ Instala dependências
2. ✅ Builda packages
3. ✅ Gera safelist
4. ✅ Prepara o ambiente

### 2. Início Automático de Serviços (`postStartCommand`)

Após o setup completar, o `postStartCommand` executa o script `auto-start-services.sh` que:

1. ✅ Verifica se os packages foram buildados
2. ✅ Inicia o Playground em background (porta 5173)
3. ✅ Inicia o Storybook em background (porta 6006)
4. ✅ Salva logs em `.devcontainer/logs/`
5. ✅ Verifica se os serviços iniciaram corretamente

### 3. Fluxo Completo

```
┌─────────────────────────────────────────────────────────┐
│            Dev Container Criado                         │
└─────────────────────┬───────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────┐
│     postCreateCommand (setup-dev.sh)                    │
│     • Instala dependências                              │
│     • Builda packages                                   │
│     • Gera safelist                                     │
└─────────────────────┬───────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────┐
│     postStartCommand (auto-start-services.sh)           │
│     • Aguarda setup completar                           │
│     • Inicia Playground em background                   │
│     • Inicia Storybook em background                    │
└─────────────────────┬───────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────┐
│            Serviços Rodando                             │
│     • Playground: http://localhost:5173                 │
│     • Storybook: http://localhost:6006                  │
└─────────────────────────────────────────────────────────┘
```

## 🎯 Configuração

### Arquivos Envolvidos

- **`.devcontainer/devcontainer.json`**: Configuração do Dev Container
  - `postCreateCommand`: Executa setup
  - `postStartCommand`: Executa início automático de serviços

- **`.devcontainer/setup-dev.sh`**: Script de setup
  - Instala dependências
  - Builda packages
  - Prepara ambiente

- **`.devcontainer/auto-start-services.sh`**: Script de início automático
  - Inicia Playground em background
  - Inicia Storybook em background
  - Gerencia logs

## 📊 Logs dos Serviços

Os logs dos serviços são salvos em `.devcontainer/logs/`:

- `playground.log` - Logs do Playground
- `storybook.log` - Logs do Storybook
- `playground.pid` - PID do processo do Playground
- `storybook.pid` - PID do processo do Storybook

### Ver Logs

```bash
# Ver logs do Playground
tail -f .devcontainer/logs/playground.log

# Ver logs do Storybook
tail -f .devcontainer/logs/storybook.log

# Ver todos os logs
tail -f .devcontainer/logs/*.log
```

## 🛠️ Gerenciamento de Serviços

### Verificar Status

```bash
# Verificar se as portas estão abertas
netstat -tlnp | grep -E ":(5173|6006)"

# Ver processos rodando
ps aux | grep -E "(playground|storybook)"

# Verificar PIDs salvos
cat .devcontainer/logs/playground.pid
cat .devcontainer/logs/storybook.pid
```

### Parar Serviços

```bash
# Parar todos os serviços (recomendado)
.devcontainer/stop-services.sh

# Parar manualmente
pkill -f "pnpm.*playground"  # Parar Playground
pkill -f "storybook"          # Parar Storybook

# Parar forçadamente (se necessário)
pkill -9 -f "pnpm.*playground"
pkill -9 -f "storybook"
```

### Reiniciar Serviços

```bash
# Reiniciar automaticamente (recomendado)
pnpm restart

# Ou usar o script diretamente
.devcontainer/auto-start-services.sh

# Ou usar os comandos pnpm
pnpm dev:playground
pnpm dev:docs
```

## 🐛 Troubleshooting

### Serviços não iniciam automaticamente

1. **Verificar se o setup foi completado**:
   ```bash
   ls -la packages/tokens/dist
   ls -la packages/ds/dist
   ```

2. **Verificar logs do auto-start**:
   ```bash
   # Os logs estão em .devcontainer/logs/
   tail -f .devcontainer/logs/playground.log
   tail -f .devcontainer/logs/storybook.log
   ```

3. **Iniciar manualmente**:
   ```bash
   .devcontainer/auto-start-services.sh
   ```

### Serviços não aparecem após iniciar

1. **Aguardar alguns segundos**: Os serviços podem levar alguns segundos para iniciar

2. **Verificar portas**:
   ```bash
   netstat -tlnp | grep -E ":(5173|6006)"
   ```

3. **Verificar processos**:
   ```bash
   ps aux | grep -E "(playground|storybook)"
   ```

### Erro ao iniciar serviços

1. **Verificar se os packages foram buildados**:
   ```bash
   pnpm build:packages
   ```

2. **Verificar dependências**:
   ```bash
   pnpm install
   ```

3. **Verificar logs de erro**:
   ```bash
   tail -f .devcontainer/logs/playground.log
   tail -f .devcontainer/logs/storybook.log
   ```

## 💡 Dicas

### Performance

- Os serviços são iniciados em background para não bloquear o container
- Os logs são salvos em arquivos para não poluir o terminal
- Os PIDs são salvos para facilitar o gerenciamento

### Desenvolvimento

- Os serviços são reiniciados automaticamente quando o container é reiniciado
- Os logs são mantidos entre execuções (útil para debugging)
- Os serviços podem ser parados e reiniciados manualmente quando necessário

### Logs

- Os logs são rotativos (não crescem indefinidamente)
- Os logs são salvos em `.devcontainer/logs/` (ignorados pelo Git)
- Os logs podem ser visualizados em tempo real usando `tail -f`

## ✅ Resumo

**Vantagens do início automático**:

1. ✅ **Automático**: Serviços iniciam automaticamente após setup
2. ✅ **Background**: Serviços rodam em background (não bloqueiam)
3. ✅ **Logs**: Logs são salvos em arquivos (fácil debugging)
4. ✅ **Persistente**: Serviços são reiniciados quando o container reinicia
5. ✅ **Gerenciável**: Serviços podem ser parados e reiniciados manualmente

**Como usar**:

1. Abra o projeto no Dev Container
2. Aguarde o setup completar
3. Os serviços serão iniciados automaticamente
4. Acesse http://localhost:5173 e http://localhost:6006

