# 🔧 Guia de Configuração do GitLab - Torq Design System

Este documento explica todas as configurações que você precisa fazer no GitLab para que o projeto funcione corretamente com CI/CD (Integração e Entrega Contínua).

---

## 📚 O que é CI/CD?

**CI/CD** significa **Continuous Integration** (Integração Contínua) e **Continuous Deployment** (Entrega Contínua). É como ter um "robô" que:

1. **Automaticamente testa** seu código quando você faz commit
2. **Verifica a qualidade** do código (formatação, erros)
3. **Builda** os pacotes automaticamente
4. **Publica** o projeto (se tudo estiver OK)

Imagine que você está construindo uma casa: o CI/CD é como ter um inspetor que verifica automaticamente se tudo está correto antes de você entregar a casa.

---

## ⚠️ IMPORTANTE: Variáveis de Ambiente

**NUNCA coloque tokens ou senhas no arquivo `.env` ou no código!**

As variáveis de ambiente devem ser configuradas **APENAS** no GitLab:

- Settings → CI/CD → Variables

Por quê? Porque arquivos `.env` podem ser commitados no Git por engano, expondo suas credenciais!

---

## 📋 Configurações Necessárias

### 1. ✅ Arquivo `.gitlab-ci.yml`

O arquivo `.gitlab-ci.yml` já foi criado na raiz do projeto. Este arquivo é como um "manual de instruções" que diz ao GitLab o que fazer em cada etapa.

**O que ele faz:**

- Executa testes automaticamente
- Verifica se o código está formatado corretamente
- Builda os pacotes
- Executa testes visuais (Chromatic)
- Publica o Storybook (opcional)

**Você não precisa fazer nada** - o arquivo já está pronto!

---

### 2. ⚙️ Variáveis de Ambiente

As variáveis de ambiente são como "senhas e configurações secretas" que o GitLab precisa para executar certas tarefas.

#### Como Configurar:

1. Vá no GitLab para o seu projeto
2. Clique em **Settings** (Configurações) → **CI/CD**
3. Expanda a seção **Variables**
4. Clique em **Add variable** (Adicionar variável)

#### Variáveis Obrigatórias:

##### `CHROMATIC_PROJECT_TOKEN` (Opcional mas Recomendado)

**O que é:** Token do Chromatic para testes visuais

**Como obter:**

