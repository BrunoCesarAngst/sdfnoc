# 🐳 Dev Container - Guia Completo

## 🚀 Início Rápido

### Requisitos

- Docker instalado e rodando
- IntelliJ IDEA (2022.3+) ou VS Code/Cursor com extensão Dev Containers

### Primeira Vez

1. **Construir imagem manualmente** (fora do container):

   ```bash
   # Windows
   .devcontainer\build-image-windows.ps1

   # Linux/Mac
   .devcontainer/build-image.sh
   ```

2. **Abrir no IDE**:
   - **IntelliJ**: Remote Development → Create Dev Container
   - **VS Code/Cursor**: F1 → "Dev Containers: Reopen in Container"

3. **Setup automático**: O container instala dependências, builda packages e inicia serviços automaticamente.

### Acessar Serviços

- **Playground**: http://localhost:5173 (inicia automaticamente)
- **Storybook**: http://localhost:6006 (inicia automaticamente)

## 🔧 Gerenciamento de Serviços

### Comandos Simplificados

```bash
pnpm start    # Iniciar serviços
pnpm stop     # Parar serviços
pnpm restart  # Reiniciar serviços
pnpm status   # Ver status
```

### Scripts Diretos

```bash
.devcontainer/auto-start-services.sh  # Iniciar
.devcontainer/stop-services.sh        # Parar
```

## 🔐 Configuração Git/SSH

### Setup SSH (Recomendado - Uma Vez)

**1. Gerar chave no HOST** (seu computador, NÃO no container):

```bash
ssh-keygen -t ed25519 -C "seu@email.com"
```

**2. Adicionar no GitLab**:

- Acesse: https://gitlab.com/-/profile/keys
- Cole a chave pública: `cat ~/.ssh/id_ed25519.pub`

**3. Adicionar ao SSH Agent**:

```bash
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
```

**4. Configurar no container**:

```bash
git remote set-url origin git@gitlab.com:unati/torqvueapp.git
git config --global user.name "Seu Nome"
git config --global user.email "seu@email.com"
```

**5. Testar**:

```bash
ssh -T git@gitlab.com
git push origin torqapp
```

### Alternativa: Token GitLab

```bash
git remote set-url origin https://oauth2:<TOKEN>@gitlab.com/unati/torqvueapp.git
```

## 📦 Volumes Docker

O projeto usa volumes Docker para `node_modules` (persistência e performance).

### Gerenciar Volumes

```bash
.devcontainer/manage-volumes.sh list   # Listar volumes
.devcontainer/manage-volumes.sh clean  # Limpar volumes
```

### Volumes Criados

- `torq-dev-node_modules` - Raiz
- `torq-dev-ds-node_modules` - @torq/ds
- `torq-dev-tokens-node_modules` - @torq/tokens
- `torq-dev-playground-node_modules` - Playground
- `torq-dev-docs-node_modules` - Docs

## 🐛 Troubleshooting

### Container não inicia

```bash
docker ps  # Verificar Docker
docker-compose down  # Parar docker-compose se rodando
```

### Hot reload não funciona

- Verificar se `CHOKIDAR_USEPOLLING=1` está configurado (já está)
- Limpar cache: `rm -rf apps/playground/node_modules/.vite`

### Dependências não instaladas

```bash
pnpm install
.devcontainer/manage-volumes.sh clean  # Se necessário
```

### IntelliJ: "Can't retrieve image ID"

1. Construir imagem manualmente primeiro (veja "Primeira Vez")
2. Usar `"image"` em vez de `"build"` no `devcontainer.json`
3. Limpar cache do IntelliJ: File → Invalidate Caches → Invalidate and Restart

### SSH não funciona

- Verificar se chave está no SSH Agent: `ssh-add -l`
- Adicionar chave: `ssh-add ~/.ssh/id_ed25519`
- Verificar se `SSH_AUTH_SOCK` está definido: `echo $SSH_AUTH_SOCK`

## ⚙️ Configuração

### Variáveis de Ambiente

- `CHOKIDAR_USEPOLLING=1` - Polling para hot reload
- `VITE_HOST=0.0.0.0` - Acesso externo
- `NODE_ENV=development`

### Portas Forwardadas

- `5173` - Playground
- `6006` - Storybook

### Arquivos Importantes

- `.devcontainer/devcontainer.json` - Configuração principal
- `.devcontainer/Dockerfile` - Imagem Docker
- `.devcontainer/setup-dev.sh` - Setup automático
- `.devcontainer/auto-start-services.sh` - Início automático

## 💡 Conceitos Importantes

### Imagem Pré-construída

- Construa a imagem manualmente antes de abrir no IDE
- Use `"image"` no `devcontainer.json` (não `"build"`)
- Mais rápido e confiável que build automático

### SSH Agent Forwarding

- Chaves SSH ficam no HOST (não no container)
- Container acessa chaves do host automaticamente
- Não precisa copiar chaves para o container
- **NUNCA** commite chaves SSH no repositório

### Volumes Docker

- `node_modules` em volumes Docker (não no bind mount)
- Persistem entre execuções
- Melhor performance (não sincroniza com host)
- Não polui sistema de arquivos local

## ✅ Checklist Inicial

- [ ] Docker instalado e rodando
- [ ] Imagem construída manualmente
- [ ] Projeto aberto no Dev Container
- [ ] Setup automático completado
- [ ] Serviços rodando (portas 5173 e 6006)
- [ ] SSH configurado (se necessário)
- [ ] Git configurado
