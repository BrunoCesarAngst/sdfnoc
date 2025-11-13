# 🚀 Git Rápido - Para Novos Desenvolvedores

## ⚡ Setup em 3 Passos (5 minutos)

### Passo 1: Configure seu nome e email (uma vez)

```bash
git config --global user.name "Seu Nome"
git config --global user.email "seu@email.com"
```

### Passo 2: Escolha um método de autenticação (uma vez)

**Opção A: SSH (Recomendado - Mais Fácil)** ⭐

### Se você já tem SSH configurado:
```bash
# Dentro do container
git remote set-url origin git@gitlab.com:unati/torqvueapp.git
```

### Se você NÃO tem SSH configurado (5 minutos):

**⚠️ IMPORTANTE: Gere a chave SSH no HOST (seu computador), NÃO dentro do container!**

**1. Gerar chave SSH** (no seu computador, FORA do container):
```bash
# ⚠️ IMPORTANTE: Execute isso NO SEU COMPUTADOR (host), não no container!
# Feche o container ou abra um terminal fora do container

# Gerar chave SSH (use seu email)
ssh-keygen -t ed25519 -C "seu@email.com"

# Pressione Enter para aceitar o local padrão (~/.ssh/id_ed25519)
# Digite uma senha (opcional, mas recomendado)
```

**💡 Dica**: Se você estiver no container, saia do container e execute no seu computador!

**2. Copiar chave pública**:
```bash
# No Linux/Mac
cat ~/.ssh/id_ed25519.pub | xclip -selection clipboard
# ou
cat ~/.ssh/id_ed25519.pub

# No Windows (PowerShell)
Get-Content ~/.ssh/id_ed25519.pub | Set-Clipboard
# ou
cat ~/.ssh/id_ed25519.pub
```

**3. Adicionar chave no GitLab**:
- Acesse: https://gitlab.com/-/profile/keys
- Clique em "Add new key"
- Cole a chave pública no campo "Key"
- Dê um título (ex: "Dev Container")
- Selecione "Authentication & Signing"
- Defina data de expiração (opcional, recomendado: 1 ano)
- Clique em "Add key"

**4. Adicionar chave ao SSH Agent** (importante para Dev Container):
```bash
# No seu computador (fora do container)
# Iniciar SSH Agent
eval "$(ssh-agent -s)"

# Adicionar chave ao SSH Agent
ssh-add ~/.ssh/id_ed25519

# Verificar
ssh-add -l
```

**5. Configurar no container**:
```bash
# Dentro do container
git remote set-url origin git@gitlab.com:unati/torqvueapp.git

# Verificar se SSH Agent está funcionando
ssh-add -l

# Testar
git push origin torqapp
```

**💡 Importante**: O Dev Container usa automaticamente suas chaves SSH do host via SSH Agent Forwarding. Não precisa copiar chaves para o container!

**Opção B: Token GitLab**

1. Gere token: https://gitlab.com/-/user_settings/personal_access_tokens
2. Configure:
```bash
git remote set-url origin https://oauth2:<SEU_TOKEN>@gitlab.com/unati/torqvueapp.git
```

**Opção C: Push Manual (Mais Simples)**

Faça push fora do container (sem configuração):

```bash
# No container: fazer commit
git add .
git commit -m "minhas mudanças"

# Fora do container: fazer push
git push origin torqapp
```

### Passo 3: Faça push normalmente

```bash
git add .
git commit -m "sua mensagem"
git push origin torqapp
```

## ✅ Pronto!

Agora você pode trabalhar normalmente no Dev Container e fazer push facilmente.

## 💡 Dica

**Use SSH!** Se você já tem SSH configurado no seu computador, funciona automaticamente no Dev Container. É a forma mais simples e funciona para toda a equipe.

## 📚 Mais Detalhes

- [SSH_SETUP.md](./SSH_SETUP.md) - 🔑 Guia completo para configurar SSH (recomendado)
- [CONFIGURAR_GIT.md](./CONFIGURAR_GIT.md) - 📚 Guia completo de Git

## ⚠️ Importante

**NÃO guarde chaves SSH no repositório!** Cada desenvolvedor deve ter sua própria chave SSH no computador. O Dev Container usa automaticamente as chaves do host via SSH Agent Forwarding.

