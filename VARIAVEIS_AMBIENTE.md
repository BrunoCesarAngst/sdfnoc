# Variáveis de Ambiente - Documentação Centralizada

## 📋 Visão Geral

Este documento explica como as variáveis de ambiente estão organizadas no projeto Torq Design System. Todas as variáveis de ambiente foram **centralizadas** para facilitar manutenção e evitar inconsistências.

## 🎯 Problema Resolvido

**Antes:** Variáveis como `CHOKIDAR_USEPOLLING` e `CHOKIDAR_INTERVAL` apareciam duplicadas em múltiplos arquivos:

- `docker-compose.yml` (2 vezes - serviços `dev` e `storybook`)
- `.devcontainer/devcontainer.json`
- `.devcontainer/devcontainer-image.json`

**Agora:** Todas as variáveis estão centralizadas em arquivos dedicados, e os outros arquivos apenas referenciam esses arquivos centralizados.

## 📁 Estrutura de Arquivos

### `.env.example`

**Propósito:** Documentação completa e exemplo de todas as variáveis de ambiente.

- ✅ Contém todas as variáveis usadas no projeto
- ✅ Inclui comentários explicativos detalhados
- ✅ Serve como referência para desenvolvedores
- ✅ **NÃO contém valores sensíveis** (pode ser versionado no Git)

**Quando usar:**

- Para entender o que cada variável faz
- Como referência ao configurar um novo ambiente
- Para documentação da equipe

### `.env.docker`

**Propósito:** Arquivo usado pelo `docker-compose.yml` para carregar variáveis de ambiente.

- ✅ Contém os valores reais das variáveis
- ✅ Usado automaticamente pelo Docker Compose
- ✅ Mantido sincronizado com `.env.example`

**Quando usar:**

- Automaticamente carregado quando você roda `docker-compose up`
- Não precisa fazer nada manualmente

### Arquivos de Configuração

Os seguintes arquivos **referenciam** as variáveis centralizadas:

1. **`docker-compose.yml`**
   - Usa `env_file: .env.docker` para carregar variáveis
   - Não contém mais variáveis duplicadas

2. **`.devcontainer/devcontainer.json`**
   - Contém comentário referenciando `.env.example`
   - Variáveis mantidas sincronizadas manualmente (devcontainer não suporta `env_file`)

3. **`.devcontainer/devcontainer-image.json`**
   - Contém comentário referenciando `.env.example`
   - Variáveis mantidas sincronizadas manualmente

## 🔄 Como Manter Sincronizado

### Ao Adicionar uma Nova Variável

1. **Adicione em `.env.example`** com documentação completa
2. **Adicione em `.env.docker`** com o valor
3. **Atualize `docker-compose.yml`** se necessário (geralmente não precisa, pois usa `env_file`)
4. **Atualize `.devcontainer/devcontainer.json`** se a variável for usada em devcontainer
5. **Atualize `.devcontainer/devcontainer-image.json`** se a variável for usada lá

### Ao Modificar uma Variável Existente

1. **Atualize `.env.example`** (documentação)
2. **Atualize `.env.docker`** (valor)
3. **Atualize arquivos devcontainer** se necessário

## 📝 Variáveis Principais

### Hot Reload (Chokidar)

- `CHOKIDAR_USEPOLLING=1` - Ativa polling (obrigatório para Docker)
- `CHOKIDAR_INTERVAL=100` - Intervalo de verificação em ms

### PNPM

- `PNPM_IGNORE_SYMLINKS=1` - Evita avisos durante instalação

### Node.js

- `NODE_ENV=development` - Ambiente de execução

### Vite

- `VITE_HOST=0.0.0.0` - Endereço IP do servidor
- `VITE_FORCE_OPTIMIZE=1` - Força re-otimização
- `VITE_HMR_CLIENT_HOST=localhost` - Host para HMR

### DevContainer

- `REMOTE_CONTAINERS=true` - Indica ambiente devcontainer

Para documentação completa de cada variável, consulte `.env.example`.

## ✅ Benefícios da Centralização

1. **Manutenção Facilitada**: Alterar uma variável em um único lugar
2. **Consistência**: Garante que todos os ambientes usam os mesmos valores
3. **Documentação**: `.env.example` serve como documentação viva
4. **Menos Erros**: Evita esquecer de atualizar variáveis em múltiplos lugares
5. **Onboarding**: Novos desenvolvedores encontram tudo documentado em um lugar

## 🚀 Uso Prático

### Desenvolvimento Local (sem Docker)

```bash
# Copie o arquivo de exemplo
cp .env.example .env

# Edite .env com seus valores locais (se necessário)
# Geralmente não precisa alterar nada
```

### Desenvolvimento com Docker

```bash
# O docker-compose.yml já carrega .env.docker automaticamente
docker-compose up
```

### Desenvolvimento com DevContainer

As variáveis já estão configuradas em `.devcontainer/devcontainer.json`. Se precisar alterar, edite lá e mantenha sincronizado com `.env.example`.

## 🔍 Verificação

Para verificar se as variáveis estão sincronizadas:

```bash
# Compare variáveis entre arquivos
grep -h "CHOKIDAR_USEPOLLING" .env.example .env.docker .devcontainer/devcontainer.json
```

Todas devem ter o mesmo valor (`1`).

## 📚 Referências

- `.env.example` - Documentação completa
- `.env.docker` - Valores para Docker
- `docker-compose.yml` - Configuração Docker
- `.devcontainer/devcontainer.json` - Configuração DevContainer
