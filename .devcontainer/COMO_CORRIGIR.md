# 🔧 Como Corrigir: Chave SSH Gerada no Container

## ⚠️ Você Gerou a Chave SSH Dentro do Container!

Você executou `ssh-keygen` **dentro do container**, mas deveria ter executado **no seu computador (host)**.

## ❌ Por Que Está Errado?

1. ❌ **Chave será perdida**: Quando o container for destruído/reiniciado, a chave será perdida
2. ❌ **Não persiste**: A chave não fica no seu computador (host)
3. ❌ **Não funciona com SSH Agent Forwarding**: O SSH Agent Forwarding usa chaves do host, não do container

## ✅ Como Corrigir

### Opção 1: Gerar Nova Chave no Host (Recomendado)

**1. Sair do container ou abrir terminal no seu computador**:
   - Feche o terminal do container
   - Ou abra um novo terminal no seu computador (fora do container)

**2. Gerar chave SSH no seu computador**:
   ```bash
   # No seu computador (host), NÃO no container!
   ssh-keygen -t ed25519 -C "mbcangst@gmail.com"

   # Pressione Enter para aceitar o local padrão (~/.ssh/id_ed25519)
   # Digite uma senha (opcional, recomendado)
   ```

**3. Copiar chave pública**:
   ```bash
   # Linux/Mac
   cat ~/.ssh/id_ed25519.pub | xclip -selection clipboard
   # ou apenas mostrar
   cat ~/.ssh/id_ed25519.pub

   # Windows (PowerShell)
   Get-Content ~/.ssh/id_ed25519.pub | Set-Clipboard
   # ou apenas mostrar
   cat ~/.ssh/id_ed25519.pub
   ```

**4. Adicionar chave no GitLab**:
   - Acesse: https://gitlab.com/-/profile/keys
   - Clique em "Add new key"
   - Cole a chave pública no campo "Key"
   - Dê um título (ex: "Dev Container")
   - Selecione "Authentication & Signing"
   - Defina data de expiração (opcional, recomendado: 1 ano)
   - Clique em "Add key"

**5. Adicionar chave ao SSH Agent**:
   ```bash
   # No seu computador (host)
   eval "$(ssh-agent -s)"
   ssh-add ~/.ssh/id_ed25519

   # Verificar
   ssh-add -l
   ```

**6. Testar no container**:
   ```bash
   # Dentro do container
   ssh -T git@gitlab.com
   ```

### Opção 2: Copiar Chave do Container para o Host (Temporário)

Se você quiser usar a chave que já gerou no container temporariamente:

**1. Copiar chave privada do container**:
   ```bash
   # Dentro do container
   cat /root/.ssh/id_ed25519
   ```
   - Copie o conteúdo completo (começa com `-----BEGIN OPENSSH PRIVATE KEY-----`)
   - Cole em um arquivo no seu computador: `~/.ssh/id_ed25519`

**2. Copiar chave pública do container**:
   ```bash
   # Dentro do container
   cat /root/.ssh/id_ed25519.pub
   ```
   - Copie o conteúdo completo (começa com `ssh-ed25519`)
   - Cole em um arquivo no seu computador: `~/.ssh/id_ed25519.pub`

**3. Configurar permissões no host**:
   ```bash
   # No seu computador (host)
   chmod 600 ~/.ssh/id_ed25519
   chmod 644 ~/.ssh/id_ed25519.pub
   ```

**4. Adicionar chave no GitLab** (se ainda não adicionou)

**5. Adicionar chave ao SSH Agent**:
   ```bash
   # No seu computador (host)
   ssh-add ~/.ssh/id_ed25519
   ```

**⚠️ Nota**: Essa é uma solução temporária. O ideal é gerar a chave no host desde o início.

## 🔍 Verificando se Está Correto

### No Host (Seu Computador):

```bash
# Verificar se a chave existe no host
ls -la ~/.ssh/id_ed25519

# Verificar se está no SSH Agent
ssh-add -l

# Deve mostrar sua chave SSH
```

### No Container:

```bash
# Verificar se SSH Agent está disponível
echo $SSH_AUTH_SOCK

# Verificar se há chaves disponíveis (do host)
ssh-add -l

# Deve mostrar a mesma chave do host

# Testar conexão
ssh -T git@gitlab.com
```

## ✅ Como Funciona Corretamente

### 1. Chave SSH no Host (Persiste)
- ✅ Chave fica em: `~/.ssh/id_ed25519` (no seu computador)
- ✅ Chave persiste mesmo quando o container é destruído
- ✅ Chave é acessada pelo container via SSH Agent Forwarding

### 2. SSH Agent no Host (Automático)
- ✅ VS Code/Cursor gerencia o SSH Agent automaticamente
- ✅ Quando você abre o Dev Container, o SSH Agent é disponibilizado
- ✅ Container acessa as chaves do host automaticamente

### 3. Container Acessa Host (Automático)
- ✅ Via `remoteEnv` no `devcontainer.json`: `SSH_AUTH_SOCK`
- ✅ Container usa as chaves do host automaticamente
- ✅ Não precisa configurar nada no container

## 🎯 Resumo

### ❌ Errado:
- Gerar chave SSH dentro do container
- Chave em: `/root/.ssh/id_ed25519` (dentro do container)
- Chave será perdida quando container for destruído

### ✅ Correto:
- Gerar chave SSH no host (seu computador)
- Chave em: `~/.ssh/id_ed25519` (no seu computador)
- Container usa chaves do host via SSH Agent Forwarding
- Chave persiste mesmo quando container é destruído

## 📚 Mais Informações

- [CORRECAO_CHAVE_SSH.md](./CORRECAO_CHAVE_SSH.md) - Documentação completa
- [README_SSH.md](./README_SSH.md) - Resposta completa sobre SSH
- [SSH_PERSISTENCIA.md](./SSH_PERSISTENCIA.md) - Documentação sobre persistência
- [SSH_SETUP.md](./SSH_SETUP.md) - Guia completo para configurar SSH

