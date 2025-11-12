# 🐛 Troubleshooting - Dev Container

## Problema: Container não permanece em execução

### Sintoma
O container é criado, mas para imediatamente com erro:
```
Error: container is not running
```

### Solução

1. **Remover container antigo:**
   ```bash
   docker ps -a
   docker rm <container-id>
   ```

2. **Rebuildar a imagem:**
   - No VS Code/Cursor: `F1` → `Dev Containers: Rebuild Container`
   - Ou manualmente:
     ```bash
     docker build -t devcontainer-image -f .devcontainer/Dockerfile .
     ```

3. **Verificar se o Dockerfile está correto:**
   - O Dockerfile deve ter `CMD ["sleep", "infinity"]` no final
   - Verifique se o arquivo `.devcontainer/Dockerfile` existe

4. **Verificar logs:**
   ```bash
   docker logs <container-id>
   ```

### Causa Comum

O problema geralmente ocorre quando:
- O `postCreateCommand` está executando um comando que termina
- O `overrideCommand` está configurado incorretamente
- O Dockerfile não tem um CMD que mantém o container rodando

### Solução Definitiva

O Dockerfile do Dev Container (`.devcontainer/Dockerfile`) deve ter:
```dockerfile
CMD ["sleep", "infinity"]
```

E o `devcontainer.json` não deve ter `overrideCommand: false` se isso estiver causando problemas.

## Problema: Vitest not found

### Sintoma
Aviso do Vitest:
```
Vitest not found in "playground" folder. Please run `npm i --save-dev vitest` to install Vitest.
Vitest not found in "docs" folder. Please run `npm i --save-dev vitest` to install Vitest.
```

### Solução

1. **Instalar dependências:**
   ```bash
   pnpm install
   ```

2. **Verificar se o Vitest está instalado:**
   ```bash
   # Verificar se o Vitest está disponível
   pnpm --filter @torq/playground list vitest
   pnpm --filter @torq/docs list vitest
   ```

3. **Se o Vitest não estiver instalado, instalar manualmente:**
   ```bash
   # Instalar Vitest no playground
   pnpm --filter @torq/playground add -D vitest

   # Instalar Vitest no docs
   pnpm --filter @torq/docs add -D vitest
   ```

4. **Recarregar a janela do VS Code/Cursor:**
   - Pressione `F1` ou `Ctrl+Shift+P` (Windows/Linux) / `Cmd+Shift+P` (Mac)
   - Digite **"Developer: Reload Window"**
   - Selecione a opção

### Causa Comum

O problema geralmente ocorre quando:
- As dependências não foram instaladas ainda no container
- O `postCreateCommand` ainda está executando
- O Vitest não está disponível nos node_modules do workspace

### Solução Definitiva

O `postCreateCommand` instala as dependências automaticamente, mas pode levar algum tempo. Se você ver o aviso, aguarde alguns minutos e depois recarregue a janela do VS Code/Cursor.

Se o problema persistir, execute manualmente:
```bash
pnpm install
```

## Problema: Scripts não executam

### Sintoma
Os scripts `setup-dev.sh` ou `start-services.sh` não executam.

### Solução

1. **Verificar permissões:**
   ```bash
   chmod +x .devcontainer/setup-dev.sh
   chmod +x .devcontainer/start-services.sh
   ```

2. **Executar manualmente:**
   ```bash
   .devcontainer/setup-dev.sh
   .devcontainer/start-services.sh
   ```

## Problema: Portas não forwardam

### Sintoma
Não é possível acessar http://localhost:5173 ou http://localhost:6006.

### Solução

1. **Verificar se as portas estão configuradas:**
   - Verifique `forwardPorts` no `devcontainer.json`
   - Deve ter `[5173, 6006]`

2. **Verificar se os serviços estão rodando:**
   ```bash
   ps aux | grep pnpm
   ```

3. **Reiniciar o container:**
   - No VS Code/Cursor: `F1` → `Dev Containers: Rebuild Container`

## Problema: Hot reload não funciona

### Sintoma
Mudanças nos arquivos não aparecem automaticamente.

### Solução

1. **Verificar variáveis de ambiente:**
   - `CHOKIDAR_USEPOLLING=1` deve estar configurado
   - `CHOKIDAR_INTERVAL=100` deve estar configurado

2. **Verificar se os serviços estão em modo watch:**
   ```bash
   ps aux | grep "pnpm --filter"
   ```

3. **Limpar cache do Vite:**
   ```bash
   rm -rf apps/playground/node_modules/.vite
   rm -rf apps/docs/node_modules/.vite
   ```

## Problema: Dependências não instalam

### Sintoma
Erro ao executar `pnpm install`.

### Solução

1. **Verificar se o pnpm está instalado:**
   ```bash
   pnpm --version
   ```

2. **Reinstalar dependências:**
   ```bash
   pnpm install
   ```

3. **Limpar cache do pnpm:**
   ```bash
   pnpm store prune
   ```

## Problema: Container não inicia

### Sintoma
Erro ao criar o container.

### Solução

1. **Verificar se o Docker está rodando:**
   ```bash
   docker ps
   ```

2. **Verificar se as portas estão livres:**
   ```bash
   # Windows PowerShell
   netstat -ano | findstr :5173

   # Linux/Mac
   lsof -i :5173
   ```

3. **Parar docker-compose se estiver rodando:**
   ```bash
   docker-compose down
   ```

## Contato

Se o problema persistir, verifique:
- Logs do Docker: `docker logs <container-id>`
- Logs do Dev Container: Output do VS Code/Cursor
- Documentação: `.devcontainer/README.md`

