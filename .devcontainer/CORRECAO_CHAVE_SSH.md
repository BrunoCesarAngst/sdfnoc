# ⚠️ Correção: Chave SSH Gerada no Container

## ❌ O Que Você Fez

Você gerou a chave SSH **dentro do container**:

```bash
# Dentro do container (ERRADO!)
ssh-keygen -t ed25519 -C "mbcangst@gmail.com"
# Chave salva em: /root/.ssh/id_ed25519 (dentro do container)
```

## ⚠️ Por Que Está Errado

1. ❌ **Chave será perdida**: Quando o container for destruído/reiniciado, a chave será perdida
2. ❌ **Não persiste**: A chave não fica no seu computador (host)
3. ❌ **Não funciona com SSH Agent Forwarding**: O SSH Agent Forwarding usa chaves do host, não do container

## ✅ O Que Fazer Corretamente

### Opção 1: Gerar Nova Chave no Host (Recomendado)

**No seu computador (fora do container)**:

1. **Abra um terminal no seu computador** (não no container)

2. **Gere a chave SSH**:
   ```bash
   # No seu computador (host)
   ssh-keygen -t ed25519 -C "mbcangst@gmail.com"

   # Pressione Enter para aceitar o local padrão (~/.ssh/id_ed25519)
   # Digite uma senha (opcional, recomendado)
   ```

3. **Copie a chave pública**:
   ```bash
   # Linux/Mac
   cat ~/.ssh/id_ed25519.pub | xclip -selection clipboard
   # ou
   cat ~/.ssh/id_ed25519.pub

   # Windows (PowerShell)
   Get-Content ~/.ssh/id_ed25519.pub | Set-Clipboard
   # ou
   cat ~/.ssh/id_ed25519.pub
   ```

4. **Adicione a chave no GitLab**:
   - Acesse: https://gitlab.com/-/profile/keys
   - Cole a chave pública no campo "Key"
   - Dê um título (ex: "Dev Container")
   - Clique em "Add key"

5. **Adicione a chave ao SSH Agent**:
   ```bash
   # No seu computador (host)
   eval "$(ssh-agent -s)"
   ssh-add ~/.ssh/id_ed25519
   ```

6. **Teste no container**:
   ```bash
   # Dentro do container
   ssh -T git@gitlab.com
   ```

### Opção 2: Copiar Chave do Container para o Host (Temporário)

Se você quiser usar a chave que já gerou no container temporariamente:

1. **Copie a chave privada do container para o host**:
   ```bash
   # No seu computador (host)
   # Copie o conteúdo de /root/.ssh/id_ed25519 do container
   # Cole em ~/.ssh/id_ed25519 no seu computador
   ```

2. **Copie a chave pública também**:
   ```bash
   # No seu computador (host)
   # Copie o conteúdo de /root/.ssh/id_ed25519.pub do container
   # Cole em ~/.ssh/id_ed25519.pub no seu computador
   ```

3. **Configure permissões**:
   ```bash
   # No seu computador (host)
   chmod 600 ~/.ssh/id_ed25519
   chmod 644 ~/.ssh/id_ed25519.pub
   ```

4. **Adicione a chave no GitLab** (se ainda não adicionou)

5. **Adicione a chave ao SSH Agent**:
   ```bash
   # No seu computador (host)
   ssh-add ~/.ssh/id_ed25519
   ```

**⚠️ Nota**: Essa é uma solução temporária. O ideal é gerar a chave no host desde o início.

## 🔍 Como Verificar se Está Correto

### No Host (Seu Computador):

```bash
# Verificar se a chave existe no host
ls -la ~/.ssh/id_ed25519

# Verificar se está no SSH Agent
ssh-add -l
```

### No Container:

```bash
# Verificar se SSH Agent está disponível
echo $SSH_AUTH_SOCK

# Verificar se há chaves disponíveis (do host)
ssh-add -l

# Testar conexão
ssh -T git@gitlab.com
```

## ✅ Fluxo Correto

### 1. No Host (Seu Computador) - Uma Vez

```bash
# Gerar chave SSH
ssh-keygen -t ed25519 -C "mbcangst@gmail.com"

# Adicionar chave no GitLab
# (copie ~/.ssh/id_ed25519.pub e adicione em https://gitlab.com/-/profile/keys)

# Adicionar chave ao SSH Agent
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
```

### 2. No Container - Automático

```bash
# O container usa automaticamente as chaves do host via SSH Agent Forwarding
# Não precisa fazer nada!

# Verificar se está funcionando
ssh -T git@gitlab.com

# Configurar remote Git (uma vez)
git remote set-url origin git@gitlab.com:unati/torqvueapp.git

# Fazer push
git push origin torqapp
```

## 🎯 Resumo

### ❌ Errado:
- Gerar chave SSH dentro do container
- Chave será perdida quando container for destruído
- Não funciona com SSH Agent Forwarding

### ✅ Correto:
- Gerar chave SSH no host (seu computador)
- Chave persiste no seu computador
- Container usa chaves do host via SSH Agent Forwarding
- Funciona automaticamente toda vez que você abre o container

## 📚 Mais Informações

- [README_SSH.md](./README_SSH.md) - Resposta completa sobre SSH
- [SSH_PERSISTENCIA.md](./SSH_PERSISTENCIA.md) - Documentação sobre persistência
- [SSH_SETUP.md](./SSH_SETUP.md) - Guia completo para configurar SSH

