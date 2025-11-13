# 🐳 Dev Container - Torq Design System

Este diretório contém a configuração para trabalhar remotamente dentro de um container Docker, sem precisar instalar Node.js, pnpm ou outras dependências localmente.

## 📋 Requisitos

- Docker instalado e rodando
- IntelliJ IDEA (2022.3+) ou VS Code/Cursor com extensão Dev Containers
- Conexão com a internet (para baixar a imagem Docker)
- Git configurado (opcional, para fazer push)

## 🚀 Como Usar

### ⚠️ Importante

**Antes de usar o Dev Container, pare o docker-compose atual se estiver rodando:**

```bash
docker-compose down
```

Isso evita conflitos de portas (5173 e 6006).

### IntelliJ IDEA

1. Abra o IntelliJ IDEA
2. Na tela de boas-vindas, clique em **"Remote Development"** ou **"More" → "Remote Development"**
3. Selecione **"Create Dev Container"**
4. Escolha a pasta do projeto (deve ter o arquivo `.devcontainer/devcontainer.json`)
5. O IntelliJ detectará automaticamente o `devcontainer.json`
6. Clique em **"Build Container and Continue"**
7. Aguarde o container ser criado e os serviços iniciarem
8. O projeto abrirá dentro do container

### VS Code / Cursor

1. Abra o VS Code ou Cursor
2. Certifique-se de ter a extensão **"Dev Containers"** instalada
3. Abra a pasta do projeto
4. Pressione `F1` ou `Ctrl+Shift+P` (Windows/Linux) / `Cmd+Shift+P` (Mac)
5. Digite **"Dev Containers: Reopen in Container"**
6. Selecione a opção
7. Aguarde o container ser criado e os serviços iniciarem
8. O projeto abrirá dentro do container

## 🔄 Como Funciona

### 1. Criação do Container

Quando você abre o projeto no Dev Container:

1. O IDE detecta o arquivo `.devcontainer/devcontainer.json`
2. Usa o Dockerfile (`.devcontainer/Dockerfile`) para criar a imagem
3. Cria um container com o ambiente completo (Node.js 22, pnpm 10.20.0)
4. Monta o código do projeto como volume no container

### 2. Setup Automático

Após criar o container, o `postCreateCommand` executa o script `setup-dev.sh` que faz o setup completo automaticamente:

1. **Verifica pnpm**: Verifica se o pnpm está instalado corretamente
2. **Configura permissões**: Configura permissões de execução dos scripts
3. **Instala dependências**: `pnpm install` (com fallback se necessário)
4. **Limpa cache**: Remove cache do Vite (se existir)
5. **Builda packages**: Compila `@torq/tokens` e `@torq/ds`
6. **Gera safelist**: Gera a safelist do Tailwind automaticamente

**O setup é totalmente automático!** Você não precisa fazer nada manualmente. Após o container ser criado:

1. ✅ O ambiente será configurado automaticamente
2. ✅ Os serviços (Playground e Storybook) serão iniciados automaticamente
3. ✅ As portas serão forwardadas automaticamente
4. ✅ Você pode acessar os serviços imediatamente

**Nota**: Os serviços são iniciados automaticamente pelo `postStartCommand` após o setup completar.

**Nota**: Se precisar refazer o setup manualmente:

```bash
.devcontainer/setup-dev.sh
```

### 2.1. Configuração Git (Opcional)

O Dev Container configura Git automaticamente durante o setup. Para fazer push, você precisa configurar autenticação:

**Opção mais simples**: Use SSH (se já tem SSH configurado no seu computador, funciona automaticamente!)

```bash
# Configurar remote SSH
git remote set-url origin git@gitlab.com:unati/torqvueapp.git

# Fazer push
git push origin torqapp
```

**Veja mais detalhes em**:
- [GIT_RAPIDO.md](./GIT_RAPIDO.md) - ⚡ Guia rápido (3 passos, 5 minutos)
- [SSH_SETUP.md](./SSH_SETUP.md) - 🔑 Guia completo para configurar SSH (recomendado)
- [CONFIGURAR_GIT.md](./CONFIGURAR_GIT.md) - 📚 Guia completo de Git
- [SSH_SEGURANCA.md](./SSH_SEGURANCA.md) - 🔒 Por que não guardar chaves no repositório

### 3. Hot Reload Automático

