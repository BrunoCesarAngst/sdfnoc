# 🔄 Refatoração: Script de Desenvolvimento Unificado

## 📋 Problema Identificado

### Situação Anterior

O projeto tinha **dois scripts separados** fazendo praticamente a mesma coisa:

1. **`scripts/dev.sh`** - Script para Linux/macOS (Bash)
2. **`scripts/dev.ps1`** - Script para Windows (PowerShell)

### Por que isso era um problema?

Imagine que você tem **duas receitas de bolo idênticas**, mas uma está escrita em português e outra em inglês. Se você quiser mudar a quantidade de açúcar, precisa alterar **ambas as receitas**. Se esquecer de atualizar uma, as receitas ficam diferentes e isso causa confusão.

No nosso caso:

- **Duplicação de código**: Mesma lógica escrita duas vezes em linguagens diferentes
- **Manutenção difícil**: Qualquer mudança precisa ser feita em dois lugares
- **Risco de divergência**: Os scripts podem ficar diferentes ao longo do tempo
- **Complexidade no package.json**: O script `dev` tinha uma linha gigante tentando executar ambos com vários fallbacks

## ✅ Solução Implementada

### O que foi feito?

Criamos **um único script em Node.js** (`scripts/dev.js`) que funciona em **todos os sistemas operacionais** (Windows, Linux, macOS).

### Por que Node.js?

1. **Já está no projeto**: O projeto já usa Node.js, então não precisa instalar nada novo
2. **Cross-platform nativo**: Node.js funciona igual em todos os sistemas
3. **Padrão do projeto**: Outros scripts já usam Node.js (como `turbo-filters.js`, `health-check.js`)
4. **Sem dependências extras**: Não precisa de ferramentas como `zx` ou `tsx`

## 🔍 Como Funciona o Novo Script

### Estrutura do Script

O script `dev.js` faz as mesmas coisas que os scripts antigos, mas de forma unificada:

#### 1. **Verificação de Dependências**

```javascript
// Verifica se o pnpm está instalado
if (!commandExists("pnpm")) {
  error("pnpm não encontrado...");
}
```

**O que isso faz?**

- Verifica se o comando `pnpm` existe no sistema
- Funciona em Windows, Linux e macOS automaticamente
- Mostra uma mensagem de erro clara se não encontrar

#### 2. **Instalação de Dependências**

```javascript
exec("pnpm install");
```

**O que isso faz?**

- Executa `pnpm install` para instalar todas as dependências do projeto
- É como baixar todos os ingredientes necessários antes de começar a cozinhar

#### 3. **Build dos Packages Essenciais**

```javascript
// Pega os filtros do turbo-filters.js
turboFilters = execSync("node scripts/turbo-filters.js").trim();
// Executa o build
exec(`pnpm turbo build ${turboFilters}`);
```

**O que isso faz?**

- Primeiro, consulta o script `turbo-filters.js` para saber quais packages precisa buildar
- Depois, executa o build apenas desses packages essenciais
- É como preparar os ingredientes base antes de fazer o prato principal

#### 4. **Geração da Safelist**

```javascript
exec("pnpm turbo safelist");
```

**O que isso faz?**

- Gera a lista de classes CSS que o Tailwind precisa manter
- É como criar um índice de todos os ingredientes que você realmente usa

#### 5. **Verificação do Docker**

```javascript
const useDocker = commandExists("docker");
```

**O que isso faz?**

- Verifica se o Docker está instalado
- Se estiver, usa Docker para rodar o ambiente
- Se não estiver, mostra instruções para rodar localmente

#### 6. **Inicialização do Ambiente**

```javascript
if (useDocker) {
  exec("docker-compose up --build -d");
} else {
  // Mostra instruções para rodar localmente
}
```

**O que isso faz?**

- Se Docker estiver disponível: inicia os containers automaticamente
- Se não estiver: mostra como iniciar manualmente

### Funções Auxiliares

O script usa várias funções auxiliares para facilitar o trabalho:

#### `commandExists(command)`

- **O que faz**: Verifica se um comando existe no sistema
- **Como funciona**: Tenta executar o comando e vê se dá erro
- **Por que é importante**: Funciona diferente no Windows (usa `where`) e no Linux/macOS (usa `command -v`)

#### `exec(command, options)`

