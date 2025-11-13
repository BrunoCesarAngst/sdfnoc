# 🔒 Segurança SSH - Por Que Não Guardar Chaves no Repositório

## ⚠️ NUNCA Guarde Chaves SSH no Repositório!

### ❌ O Que NÃO Fazer

- ❌ **NÃO** commite chaves SSH privadas (`.ssh/id_ed25519`, `.ssh/id_rsa`)
- ❌ **NÃO** commite chaves SSH públicas no repositório (`.ssh/id_ed25519.pub`, `.ssh/id_rsa.pub`)
- ❌ **NÃO** crie arquivos de configuração SSH no repositório com chaves
- ❌ **NÃO** guarde chaves em variáveis de ambiente commitadas

### ✅ Por Que Não?

1. **Segurança**:
   - Chaves privadas nunca devem ser compartilhadas
   - Se uma chave privada vazar, qualquer pessoa pode acessar seus repositórios
   - Chaves no repositório podem ser acessadas por qualquer pessoa com acesso ao repositório

2. **Individualidade**:
   - Cada desenvolvedor deve ter sua própria chave SSH
   - Chaves são pessoais e não devem ser compartilhadas
   - Cada desenvolvedor deve gerenciar suas próprias chaves

3. **Desnecessário**:
   - O Dev Container usa SSH Agent Forwarding automaticamente
   - Chaves do host são usadas automaticamente no container
   - Não precisa copiar ou guardar chaves no repositório

4. **Melhores Práticas**:
   - Chaves devem ficar apenas no computador do desenvolvedor
   - Dev Containers devem usar SSH Agent Forwarding
   - Cada desenvolvedor configura suas próprias chaves

## ✅ Solução: SSH Agent Forwarding

O Dev Container está configurado para usar **SSH Agent Forwarding**:

### Como Funciona

1. **Chaves ficam no host** (seu computador):
   - Chaves SSH são armazenadas em `~/.ssh/` no seu computador
   - Chaves são adicionadas ao SSH Agent do host
   - Chaves nunca são copiadas para o container

2. **Container usa chaves via Agent**:
   - O Dev Container monta o SSH Agent do host
   - O container acessa as chaves do host via socket
   - Chaves não ficam armazenadas no container

3. **Funciona automaticamente**:
   - Quando você abre o Dev Container, as chaves estão disponíveis
   - Não precisa configurar nada adicional
   - Funciona toda vez que você abre o container

### Configuração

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
- ✅ Chaves nunca sejam copiadas para o container
- ✅ Mais seguro e simples

## 🔐 O Que Fazer

### 1. Configure SSH no Seu Computador

```bash
# Gerar chave SSH (no host)
ssh-keygen -t ed25519 -C "seu@email.com"

# Adicionar chave no GitLab
# (copie ~/.ssh/id_ed25519.pub e adicione no GitLab)

# Adicionar chave ao SSH Agent
ssh-add ~/.ssh/id_ed25519
```

### 2. O Dev Container Usa Automaticamente

Quando você abre o Dev Container:
- ✅ Chaves do host ficam disponíveis automaticamente
- ✅ Não precisa fazer nada adicional
- ✅ Funciona toda vez

### 3. Configure Git para Usar SSH

```bash
# Dentro do container
git remote set-url origin git@gitlab.com:unati/torqvueapp.git

# Testar
ssh -T git@gitlab.com

# Fazer push
git push origin torqapp
```

## 📋 Checklist de Segurança

- [ ] Chaves SSH estão apenas no seu computador (`~/.ssh/`)
- [ ] Chaves privadas nunca foram commitadas no repositório
- [ ] Chaves públicas não estão no repositório
- [ ] SSH Agent está configurado no host
- [ ] Dev Container usa SSH Agent Forwarding
- [ ] Cada desenvolvedor tem suas próprias chaves
- [ ] Chaves estão adicionadas no GitLab
- [ ] Chaves têm senha (opcional, mas recomendado)

## 🚨 Se Você Commitou Chaves por Engano

Se você commitou chaves SSH no repositório por engano:

1. **Remova as chaves do repositório**:
   ```bash
   git rm .devcontainer/.ssh/*
   git commit -m "Remove SSH keys from repository"
   git push
   ```

2. **Revogue as chaves no GitLab**:
   - Acesse: https://gitlab.com/-/profile/keys
   - Remova as chaves que foram commitadas
   - Gere novas chaves

3. **Gere novas chaves**:
   ```bash
   ssh-keygen -t ed25519 -C "seu@email.com"
   ```

4. **Adicione novas chaves no GitLab**:
   - Adicione a nova chave pública no GitLab
   - Adicione ao SSH Agent: `ssh-add ~/.ssh/id_ed25519`

5. **Limpe o histórico do Git** (se necessário):
   ```bash
   # Use git-filter-repo ou BFG Repo-Cleaner
   # para remover chaves do histórico do Git
   ```

## ✅ Resumo

- ❌ **NÃO** guarde chaves SSH no repositório
- ✅ **USE** SSH Agent Forwarding (já configurado)
- ✅ **CONFIGURE** SSH no seu computador (uma vez)
- ✅ **FUNCIONE** automaticamente no Dev Container

**Use SSH Agent Forwarding!** É a forma mais segura e simples. 🚀

## 📚 Mais Informações

- [SSH_SETUP.md](./SSH_SETUP.md) - Guia completo para configurar SSH
- [CONFIGURAR_GIT.md](./CONFIGURAR_GIT.md) - Guia completo de Git
- [GitLab SSH Keys](https://docs.gitlab.com/ee/ssh/) - Documentação oficial do GitLab

