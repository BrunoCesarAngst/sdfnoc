# 📍 Documentação Completa: Escopos de Regras

**Autor:** Análise do Sistema Torq
**Data:** 2025-12-01
**Versão:** 1.0

---

## 🎯 O QUE SÃO ESCOPOS? (Explicação para Iniciantes)

### Conceito Básico

**Escopo** é como um **"filtro geográfico" ou "contexto de aplicação"** para uma regra de negócio.

Imagine que você tem uma loja online que vende produtos em diferentes regiões do mundo:

- 🌎 América Latina (LATAM)
- 🌍 Europa, Oriente Médio e África (EMEA)
- 🌏 Ásia-Pacífico (APAC)
- 🌎 América do Norte (NORTE)

Cada região pode ter **regras diferentes**! Por exemplo:

- Na **LATAM**, frete grátis acima de R$ 100
- Na **EMEA**, frete grátis acima de € 80
- Na **APAC**, frete grátis não disponível

### Como funcionam os Escopos?

**Escopos definem ONDE a regra será aplicada.**

Uma mesma regra pode ser aplicada em:

- ✅ **Um único escopo** (ex: apenas LATAM)
- ✅ **Múltiplos escopos** (ex: LATAM + EMEA)
- ✅ **Nenhum escopo** (regra global - aplica em todos os lugares)

---

## 📊 ESTRUTURA TÉCNICA

### Interface TypeScript

```typescript
interface RegraEscopo {
  id: number; // ID único do escopo
  codigo: number; // Código do escopo (ex: 100, 200, 300)
  nome: string; // Nome do escopo (ex: "LATAM", "EMEA")
}

interface Regra {
  id: number;
  codigo: number;
  nome: string;
  conteudo: string; // JSON com a árvore de instruções
  desabilitada: boolean;
  escopos: RegraEscopo[]; // ← LISTA de escopos onde a regra aplica
  entidade: RegraEntidadeResumo | null;
}
```

---

## 🌍 ESCOPOS DISPONÍVEIS NO SISTEMA

Atualmente, o sistema possui 4 escopos pré-definidos:

| ID  | Código | Nome      | Descrição                      |
| --- | ------ | --------- | ------------------------------ |
| 1   | 100    | **LATAM** | América Latina                 |
| 2   | 200    | **EMEA**  | Europa, Oriente Médio e África |
| 3   | 300    | **APAC**  | Ásia-Pacífico                  |
| 4   | 400    | **NORTE** | América do Norte               |

**Fonte:** `/workspace/apps/playground/src/mocks/data.ts` (linhas 145-150)

```typescript
const scopePool = [
  { id: 1, codigo: 100, nome: "LATAM" },
  { id: 2, codigo: 200, nome: "EMEA" },
  { id: 3, codigo: 300, nome: "APAC" },
  { id: 4, codigo: 400, nome: "NORTE" },
];
```

---

## 💡 EXEMPLOS PRÁTICOS

### Exemplo 1: Regra Regional (1 escopo)

**Regra:** "Desconto Black Friday Brasil"
**Escopos:** LATAM
**Significado:** Esta regra só será executada para clientes da América Latina

```json
{
  "id": 1,
  "codigo": 501,
  "nome": "Desconto Black Friday Brasil",
  "escopos": [{ "id": 1, "codigo": 100, "nome": "LATAM" }],
  "conteudo": "{ ... }"
}
```

---

### Exemplo 2: Regra Multi-Regional (3 escopos)

**Regra:** "Validação de Impostos Internacionais"
**Escopos:** LATAM, EMEA, APAC
**Significado:** Esta regra será executada em 3 regiões (mas NÃO em NORTE)

```json
{
  "id": 2,
  "codigo": 502,
  "nome": "Validação de Impostos Internacionais",
  "escopos": [
    { "id": 1, "codigo": 100, "nome": "LATAM" },
    { "id": 2, "codigo": 200, "nome": "EMEA" },
    { "id": 3, "codigo": 300, "nome": "APAC" }
  ],
  "conteudo": "{ ... }"
}
```

---

### Exemplo 3: Regra Global (sem escopos)