O hot reload funciona automaticamente porque:

- **Volumes sincronizados**: Seus arquivos locais são sincronizados com o container
- **Polling habilitado**: `CHOKIDAR_USEPOLLING=1` detecta mudanças em volumes
- **Watch mode ativo**: Todos os serviços rodam em modo watch
- **HMR configurado**: Hot Module Replacement do Vite funciona no container

### 4. Trabalho Remoto

Agora você trabalha remotamente no container:

- **Editar arquivos**: Edite normalmente no seu IDE
- **Ver mudanças**: Mudanças aparecem automaticamente no navegador
- **Terminal**: Terminal integrado executa dentro do container
- **Comandos**: Todos os comandos (`pnpm`, `node`, etc.) rodam no container
- **Sem instalações locais**: Não precisa de Node.js ou pnpm na sua máquina

## 🌐 Acessando as Aplicações

**Os serviços são iniciados automaticamente!** Após o setup completar, os serviços já estarão rodando.

### Serviços Iniciados Automaticamente

- ✅ **Playground**: http://localhost:5173 (inicia automaticamente)
- ✅ **Storybook**: http://localhost:6006 (inicia automaticamente)

As portas são forwardadas automaticamente do container para a sua máquina.

### Iniciar Serviços Manualmente (se necessário)

Se os serviços não iniciarem automaticamente, execute:

```bash
# Iniciar Playground
pnpm dev:playground

# Iniciar Storybook
pnpm dev:docs

# Iniciar tudo em modo watch
pnpm dev:all

# Ou use o script de start
.devcontainer/start-services.sh

# Ou use o script automático
.devcontainer/auto-start-services.sh
```

### Verificar Status dos Serviços

```bash
# Verificar se as portas estão abertas
netstat -tlnp | grep -E ":(5173|6006)"

# Ver logs dos serviços
tail -f .devcontainer/logs/playground.log
tail -f .devcontainer/logs/storybook.log

# Ver processos rodando
ps aux | grep -E "(playground|storybook)"
```

### Gerenciar Serviços (Comandos Simplificados)

```bash
# Iniciar serviços (Playground + Storybook)
pnpm start

# Parar serviços
pnpm stop

# Reiniciar serviços
pnpm restart

# Ver status dos serviços
pnpm status
```

### Parar Serviços (Métodos Alternativos)

```bash
# Parar todos os serviços (recomendado)
pnpm stop
# ou
.devcontainer/stop-services.sh

# Parar manualmente
pkill -f "pnpm.*playground"  # Parar Playground
pkill -f "storybook"          # Parar Storybook

# Parar forçadamente (se necessário)
pkill -9 -f "pnpm.*playground"
pkill -9 -f "storybook"
```

### Reiniciar Serviços (Métodos Alternativos)

```bash
# Reiniciar automaticamente (recomendado)
pnpm restart
# ou
.devcontainer/auto-start-services.sh

# Ou manualmente
pnpm dev:playground  # Reinicia Playground
pnpm dev:docs        # Reinicia Storybook
```

## 📝 Comandos Úteis

### Gerenciamento de Serviços

```bash
# Comandos simplificados (recomendado)
pnpm start    # Iniciar serviços
pnpm stop     # Parar serviços
pnpm restart  # Reiniciar serviços
pnpm status   # Ver status dos serviços

# Scripts diretos (alternativa)
.devcontainer/auto-start-services.sh  # Iniciar
.devcontainer/stop-services.sh         # Parar

# Ver status detalhado
netstat -tlnp | grep -E ":(5173|6006)"
ps aux | grep -E "(playground|storybook)"

# Ver logs dos serviços
tail -f .devcontainer/logs/playground.log
tail -f .devcontainer/logs/storybook.log
```

### Dentro do Container

Você pode usar todos os comandos pnpm normalmente:

```bash
# Instalar dependências (se necessário)
pnpm install

# Rebuildar packages
pnpm build:packages

# Gerar safelist
pnpm safelist

# Rodar testes
pnpm test

# Rodar testes do playground
pnpm --filter @torq/playground test

# Rodar testes do docs
pnpm --filter @torq/docs test

# Lint
pnpm lint

# Format
pnpm format
```

### Vitest

O Vitest está instalado em todos os workspaces. Para usar:

