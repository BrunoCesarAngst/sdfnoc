# 📤 Como Fazer Push das Mudanças

> **⚠️ Este documento foi substituído por [CONFIGURAR_GIT.md](./CONFIGURAR_GIT.md)**
>
> Veja o guia atualizado em: [CONFIGURAR_GIT.md](./CONFIGURAR_GIT.md)

Este documento explica como fazer push das mudanças do Dev Container para o repositório Git.

**📌 Recomendação**: Use SSH! É a forma mais simples e funciona automaticamente.

## 🔐 Autenticação Git

O Dev Container precisa de autenticação para fazer push. Você tem algumas opções:

### Opção 1: Configurar Token GitLab (Recomendado)

1. **Gerar token de acesso pessoal no GitLab**:
   - Acesse: https://gitlab.com/-/user_settings/personal_access_tokens
   - Crie um token com permissões `write_repository`
   - Copie o token

2. **Configurar no container**:
   ```bash
   # Configurar git config (se necessário)
   git config --global user.name "Seu Nome"
   git config --global user.email "seu@email.com"

   # Configurar remote com token
   git remote set-url origin https://oauth2:<SEU_TOKEN>@gitlab.com/unati/torqvueapp.git

   # Ou usar variável de ambiente
   export GITLAB_TOKEN="seu_token"
   git remote set-url origin https://oauth2:$GITLAB_TOKEN@gitlab.com/unati/torqvueapp.git
   ```

3. **Fazer push**:
   ```bash
   git push origin torqapp
   ```

### Opção 2: Usar SSH (Mais Seguro)

1. **Gerar chave SSH** (se ainda não tiver):
   ```bash
   ssh-keygen -t ed25519 -C "seu@email.com"
   ```

2. **Adicionar chave pública no GitLab**:
   - Copie a chave pública: `cat ~/.ssh/id_ed25519.pub`
   - Adicione em: https://gitlab.com/-/profile/keys

3. **Configurar remote SSH**:
   ```bash
   git remote set-url origin git@gitlab.com:unati/torqvueapp.git
   ```

4. **Fazer push**:
   ```bash
   git push origin torqapp
   ```

### Opção 3: Fazer Push Manualmente (Fora do Container)

Se você não conseguir configurar autenticação no container:

1. **Fazer commit no container** (já feito ✅)
2. **Sair do container**
3. **Fazer push localmente**:
   ```bash
   git push origin torqapp
   ```

## 📋 Status Atual

- ✅ **Commit criado**: `feat(devcontainer): adiciona sistema de volumes Docker...`
- ⏳ **Push pendente**: Precisa de autenticação

## 🔍 Verificar Status

```bash
# Ver commits locais
git log --oneline -1

# Ver status
git status

# Ver remote configurado
git remote -v
```

## 💡 Dicas

### Autenticação Temporária

Se você quiser fazer push apenas uma vez sem configurar permanentemente:

```bash
# Usar token diretamente no comando
git push https://oauth2:<SEU_TOKEN>@gitlab.com/unati/torqvueapp.git torqapp
```

### Configurar Credenciais Persistentes

Para não precisar digitar credenciais toda vez:

```bash
# Configurar credential helper
git config --global credential.helper store

# Fazer push (irá pedir credenciais uma vez)
git push origin torqapp

# As credenciais serão salvas para próximos pushes
```

### Usar SSH Key no Dev Container

Se você quiser usar sua chave SSH local no container:

1. **Montar chave SSH no container** (no devcontainer.json):
   ```json
   "mounts": [
     "source=${localWorkspaceFolder}/.ssh,target=/root/.ssh,type=bind"
   ]
   ```

2. **Configurar remote SSH**:
   ```bash
   git remote set-url origin git@gitlab.com:unati/torqvueapp.git
   ```

## 🐛 Troubleshooting

### Erro: "could not read Username"

**Causa**: Não há autenticação configurada.

**Solução**: Use uma das opções acima (token, SSH ou push manual).

### Erro: "Permission denied"

**Causa**: Token ou chave SSH sem permissões adequadas.

**Solução**:
- Verifique se o token tem permissões `write_repository`
- Verifique se a chave SSH está adicionada no GitLab

### Erro: "remote rejected"

**Causa**: Você não tem permissão para fazer push na branch.

**Solução**:
- Verifique se você tem permissão na branch `torqapp`
- Crie uma nova branch se necessário

## ✅ Resumo

**Método Recomendado**:
1. Gerar token GitLab
2. Configurar remote com token
3. Fazer push: `git push origin torqapp`

**Método Alternativo**:
1. Fazer push manualmente fora do container
2. Ou usar SSH (mais seguro)

## 📝 Notas

- O commit já foi criado com sucesso ✅
- O push precisa ser feito com autenticação
- Você pode fazer push manualmente fora do container se preferir
- As credenciais podem ser configuradas no container para próximos pushes

