<script setup lang="ts">
import {
  TorqCrudList,
  TorqSection,
  TorqBreadcrumb,
  TorqCard,
  type DataTableColumn,
} from "@torq/ds";
import { produtoService, produtoCampos, type Produto } from "@/mocks/produtoService";

// Colunas da tabela
const columns: DataTableColumn[] = [
  {
    key: "nome",
    label: "Nome",
    width: "200px",
    sortable: true,
  },
  {
    key: "descricao",
    label: "Descrição",
    sortable: true,
  },
  {
    key: "categoria",
    label: "Categoria",
    width: "150px",
    sortable: true,
  },
  {
    key: "preco",
    label: "Preço",
    width: "120px",
    sortable: true,
    format: (value: unknown) => {
      if (typeof value === "number") {
        return new Intl.NumberFormat("pt-BR", {
          style: "currency",
          currency: "BRL",
        }).format(value);
      }
      return value;
    },
  },
  {
    key: "quantidade",
    label: "Estoque",
    width: "100px",
    sortable: true,
  },
  {
    key: "ativo",
    label: "Status",
    width: "100px",
    format: (value: unknown) => {
      return value ? "Ativo" : "Inativo";
    },
  },
];

// Funções customizadas para o CRUD
async function fetchItems(params: {
  pagina: number;
  tamanhoPagina: number;
  filtro: string;
}): Promise<{ registros: unknown[]; total: number }> {
  return produtoService.buscarItens(params);
}

async function createItem(item: Record<string, unknown>): Promise<unknown> {
  return produtoService.criar(item as Produto);
}

async function updateItem(item: Record<string, unknown>): Promise<unknown> {
  return produtoService.atualizar(item as Produto);
}

async function deleteItem(id: string | number): Promise<void> {
  return produtoService.deletar(Number(id));
}

async function fetchItem(id: string | number): Promise<Record<string, unknown>> {
  return produtoService.buscarPorId(Number(id)) as Promise<Record<string, unknown>>;
}
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'CrudList' },
        ]"
      />
      <h1 class="text-4xl font-bold mt-4 mb-2 text-fg">TorqCrudList</h1>
      <p class="text-lg text-fg-secondary">
        Componente completo para listagem com CRUD integrado, incluindo busca, paginação, criação,
        edição e exclusão de registros.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Exemplo Completo</h2>
      <p class="text-sm text-fg-secondary mb-6">
        Este exemplo demonstra o uso do TorqCrudList com um CRUD completo de produtos. Você pode
        criar, editar, excluir e buscar produtos.
      </p>

      <TorqCrudList
        title="Produtos"
        subtitle="Gerenciamento de produtos"
        icon="mdi:package-variant"
        :columns="columns"
        :campos="produtoCampos"
        placeholder="produto"
        url-api="/api/produtos"
        :fetch-items="fetchItems"
        :create-item="createItem"
        :update-item="updateItem"
        :delete-item="deleteItem"
        :fetch-item="fetchItem"
        novo-acao
        editar-acao
        excluir-acao
        search-placeholder="Buscar produtos..."
        new-button-text="Novo Produto"
      >
        <!-- Slot para customizar células da tabela -->
        <template #cell-preco="{ value }">
          <span class="font-semibold text-green-600 dark:text-green-400">
            {{
              typeof value === "number"
                ? new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(
                    value
                  )
                : value
            }}
          </span>
        </template>

        <template #cell-ativo="{ value }">
          <span
            :class="[
              'px-2 py-1 rounded-full text-xs font-medium',
              value
                ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                : 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200',
            ]"
          >
            {{ value ? "Ativo" : "Inativo" }}
          </span>
        </template>

        <!-- Slot para estado vazio -->
        <template #empty>
          <div class="py-12 text-center">
            <p class="text-fg-secondary mb-2">Nenhum produto encontrado</p>
            <p class="text-sm text-fg-tertiary">
              Clique em "Novo Produto" para adicionar um produto
            </p>
          </div>
        </template>
      </TorqCrudList>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Como Usar</h2>
      <div
        class="bg-[var(--color-gray-900)] dark:bg-[var(--color-gray-950)] rounded-lg p-4 overflow-x-auto"
      >
        <pre class="text-sm text-[var(--color-gray-50)]"><code>&lt;script setup lang="ts"&gt;