```bash
# Rodar testes em todos os workspaces
pnpm test

# Rodar testes no playground
pnpm --filter @torq/playground test

# Rodar testes no docs
pnpm --filter @torq/docs test

# Rodar testes em modo watch
pnpm test:watch

# Rodar testes com UI
pnpm --filter @torq/docs test:ui
```

**Nota**: Se você ver o aviso "Vitest not found", significa que as dependências ainda não foram instaladas. Execute:

```bash
pnpm install
```

### Fora do Container

Para gerenciar o container:

```bash
# Ver containers rodando
docker ps

# Ver logs do container
docker logs <container-id>

# Parar o container
docker stop <container-id>

# Remover o container
docker rm <container-id>

# Rebuildar a imagem
docker-compose build
```

## 🔧 Configuração

### Arquivos de Configuração

- **`.devcontainer/devcontainer.json`**: Configuração principal do Dev Container
- **`.devcontainer/setup-dev.sh`**: Script de setup automático
- **`.devcontainer/prepare-volumes.sh`**: Script para preparar volumes Docker
- **`.devcontainer/manage-volumes.sh`**: Script para gerenciar volumes Docker

### 📦 Sistema de Volumes Docker

O Dev Container usa **volumes Docker nomeados** para armazenar `node_modules`. Isso oferece várias vantagens:

#### Por que usar volumes Docker?

1. **Persistência**: As dependências persistem entre execuções do container
2. **Performance**: Melhor performance (não sincroniza com o host)
3. **Isolamento**: `node_modules` não poluem seu sistema de arquivos local
4. **IDE**: A IDE acessa os módulos via Dev Container de forma transparente
5. **Velocidade**: Não precisa reinstalar dependências toda vez

#### Como funciona?

- **Código fonte**: Montado como bind mount (você edita normalmente)
- **node_modules**: Armazenados em volumes Docker nomeados (isolados e persistentes)

Os seguintes volumes são criados automaticamente:

- `torq-dev-node_modules` - Dependências da raiz
- `torq-dev-ds-node_modules` - Dependências do @torq/ds
- `torq-dev-tokens-node_modules` - Dependências do @torq/tokens
- `torq-dev-playground-node_modules` - Dependências do playground
- `torq-dev-docs-node_modules` - Dependências do docs

#### Gerenciando Volumes

Para listar volumes:

```bash
.devcontainer/manage-volumes.sh list
```

Para limpar volumes (remove todos os node_modules):

```bash
.devcontainer/manage-volumes.sh clean
```

**Nota**: Limpar volumes remove todas as dependências. Você precisará executar `pnpm install` novamente após limpar.

### Variáveis de Ambiente

As seguintes variáveis de ambiente são configuradas automaticamente:

- `CHOKIDAR_USEPOLLING=1`: Habilita polling para detectar mudanças em volumes
- `CHOKIDAR_INTERVAL=100`: Intervalo de polling em ms
- `PNPM_IGNORE_SYMLINKS=1`: Evita avisos de symlinks
- `NODE_ENV=development`: Modo de desenvolvimento
- `VITE_HOST=0.0.0.0`: Permite acesso externo ao Vite
- `VITE_FORCE_OPTIMIZE=1`: Força re-otimização do Vite

### Portas

As seguintes portas são forwardadas:

- `5173`: Playground (Vite dev server)
- `6006`: Storybook (opcional, se quiser rodar)

## 🐛 Troubleshooting

### Container não inicia

1. Verifique se o Docker está rodando:
   ```bash
   docker ps
   ```

2. Verifique se as portas 5173 e 6006 estão livres:
   ```bash
   # Windows PowerShell
   netstat -ano | findstr :5173

   # Linux/Mac
   lsof -i :5173
   ```

3. Pare o docker-compose se estiver rodando:
   ```bash
   docker-compose down
   ```

### Hot reload não funciona

1. Verifique se `CHOKIDAR_USEPOLLING=1` está configurado (já está no devcontainer.json)
2. Verifique se os serviços estão rodando em modo watch
3. Tente recarregar a página no navegador (F5)
4. Limpe o cache do Vite:
   ```bash
   rm -rf apps/playground/node_modules/.vite
   ```

### Mudanças não aparecem

1. Verifique se os serviços estão rodando:
   ```bash
   ps aux | grep pnpm
   ```

