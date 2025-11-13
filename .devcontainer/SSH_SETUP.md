# 🔑 Configurar SSH para Dev Container

## ⚠️ Importante: Não Guarde Chaves no Repositório!

**NUNCA** guarde chaves SSH (públicas ou privadas) no repositório Git!

**Por quê?**
- ❌ Cada desenvolvedor deve ter sua própria chave SSH
- ❌ Chaves privadas nunca devem ser commitadas (risco de segurança)
- ❌ Chaves públicas podem ser geradas a qualquer momento
- ✅ O Dev Container usa automaticamente as chaves do seu computador (host)

## 🎯 Solução: SSH Agent Forwarding (Automático)

O Dev Container está configurado para usar **SSH Agent Forwarding** automaticamente. Isso significa:

- ✅ Suas chaves SSH do computador são usadas automaticamente no container
- ✅ Não precisa copiar chaves para o container
- ✅ Funciona automaticamente toda vez que você abre o container
- ✅ Mais seguro (chaves ficam no host, não no container)

## 🚀 Como Funciona

### 1. Configure SSH no Seu Computador (Uma Vez)

**Passo 1: Gerar chave SSH** (se ainda não tem)

```bash
# No seu computador (fora do container)
ssh-keygen -t ed25519 -C "seu@email.com"

# Pressione Enter para aceitar o local padrão
# Digite uma senha (opcional, recomendado)
```

**Passo 2: Adicionar chave no GitLab**

1. Copie sua chave pública:
   ```bash
   # Linux/Mac
   cat ~/.ssh/id_ed25519.pub | xclip -selection clipboard

   # Windows (PowerShell)
   Get-Content ~/.ssh/id_ed25519.pub | Set-Clipboard
   ```

2. Adicione no GitLab:
   - Acesse: https://gitlab.com/-/profile/keys
   - Clique em "Add new key"
   - Cole a chave pública no campo "Key"
   - Dê um título (ex: "Dev Container")
   - Clique em "Add key"

**Passo 3: Adicionar chave ao SSH Agent**

```bash
# No seu computador (fora do container)
# Iniciar SSH Agent (se não estiver rodando)
eval "$(ssh-agent -s)"

# Adicionar chave ao SSH Agent
ssh-add ~/.ssh/id_ed25519

# Verificar se foi adicionada
ssh-add -l
```

### 2. O Dev Container Usa Automaticamente

Quando você abre o Dev Container:

1. ✅ O container monta o SSH Agent do host
2. ✅ Suas chaves SSH ficam disponíveis automaticamente
3. ✅ Você pode fazer push sem configurar nada adicional

**Teste dentro do container:**

```bash
# Dentro do container
ssh-add -l

# Deve mostrar suas chaves SSH do host
```

### 3. Configurar Git para Usar SSH

Dentro do container:

```bash
# Configurar remote para usar SSH
git remote set-url origin git@gitlab.com:unati/torqvueapp.git

# Testar conexão
ssh -T git@gitlab.com

# Fazer push
git push origin torqapp
```

## 🔧 Configuração Automática

O Dev Container já está configurado para usar SSH Agent Forwarding:

**No `devcontainer.json`:**
```json
{
  "mounts": [
    "source=${localEnv:SSH_AUTH_SOCK},target=/ssh-agent,type=bind"
  ],
  "containerEnv": {
    "SSH_AUTH_SOCK": "/ssh-agent"
  }
}
```

Isso faz com que:
- ✅ O SSH Agent do host seja montado no container
- ✅ O container use automaticamente as chaves do host
- ✅ Funcione toda vez que você abre o container

## 📋 Checklist

- [ ] Chave SSH gerada no computador (`~/.ssh/id_ed25519`)
- [ ] Chave pública adicionada no GitLab
- [ ] Chave adicionada ao SSH Agent (`ssh-add ~/.ssh/id_ed25519`)
- [ ] Dev Container aberto
- [ ] SSH Agent funcionando no container (`ssh-add -l`)
- [ ] Remote configurado para SSH (`git remote set-url origin git@gitlab.com:unati/torqvueapp.git`)
- [ ] Push funcionando (`git push origin torqapp`)

## 💡 Dicas

### SSH Agent Persistente (Opcional)

Para não precisar adicionar a chave toda vez que reiniciar o computador:

**Linux (systemd):**

```bash
# Habilitar SSH Agent para usuário
systemctl --user enable ssh-agent
systemctl --user start ssh-agent

# Adicionar chave automaticamente
echo 'eval "$(ssh-agent -s)"' >> ~/.bashrc
echo 'ssh-add ~/.ssh/id_ed25519' >> ~/.bashrc
```

**Mac:**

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

**Windows (PowerShell):**

```powershell
# Adicionar ao perfil do PowerShell
notepad $PROFILE

# Adicionar:
Start-Service ssh-agent
ssh-add ~/.ssh/id_ed25519
```

### Múltiplas Chaves SSH

Se você tem múltiplas chaves SSH:

```bash
# Adicionar todas as chaves
ssh-add ~/.ssh/id_ed25519
ssh-add ~/.ssh/id_rsa

# Ver todas as chaves
ssh-add -l
```

### Testar Conexão

```bash
# Testar conexão com GitLab
ssh -T git@gitlab.com

# Deve mostrar:
# Welcome to GitLab, @seu-usuario!
```

## 🐛 Troubleshooting

### "Could not open a connection to your authentication agent"

**Causa**: SSH Agent não está rodando no host.

**Solução**:
```bash
# No host (fora do container)
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
```

### "Permission denied (publickey)"

**Causa**: Chave SSH não está adicionada no GitLab ou não está no SSH Agent.

**Solução**:
1. Verifique se a chave está no GitLab: https://gitlab.com/-/profile/keys
2. Adicione a chave ao SSH Agent: `ssh-add ~/.ssh/id_ed25519`
3. Verifique: `ssh-add -l`

### "SSH_AUTH_SOCK not set"

**Causa**: SSH Agent não está disponível no container.

**Solução**:
1. Verifique se o SSH Agent está rodando no host: `ssh-add -l`
2. Reinicie o Dev Container
3. Verifique se `SSH_AUTH_SOCK` está definido: `echo $SSH_AUTH_SOCK`

### "The agent has no identities"

**Causa**: Nenhuma chave está adicionada ao SSH Agent.

**Solução**:
```bash
# No host (fora do container)
ssh-add ~/.ssh/id_ed25519
```

## ✅ Resumo

1. **Configure SSH no host** (uma vez):
   - Gere chave: `ssh-keygen -t ed25519 -C "seu@email.com"`
   - Adicione no GitLab
   - Adicione ao SSH Agent: `ssh-add ~/.ssh/id_ed25519`

2. **O Dev Container usa automaticamente**:
   - Não precisa fazer nada adicional
   - Chaves do host ficam disponíveis no container

3. **Configure Git para usar SSH**:
   - `git remote set-url origin git@gitlab.com:unati/torqvueapp.git`
   - `git push origin torqapp`

## 🎯 Por Que Não Guardar Chaves no Repositório?

- ❌ **Segurança**: Chaves privadas nunca devem ser commitadas
- ❌ **Individualidade**: Cada desenvolvedor deve ter sua própria chave
- ❌ **Desnecessário**: SSH Agent Forwarding funciona automaticamente
- ✅ **Melhor prática**: Chaves ficam no host, container usa via Agent

**Use SSH Agent Forwarding!** É a forma mais segura e simples. 🚀