**Regra:** "Validação de Email"
**Escopos:** [] (vazio)
**Significado:** Esta regra será executada em TODAS as regiões

```json
{
  "id": 3,
  "codigo": 503,
  "nome": "Validação de Email",
  "escopos": [],
  "conteudo": "{ ... }"
}
```

---

## 🔧 COMO FUNCIONA NO EDITOR DE REGRAS

### Interface do Usuário

No `EditorRegrasPage.vue`, há uma seção dedicada aos escopos:

```
┌─────────────────────────────────────────────────────┐
│ Escopos                                              │
├─────────────────────────────────────────────────────┤
│ [Código] [Nome]                        [Adicionar]  │
│   100     LATAM                                      │
├─────────────────────────────────────────────────────┤
│ Tabela de Escopos da Regra                          │
│ ┌──────┬───────┬────────┐                           │
│ │Código│ Nome  │ Ações  │                           │
│ ├──────┼───────┼────────┤                           │
│ │ 100  │ LATAM │ Remover│                           │
│ │ 200  │ EMEA  │ Remover│                           │
│ └──────┴───────┴────────┘                           │
└─────────────────────────────────────────────────────┘
```

---

### Funcionalidades Implementadas

#### 1. **Adicionar Escopo**

**Código:**

```typescript
function adicionarEscopo() {
  if (!novoEscopo.codigo || !novoEscopo.nome) return;

  const codigoNumero = Number(novoEscopo.codigo);
  const escopo: RegraEscopo = {
    id: Number(Date.now()), // ID único baseado em timestamp
    codigo: Number.isNaN(codigoNumero) ? Date.now() : codigoNumero,
    nome: novoEscopo.nome,
  };

  formulario.escopos.push(escopo); // Adiciona à lista de escopos
  novoEscopo.codigo = ""; // Limpa formulário
  novoEscopo.nome = "";
}
```

**Passos:**

1. Usuário digita código (ex: `100`)
2. Usuário digita nome (ex: `LATAM`)
3. Clica em "Adicionar"
4. Escopo é adicionado à tabela
5. Campos são limpos

---

#### 2. **Remover Escopo**

**Código:**

```typescript
function removerEscopo(codigo: number) {
  formulario.escopos = formulario.escopos.filter((escopo: RegraEscopo) => escopo.codigo !== codigo);
}
```

**Passos:**

1. Usuário clica em "Remover" na linha do escopo
2. Escopo é removido da lista
3. Tabela é atualizada automaticamente

---

#### 3. **Visualizar Escopos (na lista de regras)**

**Código:**

```vue
<template #cell-escopos="{ row }">
  {{ (row.escopos as Array<{ nome: string }>)
      .map((esc) => esc.nome)
      .join(", ") || "—" }}
</template>
```

**Resultado visual:**

- Regra com 1 escopo: `LATAM`
- Regra com 3 escopos: `LATAM, EMEA, APAC`
- Regra sem escopos: `—`

---

## 🎓 ANALOGIAS PARA ENTENDER MELHOR

### Analogia 1: Canais de TV

Imagine que você tem diferentes canais de TV para diferentes regiões:

- 📺 Canal Globo (LATAM)
- 📺 Canal BBC (EMEA)
- 📺 Canal NHK (APAC)
- 📺 Canal NBC (NORTE)

Cada **regra de conteúdo** (censura, classificação etária, idioma) pode ser aplicada em:

- Um canal específico (apenas Globo)
- Vários canais (Globo + BBC)
- Todos os canais (nenhum filtro)

**Escopos = Canais onde a regra se aplica!**

---

### Analogia 2: Restaurante Multi-Localização

Você tem uma rede de restaurantes em diferentes países:

- 🍕 Restaurante Brasil
- 🍕 Restaurante Portugal
- 🍕 Restaurante Japão
- 🍕 Restaurante EUA

Cada **regra de cardápio** pode ser aplicada em:

- ❌ **Sem escopos** = Cardápio global (mesma pizza em todos)
- ✅ **Escopo LATAM** = Pizza especial só no Brasil
- ✅ **Escopos LATAM + EMEA** = Pizza disponível no Brasil e Portugal