2. Verifique os logs dos serviços no terminal
3. Tente rebuildar os packages:
   ```bash
   pnpm build:packages
   ```

4. Gere a safelist novamente:
   ```bash
   pnpm safelist
   ```

### Erro de permissões

Se houver erros de permissões:

1. Verifique se o container tem permissões corretas
2. Tente rebuildar a imagem:
   ```bash
   docker-compose build --no-cache
   ```

### Dependências não instaladas

1. Reinstale as dependências:
   ```bash
   pnpm install
   ```

2. Verifique se os volumes Docker estão corretos:
   ```bash
   .devcontainer/manage-volumes.sh list
   ```

3. Se necessário, limpe e recrie os volumes:
   ```bash
   .devcontainer/manage-volumes.sh clean
   pnpm install
   ```

4. Limpe o cache do pnpm (se necessário):
   ```bash
   pnpm store prune
   ```

### Problemas com volumes Docker

Se você tiver problemas com volumes:

1. **Verificar volumes**:
   ```bash
   .devcontainer/manage-volumes.sh list
   ```

2. **Limpar volumes** (remove todos os node_modules):
   ```bash
   .devcontainer/manage-volumes.sh clean
   ```

3. **Reinstalar dependências**:
   ```bash
   pnpm install
   ```

4. **Rebuildar container** (último recurso):
   - No VS Code/Cursor: `F1` → `Dev Containers: Rebuild Container`

## 💡 Dicas

### Performance

- **Volumes nomeados**: `node_modules` são armazenados em volumes Docker nomeados
  - ✅ Persistem entre execuções (não precisa reinstalar)
  - ✅ Melhor performance (não sincronizam com o host)
  - ✅ Isolados do sistema de arquivos local
  - ✅ Acessíveis pela IDE via Dev Container
- **Cache do Docker**: A imagem Docker é cacheada, rebuilds são rápidos
- **Hot reload**: Funciona bem com polling configurado
- **Instalação rápida**: Primeira instalação pode levar alguns minutos, mas depois é instantâneo (usa cache)

### Desenvolvimento

- **Terminal integrado**: Use o terminal integrado do IDE para rodar comandos
- **Debug**: Configure debug diretamente no IDE, funciona no container
- **Git**: Git funciona normalmente dentro do container
- **Extensões**: Extensões do VS Code funcionam no container (configuradas automaticamente)

### Workflow

1. **Abrir projeto**: Abra no Dev Container
2. **Aguardar setup**: Aguarde o setup automático completar
3. **Trabalhar**: Edite arquivos normalmente
4. **Ver mudanças**: Mudanças aparecem automaticamente
5. **Fechar**: Feche o IDE, o container para automaticamente (ou configure para manter rodando)

## 📚 Documentação Adicional

- [Documentação do Dev Containers (VS Code)](https://code.visualstudio.com/docs/devcontainers/containers)
- [Documentação do Remote Development (IntelliJ)](https://www.jetbrains.com/help/idea/remote-development-starting-page.html)
- [Documentação do Docker](https://docs.docker.com/)
- [Guia de Desenvolvimento](../DESENVOLVIMENTO.md)

## ✅ Vantagens

- **Sem instalações locais**: Não precisa instalar Node.js, pnpm ou dependências
- **Ambiente consistente**: Mesmo ambiente para todos os desenvolvedores
- **Isolamento**: Não afeta outras instalações na sua máquina
- **Fácil setup**: Setup automático, apenas abrir no Dev Container
- **Hot reload**: Funciona automaticamente
- **Compatível**: Funciona tanto no IntelliJ IDEA quanto no VS Code/Cursor
- **Volumes Docker**: `node_modules` em volumes persistentes
  - ✅ Dependências persistem entre execuções
  - ✅ Melhor performance (não sincroniza com host)
  - ✅ Não polui seu sistema de arquivos local
  - ✅ IDE acessa módulos de forma transparente

## 🎯 Próximos Passos

1. Abra o projeto no Dev Container
2. Aguarde o setup automático
3. Acesse http://localhost:5173 no navegador
4. Comece a desenvolver!

---

**Nota**: Esta configuração é isolada e não modifica os arquivos existentes (`docker-compose.yml`, `docker/Dockerfile.dev`, etc.). Você pode usar tanto o Dev Container quanto o docker-compose, mas não ao mesmo tempo (conflito de portas).

