# 🔄 Persistência SSH - Como Garantir que Funcione Sempre

## ❓ Sua Pergunta

> "O que vai garantir que quando eu interromper o container e depois montar o container de novo, ele use o mesmo SSH que foi configurado antes?"

## ✅ Resposta: Como Funciona

O SSH funciona porque as chaves SSH ficam no seu computador (host), não no container. Quando o container é iniciado, ele acessa as chaves do host via SSH Agent Forwarding.

### 1. Onde as Chaves SSH Ficam

- ✅ **Chaves SSH ficam no seu computador** (host): `~/.ssh/id_ed25519`
- ✅ **Chaves são carregadas no SSH Agent do host**: `ssh-add ~/.ssh/id_ed25519`
- ❌ **Chaves NÃO ficam no container**: Container acessa o host via socket

### 2. Como o Container Acessa as Chaves

Quando o container é iniciado:

1. ✅ O VS Code/Cursor monta o socket do SSH Agent do host no container
2. ✅ O container usa as chaves do host automaticamente
3. ✅ Não precisa configurar nada no container (chaves já estão disponíveis)

### 3. O Que É Persistente

- ✅ **Chaves SSH no host**: Ficam no seu computador (`~/.ssh/id_ed25519`)
- ✅ **SSH Agent no host**: Precisa estar rodando (inicia automaticamente no VS Code/Cursor)
- ✅ **Chaves no SSH Agent**: Precisa estar carregada (`ssh-add ~/.ssh/id_ed25519`)
- ✅ **Remote Git configurado**: `git remote set-url origin git@gitlab.com:unati/torqvueapp.git`

### 4. O Que NÃO É Persistente (e Não Precisa Ser)

- ❌ Chaves SSH no container (não precisa, usa do host)
- ❌ Configuração SSH no container (não precisa, usa do host)
- ❌ SSH Agent no container (não precisa, usa do host)

## 🔧 Configuração Atual

### No `devcontainer.json`:

```json
{
  "remoteEnv": {
    "SSH_AUTH_SOCK": "${localEnv:SSH_AUTH_SOCK}"
  }
}
```

Isso faz com que:
- ✅ O VS Code/Cursor passe o `SSH_AUTH_SOCK` do host para o container
- ✅ O container use o SSH Agent do host automaticamente
- ✅ Funcione toda vez que o container é iniciado

## 📋 Checklist: O Que Garante que Funcione

### 1. No Seu Computador (Host) - Uma Vez

- [ ] Chave SSH gerada: `~/.ssh/id_ed25519`
- [ ] Chave pública adicionada no GitLab
- [ ] Chave adicionada ao SSH Agent: `ssh-add ~/.ssh/id_ed25519`

### 2. No VS Code/Cursor - Automático

- [ ] VS Code/Cursor inicia SSH Agent automaticamente
- [ ] VS Code/Cursor passa `SSH_AUTH_SOCK` para o container
- [ ] Container tem acesso ao SSH Agent do host

### 3. No Container - Uma Vez (Persiste no Repositório)

- [ ] Remote Git configurado para SSH: `git remote set-url origin git@gitlab.com:unati/torqvueapp.git`
- [ ] Git user configurado: `git config --global user.name "Seu Nome"`
- [ ] Git email configurado: `git config --global user.email "seu@email.com"`

## 🚀 Fluxo Completo

### Primeira Vez (Setup)

1. **No host** (seu computador):
   ```bash
   # Gerar chave SSH
   ssh-keygen -t ed25519 -C "seu@email.com"

   # Adicionar chave no GitLab
   # (copie ~/.ssh/id_ed25519.pub e adicione em https://gitlab.com/-/profile/keys)

   # Adicionar chave ao SSH Agent
   eval "$(ssh-agent -s)"
   ssh-add ~/.ssh/id_ed25519
   ```

2. **No container** (dentro do Dev Container):
   ```bash
   # Configurar remote para SSH
   git remote set-url origin git@gitlab.com:unati/torqvueapp.git

   # Configurar Git user
   git config --global user.name "Seu Nome"
   git config --global user.email "seu@email.com"

   # Testar
   ssh -T git@gitlab.com
   git push origin torqapp
   ```

### Toda Vez que Abrir o Container

1. ✅ VS Code/Cursor inicia SSH Agent automaticamente (se não estiver rodando)
2. ✅ VS Code/Cursor monta o socket do SSH Agent no container
3. ✅ Container tem acesso às chaves do host automaticamente
4. ✅ Remote Git já está configurado (está no repositório)
5. ✅ Você pode fazer push normalmente: `git push origin torqapp`

## 🔍 Verificando se Está Funcionando

### Dentro do Container:

```bash
# Verificar se SSH Agent está disponível
echo $SSH_AUTH_SOCK

# Verificar se há chaves disponíveis
ssh-add -l

# Testar conexão com GitLab
ssh -T git@gitlab.com

# Verificar remote Git
git remote -v

# Fazer push
git push origin torqapp
```

### No Host (seu computador):

```bash
# Verificar se SSH Agent está rodando
eval "$(ssh-agent -s)"

# Verificar se há chaves carregadas
ssh-add -l

# Se não houver chaves, adicionar
ssh-add ~/.ssh/id_ed25519
```

