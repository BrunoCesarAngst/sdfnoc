# Estrutura Modular do useTorqDataTable

Este diretório (packages/ds/src/composables/useTorqDataTable) contém a estrutura modular para o composable `useTorqDataTable`.

## Status de Implementação e Uso

- ✅ **types.ts** - Implementado e **EM USO** no `useTorqDataTable.ts`
- ✅ **state.ts** - Implementado mas **NÃO está em uso** ainda (aguardando refatoração)
- ❌ **pagination.ts** - Não implementado
- ❌ **sorting.ts** - Não implementado
- ❌ **fetching.ts** - Não implementado

## Estrutura Proposta

```
useTorqDataTable/
├── types.ts              # Tipos e interfaces compartilhados
├── state.ts              # Gerenciamento de estado básico
├── pagination.ts         # Lógica de paginação
├── sorting.ts            # Lógica de ordenação
├── fetching.ts           # Lógica de busca de dados (API)
└── README.md            # Esta documentação
```

## Módulos

### types.ts ✅ (implementado e em uso)

Centraliza todos os tipos e interfaces usados pelo composable.

**Status:** ✅ **Implementado e sendo usado** no `useTorqDataTable.ts`

**Uso:**

- **Quem usa:** Todos os módulos (`state.ts`, `pagination.ts`, `sorting.ts`, `fetching.ts`) e `useTorqDataTable.ts` (composable principal)
- **Quando:** Sempre que um módulo precisa de tipos TypeScript (importações de tipos)
- **Onde:** Importado como `import type { ... } from "./useTorqDataTable/types"` no `useTorqDataTable.ts` (linhas 4-14)

### state.ts ✅ (implementado, mas não em uso)

- Estado reativo básico (refs)
- Computed simples (visibleColumns, columnCount, etc.)
- Funções auxiliares (getCellValue, getRowKey)

**Status:** ✅ **Implementado** mas ❌ **NÃO está sendo usado** ainda no `useTorqDataTable.ts` (aguardando refatoração)

**Uso futuro:**

- **Quem usará:** `useTorqDataTable.ts` (composable principal) e outros módulos (pagination, sorting, fetching)
- **Quando:** Durante a inicialização do composable, no início da função `useTorqDataTable()`
- **Onde:** Será importado e chamado como `createBasicState(props)` para criar o estado básico compartilhado

### pagination.ts ❌ (não implementado)

- Estado de paginação (currentPage, currentItemsPerPage)
- Computed de paginação (totalPages, paginationInfo)
- Funções de navegação (changePage, goToFirstPage, etc.)

### sorting.ts ❌ (não implementado)

- Estado de ordenação (sortBy, sortOrder)
- Computed de dados ordenados (filteredAndSortedData)
- Função handleSort

### fetching.ts ❌ (não implementado)

- Lógica de cache
- Lógica de retry
- Lógica de polling
- Normalização de respostas
- Tratamento de erros
- Função fetchDataWithFeatures

## Nota de Implementação

Quero fazer a refatoração completa do `useTorqDataTable.ts` em módulos menores que é uma tarefa complexa que requer:

1. Análise cuidadosa das dependências entre as partes
2. Testes extensivos para garantir que nada quebrou
3. Refatoração incremental para minimizar riscos
