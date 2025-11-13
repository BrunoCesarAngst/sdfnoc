# 🔐 Configurar Git no Dev Container - Guia Simples

Este guia explica como configurar Git no Dev Container para que você possa fazer push facilmente.

## 🎯 Solução Mais Simples (Recomendada)

### Opção 1: Usar SSH (Mais Fácil e Seguro) ⭐

**Funciona automaticamente!** Se você já tem SSH configurado no seu computador, basta:

1. **Verificar se você tem SSH configurado**:
   ```bash
   # No seu computador (fora do container)
   ls -la ~/.ssh
   ```

2. **Se você tem chave SSH**, ela funcionará automaticamente no Dev Container!
   - O Dev Container usa as mesmas credenciais do seu computador
   - Não precisa fazer nada adicional

3. **Configurar remote SSH** (se ainda não estiver usando SSH):
   ```bash
   # Dentro do container
   git remote set-url origin git@gitlab.com:unati/torqvueapp.git
   ```

4. **Fazer push**:
   ```bash
   git push origin torqapp
   ```

### Opção 2: Usar Token GitLab (Alternativa)

Se você não tem SSH configurado:

1. **Gerar token no GitLab**:
   - Acesse: https://gitlab.com/-/user_settings/personal_access_tokens
   - Crie um token com permissões `write_repository`
   - Copie o token

2. **Configurar no container**:
   ```bash
   # Dentro do container
   git remote set-url origin https://oauth2:<SEU_TOKEN>@gitlab.com/unati/torqvueapp.git
   ```

3. **Fazer push**:
   ```bash
   git push origin torqapp
   ```

### Opção 3: Fazer Push Fora do Container (Mais Simples)

**A forma mais simples!** Se você não quer configurar nada no container:

1. **Fazer commit no container** (já feito ✅)
2. **Sair do container**
3. **Fazer push localmente** (fora do container):
   ```bash
   git push origin torqapp
   ```

## 🚀 Configuração Automática

O Dev Container já tenta configurar Git automaticamente:

- ✅ Copia configuração Git do host (se disponível)
- ✅ Configura Git Credential Helper
- ✅ Verifica se SSH está disponível
- ✅ Testa conexão com o remote

## 📋 Passo a Passo Rápido

### Primeira Vez

1. **Abra o projeto no Dev Container**
2. **Configure seu nome e email** (se ainda não configurou):
   ```bash
   git config --global user.name "Seu Nome"
   git config --global user.email "seu@email.com"
   ```

3. **Escolha um método de autenticação**:
   - **SSH** (recomendado): Se já tem SSH configurado, funciona automaticamente
   - **Token**: Use token GitLab
   - **Push manual**: Faça push fora do container

### Todos os Dias

1. **Trabalhar normalmente no container**
2. **Fazer commit**:
   ```bash
   git add .
   git commit -m "sua mensagem"
   ```

3. **Fazer push**:
   ```bash
   git push origin torqapp
   ```

## 🔧 Configuração Detalhada

### Usar SSH (Recomendado)

**Vantagens**:
- ✅ Funciona automaticamente
- ✅ Mais seguro
- ✅ Não precisa digitar senha/token toda vez
- ✅ Funciona para toda a equipe

**Como configurar**:

1. **Gerar chave SSH** (se ainda não tem):
   ```bash
   # ⚠️ IMPORTANTE: Execute isso NO SEU COMPUTADOR (host), NÃO dentro do container!
   # No seu computador (fora do container)
   ssh-keygen -t ed25519 -C "seu@email.com"

   # Pressione Enter para aceitar o local padrão (~/.ssh/id_ed25519)
   # Digite uma senha (opcional, mas recomendado para segurança)
   ```

   **⚠️ Importante**: Se você gerar a chave dentro do container, ela será perdida quando o container for destruído. Sempre gere a chave no host (seu computador)!

2. **Copiar chave pública**:
   ```bash
   # No Linux/Mac
   cat ~/.ssh/id_ed25519.pub | xclip -selection clipboard
   # ou apenas mostrar
   cat ~/.ssh/id_ed25519.pub

   # No Windows (PowerShell)
   Get-Content ~/.ssh/id_ed25519.pub | Set-Clipboard
   # ou apenas mostrar
   cat ~/.ssh/id_ed25519.pub
   ```

3. **Adicionar chave no GitLab**:
   - Acesse: https://gitlab.com/-/profile/keys
   - Clique em **"Add new key"** ou **"Add SSH key"**
   - No campo **"Key"**, cole a chave pública completa (começa com `ssh-ed25519`)
   - No campo **"Title"**, dê um nome descritivo (ex: "Dev Container", "MacBook key")
   - Em **"Usage type"**, selecione **"Authentication & Signing"**
   - Em **"Expiration date"**, defina uma data (opcional, mas recomendado: 1 ano)
   - Clique em **"Add key"**

   **Dica**: A chave pública começa com `ssh-ed25519` ou `ssh-rsa` e termina com seu email.

4. **Adicionar chave ao SSH Agent** (importante para Dev Container):
   ```bash
   # No seu computador (fora do container)
   # Iniciar SSH Agent (se não estiver rodando)
   eval "$(ssh-agent -s)"

   # Adicionar chave ao SSH Agent
   ssh-add ~/.ssh/id_ed25519

   # Verificar se foi adicionada
   ssh-add -l
   ```

