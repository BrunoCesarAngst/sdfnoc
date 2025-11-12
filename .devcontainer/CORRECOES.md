# 🔧 Correções no Dev Container

Este documento explica todas as correções feitas na configuração do Dev Container para garantir que funcione corretamente em modo remoto.

## 📋 Problemas Identificados e Corrigidos

### 1. ✅ Dockerfile Incompleto

**Problema**: Faltavam ferramentas necessárias para desenvolvimento e troubleshooting.

**Correção**: Adicionadas as seguintes ferramentas:
- `procps` - Para comandos `ps`, `top`, etc.
- `net-tools` - Para comandos `netstat`, `ifconfig`, etc.
- `curl` - Já estava presente, mas garantido

**Arquivo**: `.devcontainer/Dockerfile`

### 2. ✅ PostCreateCommand Incompleto

**Problema**: O `postCreateCommand` só instalava dependências, mas não fazia o build dos packages nem gerava a safelist. O usuário precisava fazer isso manualmente.

**Correção**:
- Agora o `postCreateCommand` chama o script `setup-dev.sh` que faz o setup completo automaticamente
- O script instala dependências, limpa cache, builda packages e gera safelist

**Arquivo**: `.devcontainer/devcontainer.json`

### 3. ✅ Script setup-dev.sh Não Robusto

**Problema**:
- O script usava `set -e` que fazia parar na primeira falha
- Não tinha tratamento de erros adequado
- Não verificava se os comandos foram executados com sucesso

**Correção**:
- Removido `set -e` e usado `set -o pipefail` para melhor controle
- Adicionado tratamento de erros com fallback para `pnpm install`
- Adicionado verificação de sucesso para build de packages
- Melhorada a ordem das etapas (limpar cache antes de buildar)
- Melhorada a saída do script com mensagens mais claras

**Arquivo**: `.devcontainer/setup-dev.sh`

### 4. ✅ Script start-services.sh Não Robusto

**Problema**:
- Similar ao setup-dev.sh, não tinha tratamento de erros adequado
- Não verificava se o npx estava disponível
- Tinha duplicação de código

**Correção**:
- Removido `set -e` e usado `set -o pipefail`
- Adicionada verificação de npx antes de usar concurrently
- Removida duplicação de código
- Melhoradas as mensagens de saída

**Arquivo**: `.devcontainer/start-services.sh`

### 5. ✅ Variáveis de Ambiente Duplicadas

**Problema**: As variáveis de ambiente estavam definidas em `remoteEnv` e `containerEnv`, causando redundância.

**Correção**: Removido `remoteEnv` e mantido apenas `containerEnv` que é mais apropriado para Dev Containers.

**Arquivo**: `.devcontainer/devcontainer.json`

### 6. ✅ Container Parava Após Setup

**Problema**: Não havia garantia de que o container continuaria rodando após o setup.

**Correção**:
- Adicionado `overrideCommand: false` para garantir que o CMD do Dockerfile seja usado
- O Dockerfile já tem `CMD ["sleep", "infinity"]` que mantém o container rodando

**Arquivo**: `.devcontainer/devcontainer.json` e `.devcontainer/Dockerfile`

### 7. ✅ Configuração de Mount Não Otimizada

**Problema**: O mount não tinha configuração de consistência, podendo causar problemas de performance.

**Correção**: Adicionado `consistency=cached` ao mount para melhor performance em volumes montados.

**Arquivo**: `.devcontainer/devcontainer.json`

### 8. ✅ Falta de PostStartCommand

**Problema**: Não havia feedback após o container iniciar.

**Correção**: Adicionado `postStartCommand` que exibe uma mensagem informando que o container está pronto e como iniciar os serviços.

**Arquivo**: `.devcontainer/devcontainer.json`

### 9. ✅ Documentação Desatualizada

**Problema**: O README não refletia as mudanças e ainda mencionava que o setup precisava ser feito manualmente.

**Correção**:
- Atualizado o README para refletir que o setup é automático
- Adicionadas instruções claras sobre como iniciar os serviços
- Atualizada a seção de setup automático

**Arquivo**: `.devcontainer/README.md`

## 🎯 Como Funciona Agora

### 1. Criação do Container

Quando você abre o projeto no Dev Container:

1. O IDE detecta `.devcontainer/devcontainer.json`
2. Usa `.devcontainer/Dockerfile` para criar a imagem
3. Cria o container com Node.js 22 e pnpm 10.20.0
4. Monta o código como volume

### 2. Setup Automático

Após criar o container, o `postCreateCommand` executa automaticamente:

1. ✅ Verifica se pnpm está instalado
2. ✅ Configura permissões dos scripts
3. ✅ Instala dependências (`pnpm install`)
4. ✅ Limpa cache do Vite
5. ✅ Builda packages (`@torq/tokens` e `@torq/ds`)
6. ✅ Gera safelist do Tailwind

**Tudo é automático!** Não precisa fazer nada manualmente.