- **O que faz**: Executa um comando de forma segura
- **Como funciona**: Tenta executar e retorna `true` se der certo, `false` se der erro
- **Por que é importante**: Centraliza o tratamento de erros

#### Funções de Output (`step`, `success`, `warning`, `error`)

- **O que fazem**: Mostram mensagens coloridas no terminal
- **Como funcionam**: Usam códigos ANSI que funcionam em todos os terminais modernos
- **Por que são importantes**: Deixam o output mais fácil de ler e entender

## 📊 Comparação: Antes vs Depois

### Antes (Duplicado)

```
scripts/
  ├── dev.sh      (95 linhas - Bash)
  └── dev.ps1     (103 linhas - PowerShell)

Total: 198 linhas de código duplicado
```

### Depois (Unificado)

```
scripts/
  └── dev.js      (180 linhas - Node.js)

Total: 180 linhas de código único
```

### Benefícios

1. **-18 linhas de código** (mesmo com mais funcionalidades)
2. **1 arquivo para manter** em vez de 2
3. **Funciona em todos os sistemas** sem fallbacks complicados
4. **Mais fácil de debugar** (uma única fonte de verdade)

## 🎯 Vantagens da Solução

### 1. **Manutenibilidade**

- **Antes**: Mudança precisa ser feita em 2 lugares
- **Depois**: Mudança feita em 1 lugar apenas

### 2. **Consistência**

- **Antes**: Scripts podem divergir ao longo do tempo
- **Depois**: Impossível divergir (é o mesmo código)

### 3. **Simplicidade**

- **Antes**: package.json tinha uma linha complexa com múltiplos fallbacks
- **Depois**: `"dev": "node scripts/dev.js"` - simples e direto

### 4. **Cross-Platform**

- **Antes**: Dependia de ter Bash (Linux/macOS) ou PowerShell (Windows)
- **Depois**: Funciona em qualquer sistema com Node.js

### 5. **Padrão do Projeto**

- **Antes**: Misturava Bash, PowerShell e Node.js
- **Depois**: Tudo em Node.js, seguindo o padrão dos outros scripts

## 🔧 Como Usar

### Uso Normal

```bash
pnpm dev
```

Isso executa o script `dev.js` automaticamente.

### Execução Direta

```bash
node scripts/dev.js
```

## 📝 Notas Técnicas

### Por que não usar `zx` ou `tsx`?

1. **`zx`**: Adiciona uma dependência extra desnecessária
2. **`tsx`**: Requer TypeScript e compilação
3. **Node.js nativo**: Já está no projeto, funciona perfeitamente

### Compatibilidade

O script usa apenas APIs nativas do Node.js:

- `child_process.execSync` - Para executar comandos
- `fs.existsSync` - Para verificar arquivos
- `path.join` - Para trabalhar com caminhos (funciona em todos os sistemas)
- `url.fileURLToPath` - Para obter caminhos em módulos ES

### Tratamento de Erros

O script para na primeira etapa crítica que falhar:

- Se `pnpm` não estiver instalado → **ERRO** (não pode continuar)
- Se `pnpm install` falhar → **ERRO** (não pode continuar)
- Se o build falhar → **ERRO** (não pode continuar)
- Se a safelist falhar → **AVISO** (pode continuar, mas avisa)
- Se Docker não estiver disponível → **AVISO** (mostra instruções alternativas)

## 🚀 Status da Refatoração

### ✅ Scripts Antigos Removidos

Os scripts `dev.sh` e `dev.ps1` foram **removidos** após a confirmação de que o novo script `dev.js` funciona corretamente em todos os ambientes (Windows, Linux, macOS).

### 📁 Estrutura Atual

```
scripts/
  └── dev.js      (Script unificado, cross-platform)
```

Todas as referências nos documentos foram atualizadas para refletir o uso do novo script.

### Melhorias Futuras

1. Adicionar opções de linha de comando (ex: `--skip-docker`, `--skip-build`)
2. Adicionar modo verbose para debug
3. Adicionar cache de verificações para acelerar execuções subsequentes

## 📚 Referências

- [Node.js Child Process](https://nodejs.org/api/child_process.html)
- [Node.js File System](https://nodejs.org/api/fs.html)
- [ANSI Color Codes](https://en.wikipedia.org/wiki/ANSI_escape_code)