5. **Configurar remote SSH** (dentro do container):
   ```bash
   # Dentro do container
   git remote set-url origin git@gitlab.com:unati/torqvueapp.git
   ```

6. **Testar** (dentro do container):
   ```bash
   # Verificar se SSH Agent está funcionando
   ssh-add -l

   # Testar conexão
   ssh -T git@gitlab.com

   # Fazer push
   git push origin torqapp
   ```

### Usar Token GitLab

**Vantagens**:
- ✅ Funciona imediatamente
- ✅ Não precisa configurar SSH

**Desvantagens**:
- ⚠️ Precisa digitar token (ou salvar)
- ⚠️ Token pode expirar

**Como configurar**:

1. **Gerar token**:
   - Acesse: https://gitlab.com/-/user_settings/personal_access_tokens
   - Crie token com permissões `write_repository`
   - Copie o token

2. **Configurar remote**:
   ```bash
   # Dentro do container
   git remote set-url origin https://oauth2:<SEU_TOKEN>@gitlab.com/unati/torqvueapp.git
   ```

3. **Salvar credenciais** (opcional):
   ```bash
   # Configurar para salvar credenciais
   git config --global credential.helper store
   ```

4. **Fazer push**:
   ```bash
   git push origin torqapp
   ```

## 📝 Scripts Úteis

### Verificar Configuração Git

```bash
# Ver configuração atual
git config --list | grep -E "(user|remote|credential)"

# Ver remote configurado
git remote -v

# Testar conexão
git ls-remote --heads origin
```

### Configurar Git Rapidamente

```bash
# Configurar nome e email
git config --global user.name "Seu Nome"
git config --global user.email "seu@email.com"

# Configurar remote SSH
git remote set-url origin git@gitlab.com:unati/torqvueapp.git

# Testar
git push origin torqapp
```

## 🎓 Para Novos Desenvolvedores

### Setup Inicial (Uma Vez)

1. **Abra o projeto no Dev Container**
   - O setup é automático!

2. **Configure seu nome e email**:
   ```bash
   git config --global user.name "Seu Nome"
   git config --global user.email "seu@email.com"
   ```

3. **Configure autenticação** (escolha uma):
   - **SSH** (recomendado): Configure SSH no seu computador
   - **Token**: Use token GitLab
   - **Push manual**: Faça push fora do container

4. **Pronto!** Agora você pode fazer push normalmente.

### Trabalho Diário

1. **Trabalhar no container**
2. **Fazer commit**: `git commit -m "mensagem"`
3. **Fazer push**: `git push origin torqapp`

## 💡 Dicas

### Facilitar para a Equipe

1. **Documentar processo**: Este guia já documenta tudo
2. **Usar SSH**: Funciona automaticamente para todos
3. **Configurar remote SSH por padrão**: Facilita para novos desenvolvedores

### Segurança

- ✅ **SSH**: Mais seguro (chaves criptografadas)
- ✅ **Token**: Use tokens com permissões mínimas
- ⚠️ **Não commitar credenciais**: Nunca commite tokens ou senhas

### Performance

- ✅ **SSH**: Mais rápido (não precisa autenticar toda vez)
- ✅ **Token**: Funciona bem também
- ✅ **Push manual**: Mais lento, mas funciona

## 🐛 Troubleshooting

### Erro: "Permission denied"

**Causa**: Credenciais não configuradas ou inválidas.

**Solução**:
1. Verifique se SSH está configurado: `ls -la ~/.ssh`
2. Verifique se chave SSH está no GitLab
3. Ou use token GitLab

### Erro: "could not read Username"

**Causa**: Remote usa HTTPS mas não há credenciais.

**Solução**:
1. Configure token: `git remote set-url origin https://oauth2:<TOKEN>@gitlab.com/unati/torqvueapp.git`
2. Ou use SSH: `git remote set-url origin git@gitlab.com:unati/torqvueapp.git`

### Erro: "remote rejected"

**Causa**: Você não tem permissão para fazer push na branch.

**Solução**:
1. Verifique se você tem permissão na branch `torqapp`
2. Crie uma nova branch se necessário
3. Faça push para sua branch

## ✅ Resumo

**Método Mais Simples**:
1. Configure SSH no seu computador (se ainda não tem)
2. Use SSH no Dev Container: `git remote set-url origin git@gitlab.com:unati/torqvueapp.git`
3. Faça push: `git push origin torqapp`

**Método Alternativo**:
1. Use token GitLab
2. Configure remote: `git remote set-url origin https://oauth2:<TOKEN>@gitlab.com/unati/torqvueapp.git`
3. Faça push: `git push origin torqapp`

**Método Mais Simples (Sem Configuração)**:
1. Faça commit no container
2. Saia do container
3. Faça push localmente (fora do container)

## 🎯 Recomendação para a Equipe

**Configure SSH no seu computador!** Isso funciona automaticamente no Dev Container e facilita muito o trabalho diário.

1. **Configure SSH uma vez** (no seu computador)
2. **Use no Dev Container** (funciona automaticamente)
3. **Faça push normalmente** (sem precisar digitar credenciais)

Isso é a forma mais simples e funciona para toda a equipe! 🚀