import { TorqCrudList, type DataTableColumn, type CrudField } from '@torq/ds';

const columns: DataTableColumn[] = [
  { key: 'nome', label: 'Nome', sortable: true },
  { key: 'email', label: 'Email' },
];

const campos: CrudField[] = [
  {
    id: 'nome',
    value: 'nome',
    text: 'Nome',
    tipo: 'text',
    obrigatorio: true,
  },
  {
    id: 'email',
    value: 'email',
    text: 'Email',
    tipo: 'email',
    obrigatorio: true,
  },
];

async function fetchItems(params) {
  // Sua lógica de busca
  return { registros: [], total: 0 };
}
&lt;/script&gt;

&lt;template&gt;
  &lt;TorqCrudList
    title="Usuários"
    :columns="columns"
    :campos="campos"
    placeholder="usuário"
    url-api="/api/usuarios"
    :fetch-items="fetchItems"
    novo-acao
    editar-acao
    excluir-acao
  /&gt;
&lt;/template&gt;</code></pre>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Props</h2>
      <div class="space-y-4">
        <div>
          <h3 class="font-semibold text-fg mb-2">Props Obrigatórias</h3>
          <ul class="list-disc list-inside space-y-1 text-sm text-fg-secondary">
            <li><code class="bg-bg-secondary px-1 rounded">title</code> - Título da listagem</li>
            <li><code class="bg-bg-secondary px-1 rounded">columns</code> - Colunas da tabela</li>
            <li>
              <code class="bg-bg-secondary px-1 rounded">urlApi</code> - URL da API (ou use funções
              customizadas)
            </li>
            <li>
              <code class="bg-bg-secondary px-1 rounded">placeholder</code> - Nome do item (para
              mensagens)
            </li>
          </ul>
        </div>
        <div>
          <h3 class="font-semibold text-fg mb-2">Props Opcionais</h3>
          <ul class="list-disc list-inside space-y-1 text-sm text-fg-secondary">
            <li><code class="bg-bg-secondary px-1 rounded">campos</code> - Campos do formulário</li>
            <li>
              <code class="bg-bg-secondary px-1 rounded">novoAcao</code> - Permitir criar (padrão:
              true)
            </li>
            <li>
              <code class="bg-bg-secondary px-1 rounded">editarAcao</code> - Permitir editar
              (padrão: true)
            </li>
            <li>
              <code class="bg-bg-secondary px-1 rounded">excluirAcao</code> - Permitir excluir
              (padrão: true)
            </li>
            <li>
              <code class="bg-bg-secondary px-1 rounded">fetchItems</code> - Função customizada para
              buscar
            </li>
            <li>
              <code class="bg-bg-secondary px-1 rounded">createItem</code> - Função customizada para
              criar
            </li>
            <li>
              <code class="bg-bg-secondary px-1 rounded">updateItem</code> - Função customizada para
              atualizar
            </li>
            <li>
              <code class="bg-bg-secondary px-1 rounded">deleteItem</code> - Função customizada para
              deletar
            </li>
          </ul>
        </div>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Slots</h2>
      <div class="space-y-4">
        <div>
          <h3 class="font-semibold text-fg mb-2">toolbar-actions</h3>
          <p class="text-sm text-fg-secondary">
            Customiza os botões da toolbar (além do botão "Novo")
          </p>
        </div>
        <div>
          <h3 class="font-semibold text-fg mb-2">row-actions</h3>
          <p class="text-sm text-fg-secondary">
            Customiza os botões de ação de cada linha (além de editar/excluir)
          </p>
        </div>
        <div>
          <h3 class="font-semibold text-fg mb-2">form</h3>
          <p class="text-sm text-fg-secondary">
            Customiza completamente o formulário de criação/edição
          </p>
        </div>
        <div>
          <h3 class="font-semibold text-fg mb-2">cell-{columnKey}</h3>
          <p class="text-sm text-fg-secondary">
            Customiza a renderização de células específicas da tabela
          </p>
        </div>
        <div>
          <h3 class="font-semibold text-fg mb-2">empty</h3>
          <p class="text-sm text-fg-secondary">Customiza a mensagem quando não há registros</p>
        </div>
      </div>
    </TorqCard>
  </div>
</template>