### 3. Container Pronto

Após o setup, o container está pronto para uso:

- ✅ Todas as dependências instaladas
- ✅ Packages buildados
- ✅ Safelist gerada
- ✅ Container rodando (não para)

### 4. Iniciar Serviços

Para iniciar os serviços, execute no terminal do container:

```bash
# Playground (http://localhost:5173)
pnpm dev:playground

# Storybook (http://localhost:6006)
pnpm dev:docs

# Tudo em modo watch
pnpm dev:all

# Ou use o script
.devcontainer/start-services.sh
```

## 🔍 Variáveis de Ambiente Configuradas

As seguintes variáveis de ambiente são configuradas automaticamente:

- `CHOKIDAR_USEPOLLING=1` - Habilita polling para detectar mudanças em volumes
- `CHOKIDAR_INTERVAL=100` - Intervalo de polling em ms
- `PNPM_IGNORE_SYMLINKS=1` - Evita avisos de symlinks
- `NODE_ENV=development` - Modo de desenvolvimento
- `VITE_HOST=0.0.0.0` - Permite acesso externo ao Vite
- `VITE_FORCE_OPTIMIZE=1` - Força re-otimização do Vite

## 📦 Portas Forwardadas

As seguintes portas são forwardadas automaticamente:

- `5173` - Playground (Vite dev server)
- `6006` - Storybook

## ✅ Checklist de Verificação

Após o container ser criado, verifique:

- [ ] `pnpm --version` funciona
- [ ] `node --version` mostra Node.js 22
- [ ] `packages/tokens/dist` existe
- [ ] `packages/ds/dist` existe
- [ ] `pnpm dev:playground` inicia sem erros
- [ ] Portas 5173 e 6006 estão acessíveis

## 🐛 Troubleshooting

Se algo não funcionar:

1. **Verificar logs do setup**: Veja a saída do `postCreateCommand` no terminal
2. **Reexecutar setup**: Execute `.devcontainer/setup-dev.sh` manualmente
3. **Rebuildar container**: No VS Code/Cursor: `F1` → `Dev Containers: Rebuild Container`
4. **Verificar permissões**: Execute `chmod +x .devcontainer/*.sh`

## 📝 Notas Importantes

- O container não inicia os serviços automaticamente (você precisa executar `pnpm dev:playground` ou `pnpm dev:docs`)
- Isso é intencional para dar controle ao desenvolvedor sobre quando iniciar os serviços
- O hot reload funciona automaticamente quando os serviços estão rodando
- As portas são forwardadas automaticamente, você pode acessar `http://localhost:5173` diretamente

### 10. ✅ Sistema de Volumes Docker para node_modules

**Problema**:
- `node_modules` estava no bind mount (lento, polui sistema de arquivos local)
- Dependências não persistiam entre execuções do container
- Performance ruim em Windows/WSL (sincronização constante)

**Correção**:
- Implementado sistema de volumes Docker nomeados para `node_modules`
- Código fonte continua em bind mount (edição normal)
- `node_modules` em volumes Docker isolados (persistentes e rápidos)
- Criados scripts de gerenciamento de volumes (`manage-volumes.sh`, `prepare-volumes.sh`)
- Documentação completa sobre volumes Docker (`VOLUMES.md`)

**Benefícios**:
- ✅ **Persistência**: Dependências persistem entre execuções
- ✅ **Performance**: Não sincroniza com host (muito mais rápido)
- ✅ **Isolamento**: Não polui sistema de arquivos local
- ✅ **Consistência**: Funciona igual em todos os sistemas operacionais
- ✅ **IDE**: Acesso transparente via Dev Container

**Arquivos**:
- `.devcontainer/devcontainer.json` - Configuração de volumes
- `.devcontainer/manage-volumes.sh` - Script de gerenciamento
- `.devcontainer/prepare-volumes.sh` - Script de preparação
- `.devcontainer/VOLUMES.md` - Documentação completa

## 🎉 Resultado

Agora o Dev Container funciona perfeitamente para desenvolvimento remoto:

- ✅ Setup totalmente automático
- ✅ Container não para após setup
- ✅ Hot reload funciona
- ✅ Portas forwardadas automaticamente
- ✅ Variáveis de ambiente configuradas
- ✅ Scripts robustos com tratamento de erros
- ✅ **Volumes Docker para node_modules (persistentes e rápidos)**
- ✅ **Gerenciamento de volumes (listar, limpar)**
- ✅ Documentação completa e atualizada

## 📚 Referências

- [Documentação do Dev Containers (VS Code)](https://code.visualstudio.com/docs/devcontainers/containers)
- [Documentação do Remote Development (IntelliJ)](https://www.jetbrains.com/help/idea/remote-development-starting-page.html)
- [Documentação do Docker Volumes](https://docs.docker.com/storage/volumes/)
- [Guia de Desenvolvimento](../DESENVOLVIMENTO.md)
- [Guia de Volumes Docker](./VOLUMES.md)