1. Acesse [Chromatic](https://www.chromatic.com/)
2. Crie uma conta ou faça login
3. Crie um novo projeto
4. Copie o token do projeto (ex: `chpt_78218fe1c478c58`)

**Como configurar no GitLab:**

- **Key**: `CHROMATIC_PROJECT_TOKEN`
- **Value**: O token que você copiou
- **Type**: Variable
- **Protected**: ✅ (marcar se quiser proteger)
- **Masked**: ✅ (marcar para esconder o valor)

**⚠️ IMPORTANTE:**

- **NÃO** coloque no arquivo `.env`!
- O token deve ser configurado **APENAS** no GitLab (Settings → CI/CD → Variables)

**O que acontece se não configurar:**

- Os testes visuais serão pulados (mas o pipeline continua funcionando)

#### Variáveis Opcionais:

##### `NPM_TOKEN` (Apenas se quiser publicar no NPM)

**O que é:** Token para publicar pacotes no NPM registry

**Quando usar:** Se você quiser que o GitLab publique automaticamente os pacotes no NPM quando criar uma tag

**Como obter:**

1. Acesse [npmjs.com](https://www.npmjs.com/)
2. Faça login
3. Vá em **Access Tokens**
4. Crie um novo token com permissão de publicação

**Como configurar no GitLab:**

- **Key**: `NPM_TOKEN`
- **Value**: O token do NPM
- **Type**: Variable
- **Protected**: ✅
- **Masked**: ✅

**⚠️ IMPORTANTE:**

- **NUNCA** coloque o token no arquivo `.env` ou no código!
- Configure **APENAS** no GitLab

---

### 3. 🛡️ Proteção de Branches

A proteção de branches é como colocar um "guardião" que impede mudanças diretas em branches importantes.

#### Configurar Proteção:

1. Vá em **Settings** → **Repository**
2. Expanda a seção **Protected branches**

#### Branches que DEVEM ser protegidas:

##### `main` (Produção)

**Configurações recomendadas:**

- ✅ **Allowed to merge**: Manter (ou definir roles específicos)
- ✅ **Allowed to push**: Ninguém (ninguém pode fazer push direto)
- ✅ **Allowed to force push**: ❌ (nunca permitir)
- ✅ **Allowed to delete**: ❌ (nunca permitir)
- ✅ **Code owner approval required**: ✅ (se você tem CODEOWNERS)

**Por quê:** A branch `main` é a versão estável e de produção. Ninguém deve poder mexer diretamente nela.

##### `develop` (Desenvolvimento)

**Configurações recomendadas:**

- ✅ **Allowed to merge**: Manter (ou Developer+)
- ⚠️ **Allowed to push**: Developer+ (ou manter se preferir)
- ✅ **Allowed to force push**: ❌
- ✅ **Allowed to delete**: ❌

**Por quê:** A branch `develop` é onde as features são integradas. É importante que mudanças sejam feitas via Merge Requests.

---

### 4. 🔄 Configuração de Merge Requests (MR)

Os Merge Requests são como "pedidos de aprovação" antes de uma mudança ser aceita.

#### Configurações Recomendadas:

1. Vá em **Settings** → **Merge requests**

**Configurações importantes:**

- ✅ **Merge method**: Merge commit (ou preferência da equipe)
- ✅ **Merge commit message template**: Manter padrão
- ✅ **Squash commits when merging**: Opcional (consolida commits em um só)
- ✅ **Delete source branch after merge**: ✅ (recomendado para limpeza)
- ✅ **Merge checks**: Habilitar verificações do pipeline
- ✅ **Merge only if pipeline succeeds**: ✅ (OBRIGATÓRIO)
- ✅ **Merge only when all discussions are resolved**: ✅ (recomendado)

**O que isso faz:**

- Garante que código com erros não seja mergeado
- Mantém o histórico limpo
- Força revisão de código

---

### 5. 🏃 Configuração de Runners

Runners são as "máquinas" que executam os jobs do CI/CD.

#### Tipos de Runners:

##### Shared Runners (Compartilhados)

**O que é:** Runners compartilhados por todos os projetos do GitLab

**Como habilitar:**

1. Vá em **Settings** → **CI/CD**
2. Expanda **Runners**
3. Verifique se os **Shared runners** estão habilitados

**Vantagens:**

- Já configurados
- Não precisa manter
- Funciona imediatamente

**Desvantagens:**

- Podem ter limites de uso
- Menos controle

##### Specific Runners (Específicos)

**O que é:** Runners dedicados apenas ao seu projeto

**Quando usar:** Se você precisa de mais controle ou recursos específicos

**Como configurar:**

1. Vá em **Settings** → **CI/CD** → **Runners**
2. Clique em **New instance runner**
3. Siga as instruções para instalar o runner

**Para este projeto:**

- **Image recomendada**: `node:22.21.1` (já configurado no `.gitlab-ci.yml`)
- **Tags**: Você pode adicionar tags para organizar runners (ex: `docker`, `linux`)

---

### 6. 📊 Configuração de Relatórios e Artefatos

O GitLab pode armazenar relatórios de testes, cobertura de código, etc.

#### Cobertura de Código:

1. Vá em **Settings** → **CI/CD**
2. Expanda **General pipelines**
3. Em **Test coverage parsing**, adicione: `/Lines\s*:\s*(\d+\.\d+)%/`

**O que isso faz:** Mostra a porcentagem de cobertura de testes no GitLab

**Onde ver:**

- Na página do Merge Request
- Na seção de **CI/CD** → **Pipelines**

#### Artefatos:

Os artefatos são arquivos gerados durante o pipeline (ex: Storybook buildado, relatórios).

**Já configurado no `.gitlab-ci.yml`:**

- ✅ Relatórios de cobertura (em `apps/docs/coverage/`)
- ✅ Storybook buildado (em `apps/docs/storybook-static/`)
- ✅ Pacotes buildados (em `packages/*/dist/`)

**Onde acessar:**

- Na página do pipeline, clique em um job
- Procure a seção **Artifacts** ou **Browse**

---

### 7. 🏷️ Configuração de Tags e Releases

As tags são como "marcadores" de versões específicas do projeto.

#### Criar Tag Manualmente:

```bash
# No terminal local
git tag v0.1.0
git push origin v0.1.0
```

#### Criar Release no GitLab:

1. Vá em **Repository** → **Tags**
2. Clicar nos três pontos ao lado de uma tag
3. Selecione **Create release**
4. Preencha:
   - **Release title**: `v0.1.0`
   - **Release notes**: Descrição das mudanças (copie do CHANGELOG.md)
5. Criar release

**O que acontece:**

- O pipeline executa com a tag
- O Storybook é buildado e pode ser publicado
- Uma release é criada no GitLab

---

### 8. 🔔 Notificações (Opcional)

Você pode configurar notificações para saber quando o pipeline falha ou tem sucesso.

#### Configurar Notificações:

1. Vá em **Settings** → **Notifications**
2. Configure suas preferências:
   - Email quando pipeline falha
   - Email quando pipeline tem sucesso
   - Slack (se configurado)
   - etc.

---

## 📝 Resumo das Configurações

### ✅ O que você PRECISA fazer:

1. **Criar variável `CHROMATIC_PROJECT_TOKEN`** (se quiser testes visuais)
   - Settings → CI/CD → Variables → Add variable
   - **NÃO** coloque no `.env`!

2. **Proteger as branches `main` e `develop`**
   - Settings → Repository → Protected branches

3. **Configurar Merge Requests**
   - Settings → Merge requests
   - Marcar "Merge only if pipeline succeeds"

### ⚙️ O que já está configurado:

1. ✅ Arquivo `.gitlab-ci.yml` criado
2. ✅ Stages do pipeline definidos
3. ✅ Jobs de lint, test, build configurados
4. ✅ Artefatos configurados
5. ✅ Cobertura de código configurada

### 🎯 O que é opcional:

1. ⚠️ Publicação automática no NPM (requer `NPM_TOKEN`)
2. ⚠️ Deploy do Storybook no GitLab Pages
3. ⚠️ Specific runners (shared runners já funcionam)

---

## 🚀 Como Testar

### 1. Fazer um Commit e Push

```bash
# Criar uma branch
git checkout -b test/ci-cd

# Fazer uma mudança pequena (ex: adicionar comentário)
# ... edite um arquivo ...

# Commit e push
git add .
git commit -m "test: verifica configuração do CI/CD"
git push origin test/ci-cd
```

### 2. Criar Merge Request

1. No GitLab, vá em **Merge Requests** → **New Merge Request**
2. Selecione sua branch → `develop`
3. Crie o MR

### 3. Observar o Pipeline

1. No MR, você verá uma seção **CI/CD**
2. Clique para ver o pipeline em execução
3. Observe os jobs executando:
   - ✅ `lint:format`
   - ✅ `lint:eslint`
   - ✅ `test:unit`
   - ✅ `build:packages`
   - etc.

### 4. Verificar Resultados

- Se tudo estiver verde ✅, o pipeline passou!
- Se algo estiver vermelho ❌, clique no job para ver o erro

---

## 🔍 Troubleshooting (Solução de Problemas)

### Pipeline não executa

**Problema:** O pipeline não inicia quando você faz push

**Soluções:**

1. Verificar se o arquivo `.gitlab-ci.yml` está na raiz do projeto
2. Verificar se os Shared Runners estão habilitados
3. Verificar se há erros de sintaxe no `.gitlab-ci.yml`

### Job falha com erro de pnpm

**Problema:** Erro como "pnpm: command not found"

**Solução:**

- O `.gitlab-ci.yml` já configura o pnpm automaticamente
- Se ainda falhar, verifique se a versão do Node.js está correta (22.21.1)

### Chromatic falha

**Problema:** Job `visual-test:chromatic` falha

**Soluções:**

1. Verificar se `CHROMATIC_PROJECT_TOKEN` está configurado no GitLab (Settings → CI/CD → Variables)
2. **NÃO** configure no `.env` - deve ser no GitLab!
3. Verificar se o token está correto
4. O job está configurado com `allow_failure: true`, então não quebra o pipeline

### Build falha

**Problema:** Job `build:packages` falha

**Soluções:**

1. Verificar se há erros de TypeScript
2. Verificar se todas as dependências estão instaladas
3. Ver os logs do job para mais detalhes

### Cobertura não aparece

**Problema:** Relatório de cobertura não é exibido

**Soluções:**

1. Verificar se o formato está correto no GitLab (Settings → CI/CD → Test coverage parsing)
2. Verificar se o arquivo `apps/docs/coverage/lcov.info` está sendo gerado
3. Verificar os artefatos do job `test:unit`

---

## 📚 Recursos Adicionais

- [Documentação do GitLab CI/CD](https://docs.gitlab.com/ee/ci/)
- [Guia de Variáveis de Ambiente](https://docs.gitlab.com/ee/ci/variables/)
- [Proteção de Branches](https://docs.gitlab.com/ee/user/project/protected_branches.html)
- [Chromatic Documentation](https://www.chromatic.com/docs/)

---

## ⚠️ LEMBRE-SE: Segurança

**NUNCA faça:**

- ❌ Colocar tokens no arquivo `.env` e commitar
- ❌ Colocar tokens diretamente no código
- ❌ Compartilhar tokens em mensagens ou emails

**SEMPRE faça:**

- ✅ Configurar tokens no GitLab (Settings → CI/CD → Variables)
- ✅ Marcar tokens como "Masked" e "Protected"
- ✅ Usar variáveis de ambiente no CI/CD

---

**Última atualização:** 2025-01-27
