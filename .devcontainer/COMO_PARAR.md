# 🛑 Como Parar o Projeto

Este documento explica como parar os serviços (Playground e Storybook) que estão rodando no Dev Container.

## 🎯 Método Recomendado (Mais Simples)

### Parar Todos os Serviços

```bash
pnpm stop
```

Este comando:
- ✅ Para o Playground (porta 5173)
- ✅ Para o Storybook (porta 6006)
- ✅ Verifica se os serviços foram parados
- ✅ Força parada se necessário
- ✅ Limpa arquivos PID

**Alternativa**: Você também pode usar o script diretamente:
```bash
.devcontainer/stop-services.sh
```

## 🔧 Métodos Alternativos

### Parar Manualmente

#### Parar Playground

```bash
# Método 1: Usar pkill
pkill -f "pnpm.*playground"

# Método 2: Usar lsof (se disponível)
lsof -ti:5173 | xargs kill -9

# Método 3: Parar processo Vite diretamente
pkill -f "vite.*5173"
```

#### Parar Storybook

```bash
# Método 1: Usar pkill
pkill -f "storybook"

# Método 2: Usar lsof (se disponível)
lsof -ti:6006 | xargs kill -9
```

#### Parar Todos os Serviços

```bash
# Parar Playground e Storybook
pkill -f "pnpm.*playground"
pkill -f "storybook"

# Ou parar forçadamente
pkill -9 -f "pnpm.*playground"
pkill -9 -f "storybook"
```

### Parar por Porta

```bash
# Parar processo na porta 5173 (Playground)
lsof -ti:5173 | xargs kill -9

# Parar processo na porta 6006 (Storybook)
lsof -ti:6006 | xargs kill -9

# Ou usar netstat/ss
kill -9 $(netstat -tlnp | grep :5173 | awk '{print $7}' | cut -d'/' -f1)
kill -9 $(netstat -tlnp | grep :6006 | awk '{print $7}' | cut -d'/' -f1)
```

### Parar por PID

Se você souber o PID do processo:

```bash
# Ver processos rodando
ps aux | grep -E "(playground|storybook)"

# Parar usando PID
kill <PID>

# Parar forçadamente
kill -9 <PID>
```

## 📊 Verificar Status

### Verificar se os Serviços Estão Rodando

```bash
# Verificar portas
netstat -tlnp | grep -E ":(5173|6006)"
ss -tlnp | grep -E ":(5173|6006)"

# Ver processos
ps aux | grep -E "(playground|storybook|vite)"
```

### Verificar PIDs Salvos

```bash
# Ver PID do Playground
cat .devcontainer/logs/playground.pid

# Ver PID do Storybook
cat .devcontainer/logs/storybook.pid
```

## 🔄 Reiniciar Serviços

Após parar os serviços, você pode reiniciá-los:

```bash
# Reiniciar automaticamente (recomendado)
pnpm restart

# Ou usar o script diretamente
.devcontainer/auto-start-services.sh

# Reiniciar manualmente
pnpm dev:playground  # Playground
pnpm dev:docs        # Storybook
pnpm dev:all         # Todos os serviços
```

## 🐛 Troubleshooting

### Serviço não para

Se o serviço não parar usando o método normal:

1. **Forçar parada**:
   ```bash
   pkill -9 -f "pnpm.*playground"
   pkill -9 -f "storybook"
   ```

2. **Usar lsof**:
   ```bash
   lsof -ti:5173 | xargs kill -9
   lsof -ti:6006 | xargs kill -9
   ```

3. **Verificar processos**:
   ```bash
   ps aux | grep -E "(playground|storybook)"
   ```

4. **Parar manualmente pelo PID**:
   ```bash
   kill -9 <PID>
   ```

### Porta ainda está em uso

Se a porta ainda estiver em uso após parar o serviço:

1. **Verificar qual processo está usando a porta**:
   ```bash
   lsof -i:5173
   lsof -i:6006
   ```

2. **Parar o processo**:
   ```bash
   kill -9 <PID>
   ```

3. **Aguardar alguns segundos**:
   ```bash
   sleep 3
   netstat -tlnp | grep -E ":(5173|6006)"
   ```

### Serviços reiniciam automaticamente

Se os serviços reiniciarem automaticamente após parar:

1. **Verificar postStartCommand**:
   - O `postStartCommand` no `devcontainer.json` pode estar reiniciando os serviços
   - Comente ou remova o `postStartCommand` se não quiser início automático

2. **Parar o container**:
   ```bash
   # No VS Code/Cursor: F1 → "Dev Containers: Stop Container"
   ```

## 💡 Dicas

### Parar Rapidamente

```bash
# Criar alias para parar serviços
alias stop-dev=".devcontainer/stop-services.sh"

# Usar
stop-dev
```

### Parar e Limpar

```bash
# Parar serviços e limpar logs
.devcontainer/stop-services.sh
rm -rf .devcontainer/logs/*.log
rm -rf .devcontainer/logs/*.pid
```

### Verificar Antes de Parar

```bash
# Ver quais serviços estão rodando
netstat -tlnp | grep -E ":(5173|6006)"

# Parar apenas os serviços rodando
if netstat -tlnp | grep -q ":5173"; then
  .devcontainer/stop-services.sh
fi
```

## ✅ Resumo

**Método Recomendado (Mais Simples)**:
```bash
pnpm stop     # Parar serviços
pnpm start    # Iniciar serviços
pnpm restart  # Reiniciar serviços
pnpm status   # Ver status
```

**Método Alternativo (Scripts Diretos)**:
```bash
.devcontainer/stop-services.sh
.devcontainer/auto-start-services.sh
```

**Métodos Alternativos**:
```bash
# Parar Playground
pkill -f "pnpm.*playground"

# Parar Storybook
pkill -f "storybook"

# Parar forçadamente
pkill -9 -f "pnpm.*playground"
pkill -9 -f "storybook"
```

**Verificar Status**:
```bash
netstat -tlnp | grep -E ":(5173|6006)"
ps aux | grep -E "(playground|storybook)"
```

**Reiniciar**:
```bash
.devcontainer/auto-start-services.sh
pnpm dev:playground
pnpm dev:docs
```