**Escopos = Restaurantes onde a regra do cardápio aplica!**

---

## 🏗️ COMO DEVE FUNCIONAR (Fluxo Completo)

### Cenário Real: E-commerce Multi-Regional

#### Passo 1: Criar Regra

```
Regra: "Frete Grátis Compras Acima de 100"
Código: 701
Nome: Promoção Frete Grátis
Entidade: Pedido
```

#### Passo 2: Adicionar Escopos

Usuário adiciona 2 escopos:

| Código | Nome  |
| ------ | ----- |
| 100    | LATAM |
| 200    | EMEA  |

#### Passo 3: Resultado

A regra será executada **APENAS** para:

- ✅ Pedidos da América Latina (LATAM)
- ✅ Pedidos da Europa, Oriente Médio e África (EMEA)

A regra **NÃO será executada** para:

- ❌ Pedidos da Ásia-Pacífico (APAC)
- ❌ Pedidos da América do Norte (NORTE)

---

## 💻 IMPLEMENTAÇÃO NO EDITOR

### Template HTML

```vue
<TorqCard class="space-y-4 p-6">
  <h2>Escopos</h2>

  <!-- Formulário para adicionar escopo -->
  <div class="grid gap-4 md:grid-cols-[180px_1fr_120px]">
    <TorqInput
      v-model="novoEscopo.codigo"
      label="Código do escopo"
      type="number"
      placeholder="Ex: 100"
    />
    <TorqInput
      v-model="novoEscopo.nome"
      label="Nome do escopo"
      placeholder="Ex: Escopo de teste"
    />
    <TorqBtn
      :disabled="!novoEscopo.codigo || !novoEscopo.nome"
      @click="adicionarEscopo"
    >
      Adicionar
    </TorqBtn>
  </div>

  <!-- Tabela de escopos -->
  <TorqTable
    title="Escopos da regra"
    :columns="colunasEscopos"
    :items="formulario.escopos"
  >
    <template #cell-acoes="{ row }">
      <TorqBtn @click="removerEscopo(row.codigo)">
        Remover
      </TorqBtn>
    </template>
  </TorqTable>
</TorqCard>
```

---

### Estado Reativo

```typescript
// Formulário de novo escopo
const novoEscopo = reactive<{ codigo: string; nome: string }>({
  codigo: "",
  nome: "",
});

// Formulário da regra (contém escopos)
const formulario = reactive<Regra>({
  id: 0,
  codigo: 0,
  nome: "",
  conteudo: "...",
  desabilitada: false,
  escopos: [], // ← Lista de escopos
  entidade: null,
});
```

---

## 🎬 EXEMPLO DE USO PASSO A PASSO

### Cenário: Criar regra com 2 escopos

#### Passo 1: Preencher formulário da regra

```
Código: 801
Nome: Desconto Natal 2025
Entidade: Produto
```

#### Passo 2: Adicionar primeiro escopo

```
Campo "Código do escopo": 100
Campo "Nome do escopo": LATAM
[Clica em "Adicionar"]
```

**Resultado:** Escopo aparece na tabela

| Código | Nome  | Ações     |
| ------ | ----- | --------- |
| 100    | LATAM | [Remover] |

#### Passo 3: Adicionar segundo escopo

```
Campo "Código do escopo": 200
Campo "Nome do escopo": EMEA
[Clica em "Adicionar"]
```

**Resultado:** Dois escopos na tabela

| Código | Nome  | Ações     |
| ------ | ----- | --------- |
| 100    | LATAM | [Remover] |
| 200    | EMEA  | [Remover] |

#### Passo 4: Salvar regra

```
[Clica em "Salvar (Ctrl+S)"]
```

**Resultado:** Regra salva com 2 escopos no banco de dados

---

## 📋 VALIDAÇÕES

### Validação ao Adicionar

```typescript
// Código e nome são obrigatórios
if (!novoEscopo.codigo || !novoEscopo.nome) {
  // Botão "Adicionar" fica desabilitado
  return;
}
```

### Validação ao Salvar Regra

**Não há validação obrigatória de escopos!**

Isso significa que uma regra pode ter:

