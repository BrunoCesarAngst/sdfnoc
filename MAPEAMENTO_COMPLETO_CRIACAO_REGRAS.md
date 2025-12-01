# 📋 Mapeamento Completo: Processo de Criação de Regras

**Versão:** 1.0
**Data:** 2025-12-01
**Autor:** Análise Completa do Sistema Torq

---

## 🎯 ÍNDICE

1. [Visão Geral](#1-visão-geral)
2. [Fluxo Completo Passo a Passo](#2-fluxo-completo-passo-a-passo)
3. [Formulário Principal - Campos e Configurações](#3-formulário-principal)
4. [Sistema de Escopos](#4-sistema-de-escopos)
5. [Editor de Árvore de Instruções](#5-editor-de-árvore-de-instruções)
6. [Tipos de Instruções Disponíveis](#6-tipos-de-instruções-disponíveis)
7. [JSON Editor](#7-json-editor)
8. [Atalhos de Teclado](#8-atalhos-de-teclado)
9. [Sistema de Clipboard](#9-sistema-de-clipboard)
10. [Validações e Regras](#10-validações-e-regras)
11. [Persistência e Armazenamento](#11-persistência-e-armazenamento)

---

## 1. VISÃO GERAL

### O que é uma Regra?

Uma **Regra de Negócio** no sistema Torq é uma estrutura hierárquica que define comportamentos e validações para entidades do sistema. Ela é composta por:

- **Metadados da Regra** (código, nome, status, entidade)
- **Escopos** (regiões/contextos onde aplica)
- **Árvore de Instruções** (lógica de negócio hierárquica)
- **JSON Estruturado** (representação técnica)

### Estrutura Completa de uma Regra

```typescript
interface Regra {
  id: number; // ID único (gerado automaticamente)
  uuid: string; // UUID único
  codigo: number; // Código numérico da regra
  nome: string; // Nome descritivo
  conteudo: string; // JSON string com a árvore de instruções
  desabilitada: boolean; // Status ativo/inativo
  escopos: RegraEscopo[]; // Lista de escopos (pode estar vazia)
  entidade: RegraEntidadeResumo | null; // Entidade vinculada (obrigatória)
}
```

---

## 2. FLUXO COMPLETO PASSO A PASSO

### 2.1. Acesso ao Editor

**Rota:** `/torq/regras/nova` (nova regra) ou `/torq/regras/:codigo` (editar)

**Como acessar:**

1. Na lista de regras (`/torq/regras`), clique em **"Nova regra"**
2. Ou clique em **"Editar"** em uma regra existente
3. Ou dê duplo clique em uma regra na lista

**Componente:** `EditorRegrasPage.vue`

---

### 2.2. Preenchimento do Formulário Principal

#### **Passo 1: Código da Regra**

- **Campo:** `Código`
- **Tipo:** `number`
- **Obrigatório:** ✅ SIM
- **Validação:** Deve ser um número único
- **Exemplo:** `101`, `501`, `9999`

#### **Passo 2: Nome da Regra**

- **Campo:** `Nome`
- **Tipo:** `string`
- **Obrigatório:** ✅ SIM
- **Validação:** Texto não vazio
- **Exemplo:** `"Validação de Frete Grátis"`

#### **Passo 3: Status da Regra**

- **Campo:** `Desabilitada`
- **Tipo:** `boolean` (checkbox)
- **Obrigatório:** ❌ NÃO (padrão: `false`)
- **Significado:**
  - ☑️ Marcado = Regra **desabilitada** (não será executada)
  - ☐ Desmarcado = Regra **ativa** (será executada)

#### **Passo 4: Entidade Vinculada**

- **Campo:** `Entidade vinculada`
- **Tipo:** `Select/Combo` (objeto)
- **Obrigatório:** ✅ SIM
- **Opções:** Lista de todas as entidades disponíveis
- **Formato:** `{ id: number, uuid: string, nome: string, especializacao: string | null }`
- **Exemplo:** `"mission-critical convergence"`

#### **Passo 5: Especialização (Readonly)**

- **Campo:** `Especialização`
- **Tipo:** `string` (readonly - preenchido automaticamente)
- **Obrigatório:** ❌ NÃO
- **Fonte:** Preenchido automaticamente baseado na entidade selecionada
- **Exemplo:** `"MGG"`, `null`

---

### 2.3. Configuração de Escopos

**Localização:** Seção "Escopos" no formulário

#### **Escopos Disponíveis:**

| ID  | Código | Nome      | Descrição                      |
| --- | ------ | --------- | ------------------------------ |
| 1   | 100    | **LATAM** | América Latina                 |
| 2   | 200    | **EMEA**  | Europa, Oriente Médio e África |
| 3   | 300    | **APAC**  | Ásia-Pacífico                  |
| 4   | 400    | **NORTE** | América do Norte               |

#### **Processo de Adicionar Escopo:**

1. **Preencher Código do Escopo**
   - Digite o código numérico (ex: `100`, `200`)
   - Códigos válidos: `100`, `200`, `300`, `400`

2. **Preencher Nome do Escopo**
   - Digite o nome (ex: `LATAM`, `EMEA`)
   - Nomes válidos: `LATAM`, `EMEA`, `APAC`, `NORTE`

3. **Clicar em "Adicionar"**
   - O escopo é adicionado à lista
   - Campos são limpos automaticamente

#### **Processo de Remover Escopo:**

1. Na tabela de escopos, clique em **"Remover"** na linha desejada
2. O escopo é removido da lista

#### **Possibilidades de Configuração:**

- ✅ **Sem Escopos** (`[]`) = Regra **Global** (aplica em todas as regiões)
- ✅ **1 Escopo** = Regra **Regional** (aplica apenas na região especificada)
- ✅ **Múltiplos Escopos** = Regra **Multi-Regional** (aplica nas regiões especificadas)

**Exemplos:**

```typescript
// Regra Global (sem escopos)
escopos: [];

// Regra Regional (apenas LATAM)
escopos: [{ id: 1, codigo: 100, nome: "LATAM" }];

// Regra Multi-Regional (LATAM + EMEA + APAC)
escopos: [
  { id: 1, codigo: 100, nome: "LATAM" },
  { id: 2, codigo: 200, nome: "EMEA" },
  { id: 3, codigo: 300, nome: "APAC" },
];
```

---

### 2.4. Construção da Árvore de Instruções

**Localização:** Seção "Árvore de Instruções" (abaixo do formulário)

#### **Métodos de Criação:**

##### **Método 1: Menu de Contexto (Botão Direito)**

1. Clique com o botão direito na raiz da árvore (ou em um nó existente)
2. Selecione o tipo de instrução desejado
3. Preencha o formulário do diálogo
4. Confirme

##### **Método 2: Menu da Raiz**

1. Clique no botão **"+"** ao lado da raiz
2. Selecione o tipo de instrução
3. Preencha e confirme

##### **Método 3: Edição Inline (Duplo Clique)**

1. Dê duplo clique em um nó editável
2. Edite os campos diretamente na árvore
3. Pressione Enter para salvar

---

### 2.5. Salvamento da Regra

**Atalho:** `Ctrl+S` ou botão **"Salvar"**

**Processo:**

1. Validações são executadas:
   - ✅ Formulário completo e válido
   - ✅ Entidade vinculada
   - ✅ Árvore de instruções válida
   - ✅ JSON válido (se editado manualmente)
2. Regra é salva no store (via `regraStore.salvar()`)
3. Persistência em `localStorage` (via `RegraServiceMock`)
4. Notificação de sucesso é exibida
5. Redirecionamento para a página de detalhes (se nova regra)

---

## 3. FORMULÁRIO PRINCIPAL - CAMPOS E CONFIGURAÇÕES

### 3.1. Estrutura Completa do Formulário

```typescript
interface FormularioRegra {
  id?: number; // Obrigatório apenas para edição
  uuid?: string; // Gerado automaticamente
  codigo: number; // ✅ OBRIGATÓRIO
  nome: string; // ✅ OBRIGATÓRIO
  desabilitada: boolean; // Padrão: false
  escopos: RegraEscopo[]; // Padrão: []
  entidade: RegraEntidadeResumo | null; // ✅ OBRIGATÓRIO
  conteudo: string; // JSON string com árvore
}
```

### 3.2. Campos Detalhados

| Campo              | Tipo             | Obrigatório | Validação                | Valor Padrão        |
| ------------------ | ---------------- | ----------- | ------------------------ | ------------------- |
| **Código**         | `number`         | ✅ SIM      | Número único             | -                   |
| **Nome**           | `string`         | ✅ SIM      | Texto não vazio          | -                   |
| **Desabilitada**   | `boolean`        | ❌ NÃO      | -                        | `false`             |
| **Entidade**       | `object`         | ✅ SIM      | Deve existir na lista    | `null`              |
| **Especialização** | `string \| null` | ❌ NÃO      | Readonly                 | Baseado na entidade |
| **Escopos**        | `RegraEscopo[]`  | ❌ NÃO      | Array de escopos válidos | `[]`                |

---

## 4. SISTEMA DE ESCOPOS

### 4.1. Interface de Escopo

```typescript
interface RegraEscopo {
  id: number; // ID único do escopo
  codigo: number; // Código do escopo (100, 200, 300, 400)
  nome: string; // Nome do escopo (LATAM, EMEA, APAC, NORTE)
}
```

### 4.2. Escopos Pré-Definidos

| ID  | Código | Nome  | Região                         |
| --- | ------ | ----- | ------------------------------ |
| 1   | 100    | LATAM | América Latina                 |
| 2   | 200    | EMEA  | Europa, Oriente Médio e África |
| 3   | 300    | APAC  | Ásia-Pacífico                  |
| 4   | 400    | NORTE | América do Norte               |

### 4.3. Processo de Gerenciamento de Escopos

#### **Adicionar Escopo:**

1. Preencha o código (ex: `100`)
2. Preencha o nome (ex: `LATAM`)
3. Clique em **"Adicionar"**
4. Escopo aparece na tabela abaixo

#### **Remover Escopo:**

1. Localize o escopo na tabela
2. Clique em **"Remover"**
3. Escopo é removido da lista

### 4.4. Comportamento dos Escopos

- **Array vazio (`[]`)**: Regra **GLOBAL** - aplica em todas as regiões
- **1 escopo**: Regra **REGIONAL** - aplica apenas na região especificada
- **Múltiplos escopos**: Regra **MULTI-REGIONAL** - aplica nas regiões especificadas

---

## 5. EDITOR DE ÁRVORE DE INSTRUÇÕES

### 5.1. Estrutura da Árvore

A árvore de instruções é uma estrutura hierárquica de nós, onde cada nó representa uma instrução ou bloco lógico:

```
Raiz
├── Expressão Condicional (se)
│   ├── Então (bloco)
│   │   ├── Atribuição
│   │   └── Restrição
│   └── Senão (bloco)
│       └── Atribuição
├── Iteração (para cada)
│   └── Bloco de iteração
│       └── Atribuição
└── Definição de Tabela
```

### 5.2. Interface do Nó

```typescript
interface RuleTreeNode {
  id: string; // ID único (ex: "001", "e-001")
  label: string; // Texto exibido (ex: "Se (Atributo == Valor)")
  tipo:
    | "ExpressaoCondicional" // Tipo da instrução
    | "Atribuicao"
    | "Restricao"
    | "Iteracao"
    | "DefinicaoTabela"
    | "DefinicaoEstadosPossiveis"
    | "bloco";
  icon: string; // Ícone do tipo
  comentario?: string | null; // Comentário opcional
  comentado?: boolean; // Se a instrução está comentada
  children?: RuleTreeNode[]; // Nós filhos
  // Campos específicos por tipo
  atributoId?: number | string;
  atributoNome?: string;
  operador?: string;
  valor?: string | { de?: string; ate?: string };
  // ... outros campos
}
```

### 5.3. Sistema de IDs Automáticos

O sistema gera IDs automaticamente seguindo padrões:

- **Instruções normais:** `001`, `002`, `003`, ...
- **Blocos "então":** `e-001`, `e-002`, ...
- **Blocos "senão":** `s-001`, `s-002`, ...
- **Blocos de iteração:** `i-001`, `i-002`, ...

### 5.4. Funcionalidades do Editor

#### **Busca na Árvore:**

- Campo de busca acima da árvore
- Realça nós que contêm o termo buscado
- Fade-out automático após 2 segundos

#### **Menu de Contexto:**

- Clique com botão direito em qualquer nó
- Opções disponíveis:
  - Adicionar instrução (6 tipos)
  - Editar instrução
  - Remover instrução
  - Copiar (Ctrl+C)
  - Recortar (Ctrl+X)
  - Colar antes (Ctrl+V)
  - Colar depois
  - Colar como filho
  - Duplicar (Ctrl+D)

#### **Edição Inline:**

- Duplo clique em um nó editável
- Edição segmentada dos campos
- Enter para salvar, Escape para cancelar

---

## 6. TIPOS DE INSTRUÇÕES DISPONÍVEIS

### 6.1. ATRIBUIÇÃO (Atribuicao)

**Descrição:** Atribui um valor a um atributo.

**Diálogo:** `TorqInstructionAssignmentDialog`

**Campos:**

- **Atributo** (obrigatório): Selecionar da lista de atributos disponíveis
- **Valor** (obrigatório):
  - Para tipos `BOOLEAN`: Escolher entre "Verdadeiro" ou "Falso"
  - Para outros tipos: Campo de texto livre
- **Comentário** (opcional): Texto descritivo
- **Marcar como comentada** (opcional): Checkbox

**Exemplo de Label:**

```
Atribuir: Nome = "João Silva"
```

**Operadores:** N/A (usa atribuição direta)

---

### 6.2. EXPRESSÃO CONDICIONAL (ExpressaoCondicional)

**Descrição:** Cria uma condição "se" com blocos "então" e "senão".

**Diálogo:** `TorqInstructionExpressionDialog`

**Campos:**

- **Atributo** (opcional): Selecionar atributo para compor o rótulo
- **Operador** (obrigatório): Ver seção de operadores abaixo
- **Valor** (obrigatório): Valor para comparação
- **Comentário** (opcional): Texto descritivo
- **Marcar como comentada** (opcional): Checkbox

**Exemplo de Label:**

```
Se (Velocidade >= 100)
```

**Estrutura:**

```
Expressão Condicional
├── Então (bloco obrigatório)
│   └── [instruções]
└── Senão (bloco opcional)
    └── [instruções]
```

**Operadores Disponíveis:**

- `==` - Igual
- `!=` - Diferente
- `>` - Maior que
- `<` - Menor que
- `>=` - Maior ou igual
- `<=` - Menor ou igual
- `IN` - Contido em (lista)
- `NOT IN` - Não contido em (lista)

---

### 6.3. RESTRIÇÃO (Restricao)

**Descrição:** Define uma restrição de valor para um atributo.

**Diálogo:** `TorqInstructionRestrictionDialog`

**Campos:**

- **Atributo** (obrigatório): Selecionar da lista
- **Operador** (obrigatório): Ver seção de operadores abaixo
- **Valor permitido** (obrigatório): Valor restrito
- **Estado padrão** (opcional): Valor exibido quando restrição ativa
- **Comentário** (opcional): Texto descritivo
- **Marcar como comentada** (opcional): Checkbox

**Exemplo de Label:**

```
Restringir: Idade >= 18
```

**Operadores Disponíveis:**

- `=` - Igual
- `!=` - Diferente
- `>` - Maior que
- `<` - Menor que
- `>=` - Maior ou igual
- `<=` - Menor ou igual
- `IN` - Contido em
- `NIN` - Não contido em

---

### 6.4. ITERAÇÃO (Iteracao)

**Descrição:** Itera sobre um intervalo de valores.

**Diálogo:** `TorqInstructionIterationDialog`

**Campos:**

- **Valor inicial (de)** (obrigatório): Valor inicial do intervalo
- **Valor final (até)** (obrigatório): Valor final do intervalo
- **Comentário** (opcional): Texto descritivo
- **Marcar como comentada** (opcional): Checkbox

**Exemplo de Label:**

```
Para cada: de 1 até 10
```

**Estrutura:**

```
Iteração
└── Bloco de iteração (obrigatório)
    └── [instruções executadas para cada valor]
```

**Operadores:** N/A

---

### 6.5. DEFINIÇÃO DE TABELA (DefinicaoTabela)

**Descrição:** Seleciona uma tabela de referência.

**Diálogo:** `TorqInstructionTableDialog`

**Campos:**

- **Tabela** (obrigatório): Selecionar da lista de tabelas disponíveis
- **Comentário** (opcional): Texto descritivo
- **Marcar como comentada** (opcional): Checkbox

**Exemplo de Label:**

```
Tabela: Tabela de Preços (TAB001)
```

**Operadores:** N/A

---

### 6.6. DEFINIÇÃO DE ESTADOS POSSÍVEIS (DefinicaoEstadosPossiveis)

**Descrição:** Define os possíveis valores/estados para um atributo.

**Diálogo:** `TorqInstructionStatesDialog`

**Campos:**

- **Atributo** (obrigatório): Selecionar da lista
- **Operador** (obrigatório): Ver operadores abaixo
- **Estados possíveis** (obrigatório): Lista de valores (chips)
  - Adicionar valor: Digite e pressione Enter
  - Remover valor: Clique no X do chip
- **Comentário** (opcional): Texto descritivo
- **Marcar como comentada** (opcional): Checkbox

**Exemplo de Label:**

```
Estados possíveis: Status = ["Ativo", "Inativo", "Pendente"]
```

**Operadores Disponíveis:**

- `=` - Igual (define exatamente esses valores)
- `+` - Adicionar (adiciona esses valores aos existentes)

---

## 7. JSON EDITOR

### 7.1. Localização

Abaixo da árvore de instruções, há um editor JSON completo que mostra a representação técnica da árvore.

### 7.2. Funcionalidades

#### **Sincronização Automática:**

- **Árvore → JSON:** Quando você modifica a árvore, o JSON é atualizado automaticamente
- **JSON → Árvore:** Quando você edita o JSON manualmente, a árvore é recriada (com watcher)

#### **Botões de Ação:**

1. **Formatar JSON**
   - Formata o JSON com indentação correta
   - Remove espaços desnecessários

2. **Copiar JSON**
   - Copia todo o JSON para a área de transferência
   - Útil para compartilhar ou fazer backup

3. **Resetar**
   - Restaura o JSON para o estado da árvore
   - Cancela alterações manuais não salvas

### 7.3. Validação

- JSON inválido bloqueia o salvamento
- Mensagem de erro é exibida se o JSON estiver malformado
- A árvore não é atualizada se o JSON for inválido

### 7.4. Estrutura do JSON

```json
{
  "id": "001",
  "tipo": "ExpressaoCondicional",
  "label": "Se (Velocidade >= 100)",
  "atributoId": 1,
  "atributoNome": "Velocidade",
  "operador": ">=",
  "valor": "100",
  "children": [
    {
      "id": "e-001",
      "tipo": "bloco",
      "label": "Então",
      "children": [
        {
          "id": "002",
          "tipo": "Atribuicao",
          "label": "Atribuir: Status = \"Rápido\"",
          "atributoId": 2,
          "valor": "Rápido"
        }
      ]
    }
  ]
}
```

---

## 8. ATALHOS DE TECLADO

### 8.1. Atalhos Globais

| Atalho   | Ação         | Descrição                                 |
| -------- | ------------ | ----------------------------------------- |
| `Ctrl+S` | Salvar regra | Salva a regra atual (mostra notificação)  |
| `Ctrl+C` | Copiar nó    | Copia o nó selecionado para o clipboard   |
| `Ctrl+X` | Recortar nó  | Recorta o nó selecionado                  |
| `Ctrl+V` | Colar após   | Cola o nó do clipboard após o selecionado |
| `Ctrl+D` | Duplicar nó  | Duplica o nó selecionado                  |

### 8.2. Atalhos no Editor JSON

| Atalho   | Ação            | Descrição                 |
| -------- | --------------- | ------------------------- |
| `Ctrl+F` | Buscar          | Busca texto no JSON       |
| `Ctrl+A` | Selecionar tudo | Seleciona todo o JSON     |
| `Ctrl+C` | Copiar          | Copia texto selecionado   |
| `Ctrl+V` | Colar           | Cola texto                |
| `Tab`    | Indentar        | Indenta linha selecionada |

### 8.3. Navegação na Árvore

| Tecla    | Ação            | Descrição                               |
| -------- | --------------- | --------------------------------------- |
| `↑` `↓`  | Navegar         | Move seleção entre nós                  |
| `Enter`  | Expandir/Editar | Expande nó ou inicia edição             |
| `Escape` | Cancelar        | Cancela edição                          |
| `Delete` | Remover         | Remove nó selecionado (com confirmação) |

---

## 9. SISTEMA DE CLIPBOARD

### 9.1. Funcionalidades

O sistema de clipboard permite copiar, recortar e colar nós inteiros da árvore, incluindo todos os seus filhos.

### 9.2. Operações Disponíveis

#### **Copiar (Ctrl+C):**

- Copia o nó selecionado e todos os seus filhos
- Nó original permanece na árvore
- Notificação: "Instrução copiada para a área de transferência"

#### **Recortar (Ctrl+X):**

- Copia o nó e marca para remoção
- Nó original é removido após colar
- Notificação: "Instrução recortada"

#### **Colar Após (Ctrl+V):**

- Cola o nó após o nó selecionado
- Mesmo nível hierárquico
- Notificação: "Instrução colada após [nome do nó]"

#### **Colar Antes:**

- Cola o nó antes do nó selecionado
- Mesmo nível hierárquico
- Disponível no menu de contexto

#### **Colar Como Filho:**

- Cola o nó como filho do nó selecionado
- Cria um novo nível hierárquico
- Disponível no menu de contexto

#### **Duplicar (Ctrl+D):**

- Cria uma cópia idêntica do nó
- Cola após o nó original
- IDs são regenerados automaticamente

### 9.3. Histórico do Clipboard

- Mantém histórico de até **10 itens**
- Último item é sempre o mais recente
- Histórico persiste durante a sessão

### 9.4. Área de Transferência Visual

Há um painel que mostra o que está no clipboard:

- Nome da instrução
- Tipo da instrução
- Visualização do conteúdo

---

## 10. VALIDAÇÕES E REGRAS

### 10.1. Validações do Formulário

#### **Antes de Salvar:**

✅ **Código:**

- Deve ser um número válido
- Deve ser único (validação no backend)

✅ **Nome:**

- Não pode estar vazio
- Deve ser uma string válida

✅ **Entidade:**

- Deve estar selecionada
- Deve existir na lista de entidades

✅ **Escopos:**

- Códigos devem ser válidos (100, 200, 300, 400)
- Nomes devem corresponder aos códigos
- Não permite duplicatas (mesmo código)

### 10.2. Validações da Árvore

#### **Blocos "Então" e "Senão":**

- Expressão condicional **deve** ter um bloco "Então"
- Bloco "Senão" é opcional
- Blocos não podem estar vazios se houver instruções

#### **Blocos de Iteração:**

- Iteração **deve** ter um bloco de iteração
- Bloco não pode estar vazio se houver instruções

#### **Nós Filhos:**

- Alguns tipos não podem ter filhos diretos
- Outros tipos requerem filhos (ex: expressão condicional)

### 10.3. Validações do JSON

✅ **Estrutura:**

- Deve ser um JSON válido
- Deve seguir a estrutura esperada de nós

✅ **Tipos:**

- Tipos de nós devem ser válidos
- Campos obrigatórios devem estar presentes

✅ **Hierarquia:**

- IDs devem ser únicos
- Estrutura hierárquica deve ser consistente

### 10.4. Mensagens de Erro

- **Erro de validação:** Exibido em vermelho abaixo do campo
- **Erro ao salvar:** Notificação de erro no topo da tela
- **Erro no JSON:** Mensagem no editor JSON

---

## 11. PERSISTÊNCIA E ARMAZENAMENTO

### 11.1. Armazenamento Local (localStorage)

**Chave:** `torq-playground-regras`

**Formato:** Array JSON de regras

**Comportamento:**

- ✅ Persiste entre sessões do navegador
- ✅ Alterações são salvas automaticamente
- ✅ Recarrega automaticamente ao abrir a aplicação
- ⚠️ Limpar cache do navegador remove os dados

### 11.2. Fluxo de Persistência

```
1. Usuário cria/edita regra
   ↓
2. Clica em "Salvar" (Ctrl+S)
   ↓
3. Validações são executadas
   ↓
4. regraStore.salvar() é chamado
   ↓
5. RegraServiceMock.salvar() é chamado
   ↓
6. localStorage é atualizado
   ↓
7. Lista de regras é recarregada
   ↓
8. Notificação de sucesso é exibida
```

### 11.3. Dados Iniciais

- Se não houver dados no `localStorage`, o sistema carrega dados mockados iniciais
- Dados mockados são gerados com Faker.js (seed fixo: 20251107)
- 12 regras iniciais são criadas automaticamente

### 11.4. Resetar Dados

Para resetar os dados ao estado inicial:

- Limpar `localStorage` manualmente no DevTools
- Ou usar a função `resetarParaEstadoInicial()` do serviço

---

## 12. RESUMO EXECUTIVO - CHECKLIST COMPLETO

### ✅ Checklist de Criação de Regra

#### **Passo 1: Metadados Básicos**

- [ ] Preencher **Código** (número único)
- [ ] Preencher **Nome** (descrição)
- [ ] Selecionar **Entidade vinculada**
- [ ] Verificar **Especialização** (auto-preenchido)
- [ ] Definir status (ativo/inativo)

#### **Passo 2: Configurar Escopos (Opcional)**

- [ ] Adicionar escopos desejados (0 a N)
- [ ] Ou deixar vazio para regra global

#### **Passo 3: Construir Árvore de Instruções**

- [ ] Adicionar primeira instrução (menu de contexto)
- [ ] Configurar instrução no diálogo
- [ ] Adicionar instruções filhas (se necessário)
- [ ] Organizar hierarquia da árvore

#### **Passo 4: Revisar e Validar**

- [ ] Verificar estrutura da árvore
- [ ] Verificar JSON gerado
- [ ] Testar validações

#### **Passo 5: Salvar**

- [ ] Clicar em "Salvar" ou `Ctrl+S`
- [ ] Verificar notificação de sucesso
- [ ] Confirmar redirecionamento (se nova regra)

---

## 13. EXEMPLOS COMPLETOS

### Exemplo 1: Regra Simples de Validação

**Objetivo:** Validar que idade mínima é 18 anos

**Configuração:**

```typescript
{
  codigo: 101,
  nome: "Validação Idade Mínima",
  desabilitada: false,
  entidade: { id: 1, nome: "Cliente", ... },
  escopos: [{ codigo: 100, nome: "LATAM" }],
  conteudo: {
    tipo: "Restricao",
    atributo: "Idade",
    operador: ">=",
    valor: "18",
    label: "Restringir: Idade >= 18"
  }
}
```

---

### Exemplo 2: Regra Complexa com Condicionais

**Objetivo:** Se velocidade >= 100, então status = "Rápido", senão status = "Normal"

**Configuração:**

```typescript
{
  codigo: 102,
  nome: "Classificação de Velocidade",
  desabilitada: false,
  entidade: { id: 2, nome: "Veículo", ... },
  escopos: [], // Global
  conteudo: {
    tipo: "ExpressaoCondicional",
    atributo: "Velocidade",
    operador: ">=",
    valor: "100",
    children: [
      {
        tipo: "bloco",
        label: "Então",
        children: [
          {
            tipo: "Atribuicao",
            atributo: "Status",
            valor: "Rápido"
          }
        ]
      },
      {
        tipo: "bloco",
        label: "Senão",
        children: [
          {
            tipo: "Atribuicao",
            atributo: "Status",
            valor: "Normal"
          }
        ]
      }
    ]
  }
}
```

---

### Exemplo 3: Regra com Iteração

**Objetivo:** Para cada item de 1 a 10, calcular preço

**Configuração:**

```typescript
{
  codigo: 103,
  nome: "Cálculo de Preço por Item",
  desabilitada: false,
  entidade: { id: 3, nome: "Pedido", ... },
  escopos: [
    { codigo: 100, nome: "LATAM" },
    { codigo: 200, nome: "EMEA" }
  ],
  conteudo: {
    tipo: "Iteracao",
    de: "1",
    ate: "10",
    children: [
      {
        tipo: "bloco",
        label: "Bloco de iteração",
        children: [
          {
            tipo: "Atribuicao",
            atributo: "PreçoItem",
            valor: "CalcularPreço()"
          }
        ]
      }
    ]
  }
}
```

---

## 14. RECURSOS AVANÇADOS

### 14.1. Comentários em Instruções

- Cada instrução pode ter um **comentário** descritivo
- Comentário aparece no label: `"Label // Comentário"`
- Instruções podem ser **marcadas como comentadas**
- Instruções comentadas são ignoradas na execução

### 14.2. Busca e Navegação

- **Busca na árvore:** Realça nós que contêm o termo
- **Fade-out automático:** Highlight desaparece após 2 segundos
- **Navegação por teclado:** Setas para navegar entre nós

### 14.3. Visualização de Detalhes

- **Painel lateral:** Mostra detalhes do nó selecionado
- **Informações exibidas:**
  - Tipo da instrução
  - Atributos configurados
  - Valores e operadores
  - Comentários

### 14.4. Exportação e Importação

- **Copiar JSON:** Botão no editor JSON
- **Backup manual:** Salvar JSON em arquivo
- **Restauração:** Colar JSON no editor

---

## 15. TROUBLESHOOTING

### Problema: "Não consigo salvar a regra"

**Possíveis causas:**

1. ❌ Formulário incompleto (código, nome ou entidade faltando)
2. ❌ JSON inválido
3. ❌ Validação de árvore falhou

**Solução:**

- Verifique mensagens de erro em vermelho
- Complete todos os campos obrigatórios
- Valide o JSON usando o botão "Formatar"

### Problema: "Dropdown de operadores não abre"

**Solução:**

- Verifique se há itens na lista
- Recarregue a página
- Verifique o console do navegador

### Problema: "Escopo não é adicionado"

**Possíveis causas:**

1. ❌ Código inválido (deve ser 100, 200, 300 ou 400)
2. ❌ Nome inválido (deve corresponder ao código)
3. ❌ Escopo já existe na lista

**Solução:**

- Use códigos e nomes válidos da tabela de escopos
- Verifique se o escopo já foi adicionado

### Problema: "Árvore não atualiza após editar JSON"

**Solução:**

- Verifique se o JSON é válido
- Clique fora do editor para disparar o watcher
- Use o botão "Resetar" se necessário

---

## 📝 CONCLUSÃO

Este documento mapeia **todos os processos e configurações possíveis** para criar uma regra no sistema Torq. Use este guia como referência completa para:

- ✅ Entender todos os campos e opções disponíveis
- ✅ Seguir o fluxo completo de criação
- ✅ Configurar escopos, instruções e hierarquias
- ✅ Utilizar recursos avançados como clipboard e atalhos
- ✅ Validar e salvar regras corretamente

**Última atualização:** 2025-12-01