## ⚠️ Problemas Comuns

### "Permission denied (publickey)"

**Causa**: Chave SSH não está carregada no SSH Agent do host.

**Solução**:
```bash
# No host (fora do container)
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
```

### "Could not open a connection to your authentication agent"

**Causa**: SSH Agent não está rodando no host.

**Solução**:
```bash
# No host (fora do container)
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
```

### "The agent has no identities"

**Causa**: Nenhuma chave está carregada no SSH Agent.

**Solução**:
```bash
# No host (fora do container)
ssh-add ~/.ssh/id_ed25519
```

### SSH não funciona no container

**Causa**: VS Code/Cursor não está passando o SSH Agent para o container.

**Solução**:
1. Reinicie o VS Code/Cursor
2. Verifique se o SSH Agent está rodando no host: `ssh-add -l`
3. Reinicie o Dev Container

## ✅ Garantias

### O Que É Garantido

1. ✅ **Chaves SSH no host**: Ficam no seu computador (`~/.ssh/id_ed25519`)
2. ✅ **SSH Agent no host**: VS Code/Cursor inicia automaticamente
3. ✅ **Socket montado no container**: VS Code/Cursor monta automaticamente via `remoteEnv`
4. ✅ **Remote Git configurado**: Fica no repositório (`.git/config`)
5. ✅ **Git user configurado**: Fica no repositório (`.git/config`)

### O Que Precisa Ser Feito Manualmente (Uma Vez)

1. ⚠️ **Adicionar chave ao SSH Agent**: `ssh-add ~/.ssh/id_ed25519`
   - Isso precisa ser feito toda vez que você reiniciar o computador
   - Ou configurar para carregar automaticamente (veja abaixo)

### Como Garantir que Funcione Automaticamente

#### Opção 1: SSH Agent Persistente (Recomendado)

**Linux (systemd)**:
```bash
# Habilitar SSH Agent para usuário
systemctl --user enable ssh-agent
systemctl --user start ssh-agent

# Adicionar chave automaticamente
echo 'eval "$(ssh-agent -s)"' >> ~/.bashrc
echo 'ssh-add ~/.ssh/id_ed25519' >> ~/.bashrc
```

**Mac**:
```bash
# Criar arquivo LaunchAgent
mkdir -p ~/Library/LaunchAgents
cat > ~/Library/LaunchAgents/com.ssh.agent.plist << EOF
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>Label</key>
    <string>com.ssh.agent</string>
    <key>ProgramArguments</key>
    <array>
        <string>/usr/bin/ssh-add</string>
        <string>--apple-use-keychain</string>
        <string>~/.ssh/id_ed25519</string>
    </array>
    <key>RunAtLoad</key>
    <true/>
</dict>
</plist>
EOF

# Carregar
launchctl load ~/Library/LaunchAgents/com.ssh.agent.plist
```

**Windows (PowerShell)**:
```powershell
# Adicionar ao perfil do PowerShell
notepad $PROFILE

# Adicionar:
Start-Service ssh-agent
ssh-add ~/.ssh/id_ed25519
```

#### Opção 2: VS Code/Cursor Gerencia Automaticamente

O VS Code/Cursor gerencia o SSH Agent automaticamente quando você abre o Dev Container. Não precisa fazer nada adicional.

## 🎯 Resumo

### O Que Garante que Funcione:

1. ✅ **Chaves SSH no host**: Ficam no seu computador (`~/.ssh/id_ed25519`)
2. ✅ **SSH Agent no host**: VS Code/Cursor inicia automaticamente
3. ✅ **Socket montado no container**: Via `remoteEnv` no `devcontainer.json`
4. ✅ **Remote Git configurado**: Fica no repositório (`.git/config`)
5. ✅ **Git user configurado**: Fica no repositório (`.git/config`)

### O Que Precisa Ser Feito:

1. ⚠️ **Adicionar chave ao SSH Agent** (uma vez, ou configurar para carregar automaticamente)
2. ⚠️ **Configurar remote Git** (uma vez, fica no repositório)
3. ⚠️ **Configurar Git user** (uma vez, fica no repositório)

### Como Funciona:

1. ✅ Você abre o Dev Container
2. ✅ VS Code/Cursor inicia SSH Agent (se não estiver rodando)
3. ✅ VS Code/Cursor monta o socket do SSH Agent no container
4. ✅ Container tem acesso às chaves do host automaticamente
5. ✅ Você pode fazer push normalmente: `git push origin torqapp`

## ✅ Conclusão

**As chaves SSH ficam no seu computador (host), não no container.** Quando o container é iniciado, ele acessa as chaves do host via SSH Agent Forwarding. Isso garante que sempre funcione, porque:

- ✅ Chaves SSH ficam no host (persistem)
- ✅ SSH Agent é gerenciado pelo VS Code/Cursor (automático)
- ✅ Container acessa o host via socket (automático)
- ✅ Remote Git fica no repositório (persiste)
- ✅ Git user fica no repositório (persiste)

**Não precisa guardar nada no repositório!** Tudo funciona automaticamente via SSH Agent Forwarding. 🚀