- ✅ Zero escopos (regra global)
- ✅ Um escopo (regra regional)
- ✅ Múltiplos escopos (regra multi-regional)

---

## 🔍 VISUALIZAÇÃO DOS ESCOPOS

### Na Lista de Regras (`RegraListPage.vue`)

```vue
<template #cell-escopos="{ row }">
  {{ row.escopos.map((esc) => esc.nome).join(", ") || "—" }}
</template>
```

**Exemplos de visualização:**

| Regra   | Escopos Exibidos    |
| ------- | ------------------- |
| Regra A | `LATAM`             |
| Regra B | `LATAM, EMEA, APAC` |
| Regra C | `—` (sem escopos)   |

---

### No Editor de Regras (`EditorRegrasPage.vue`)

**Tabela completa com colunas:**

- **Código** - Código numérico do escopo
- **Nome** - Nome do escopo (ex: LATAM)
- **Ações** - Botão "Remover"

---

## ⚙️ COMO O SISTEMA USA OS ESCOPOS

### Fluxo de Execução (Hipotético)

```typescript
// Pseudo-código de como o motor de regras usaria escopos

function executarRegras(pedido: Pedido, regiaoCliente: string) {
  const regrasAplicaveis = regras.filter((regra) => {
    // Se regra não tem escopos, é global - aplica sempre
    if (regra.escopos.length === 0) return true;

    // Se regra tem escopos, verifica se a região do cliente está incluída
    return regra.escopos.some((escopo) => escopo.nome === regiaoCliente);
  });

  // Executa apenas as regras aplicáveis
  regrasAplicaveis.forEach((regra) => executarRegra(regra, pedido));
}

// Exemplos:
executarRegras(pedido1, "LATAM"); // Executa regras globais + regras com escopo LATAM
executarRegras(pedido2, "EMEA"); // Executa regras globais + regras com escopo EMEA
executarRegras(pedido3, "APAC"); // Executa regras globais + regras com escopo APAC
```

---

## 🎯 CASOS DE USO REAIS

### Caso 1: Promoções Regionais

**Problema:** Promoção de Natal só para América Latina

**Solução:**

```
Regra: Desconto Natal 25%
Escopos: [LATAM]
Conteúdo: Se (valor > 50) → Desconto = 25%
```

---

### Caso 2: Compliance Legal

**Problema:** GDPR só para Europa

**Solução:**

```
Regra: Validação GDPR
Escopos: [EMEA]
Conteúdo: Se (dadosPessoais) → RequererConsentimento = true
```

---

### Caso 3: Métodos de Pagamento

**Problema:** PIX só no Brasil, PayPal global exceto Brasil

**Solução:**

```
Regra 1: Habilitar PIX
Escopos: [LATAM]
Conteúdo: MetodoPagamento[PIX] = disponível

Regra 2: Habilitar PayPal
Escopos: [EMEA, APAC, NORTE]
Conteúdo: MetodoPagamento[PayPal] = disponível
```

---

### Caso 4: Regra Global

**Problema:** Validação de CPF/CNPJ em todo sistema

**Solução:**

```
Regra: Validar Documento
Escopos: [] (vazio - aplica globalmente)
Conteúdo: Se (tipoCliente == "PF") → ValidarCPF()
```

---

## 📊 DADOS DE EXEMPLO (Mock)

No sistema, as regras mock são geradas com escopos aleatórios:

```typescript
escopos: faker.helpers
  .arrayElements(scopePool, faker.number.int({ min: 1, max: 3 }))
  .map((escopo) => ({ ...escopo }));
```

Isso significa:

- Cada regra mock recebe **de 1 a 3 escopos aleatórios**
- Os escopos são escolhidos do pool (LATAM, EMEA, APAC, NORTE)

---

## 🔑 CAMPOS OBRIGATÓRIOS vs OPCIONAIS

### RegraEscopo

| Campo    | Tipo   | Obrigatório | Descrição                  |
| -------- | ------ | ----------- | -------------------------- |
| `id`     | number | ✅ SIM      | ID único (auto-gerado)     |
| `codigo` | number | ✅ SIM      | Código do escopo (ex: 100) |
| `nome`   | string | ✅ SIM      | Nome do escopo (ex: LATAM) |

### Regra

| Campo     | Obrigatório | Observação                          |
| --------- | ----------- | ----------------------------------- |
| `escopos` | ❌ NÃO      | Array pode ser vazio (regra global) |

---

## 💾 PERSISTÊNCIA

### Ao Salvar Regra

Quando você salva uma regra, o objeto completo é enviado ao backend:

```typescript
{
  "id": 5,
  "uuid": "abc-123",
  "codigo": 801,
  "nome": "Desconto Natal 2025",
  "conteudo": "{\"arvore\":[...]}",
  "desabilitada": false,
  "escopos": [
    { "id": 1, "codigo": 100, "nome": "LATAM" },
    { "id": 2, "codigo": 200, "nome": "EMEA" }
  ],
  "entidade": { "id": 1, "nome": "Produto", ... }
}
```

O backend/motor de regras pode então usar os escopos para filtrar quais regras executar baseado no contexto.

---

## 🎨 UX/UI NO SISTEMA

### Estados da Interface

#### Estado 1: Sem Escopos

```
┌─────────────────────────────────────┐
│ Tabela de Escopos                   │
├─────────────────────────────────────┤
│ Nenhum dado disponível              │
└─────────────────────────────────────┘
```

#### Estado 2: Com Escopos

```
┌─────────────────────────────────────┐
│ Tabela de Escopos                   │
├────────┬──────────┬─────────────────┤
│ Código │ Nome     │ Ações           │
├────────┼──────────┼─────────────────┤
│ 100    │ LATAM    │ [Remover]       │
│ 200    │ EMEA     │ [Remover]       │
│ 300    │ APAC     │ [Remover]       │
└────────┴──────────┴─────────────────┘
```

---

## 🚀 PRÓXIMOS PASSOS (Melhorias Futuras)

### Sugestões de Evolução

1. **Selector de Escopos (Dropdown)**
   - Em vez de digitar código/nome
   - Selecionar de uma lista pré-definida
   - Evita erros de digitação

2. **Escopos Hierárquicos**

   ```
   AMERICAS
   ├── LATAM
   │   ├── Brasil
   │   └── Argentina
   └── NORTE
       ├── USA
       └── Canadá
   ```

3. **Validação de Duplicatas**
   - Não permitir adicionar o mesmo escopo duas vezes
   - Mostrar aviso se já existe

4. **Escopos Exclusivos vs Inclusivos**
   - Inclusivo: aplica SE estiver na lista
   - Exclusivo: aplica EXCETO se estiver na lista

---

## 📝 RESUMO EXECUTIVO

### O que são Escopos?

**Filtros que definem ONDE (em qual região/contexto) uma regra será aplicada.**

### Para que servem?

**Permitir que uma mesma regra seja aplicada em regiões específicas, evitando criar regras duplicadas para cada local.**

### Como funcionam?

1. Você cria uma regra
2. Adiciona escopos (código + nome)
3. Ao executar regras, o sistema filtra quais aplicam baseado no escopo atual
4. Escopos vazios = regra global (aplica em todos)

### Estrutura de Dados

```typescript
{
  id: number,      // Auto-gerado
  codigo: number,  // Ex: 100, 200, 300
  nome: string     // Ex: "LATAM", "EMEA"
}
```

### Interface no Editor

- ✅ Formulário para adicionar (código + nome)
- ✅ Tabela para visualizar
- ✅ Botão para remover
- ✅ Integrado ao salvamento da regra

---

## ✅ CONCLUSÃO

Os **Escopos** são uma funcionalidade **essencial** para sistemas multi-regionais/multi-tenant, permitindo que regras sejam aplicadas seletivamente baseadas no contexto de execução.

No sistema Torq:

- ✅ Implementação completa
- ✅ Interface intuitiva
- ✅ CRUD completo (adicionar/remover)
- ✅ Sincronização com salvamento
- ✅ Visualização na lista de regras

**Status:** ✅ **COMPLETAMENTE FUNCIONAL E PRONTO PARA USO** 🚀
