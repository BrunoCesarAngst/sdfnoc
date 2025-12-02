<script setup lang="ts">
/**
 * COMPONENTE: TorqAttributeRuleWizard
 *
 * Este componente exibe uma visão focada em um atributo específico,
 * mostrando todas as instruções que usam aquele atributo.
 *
 * EXPLICAÇÃO SIMPLES:
 * É como uma "pasta" que agrupa tudo relacionado a um atributo.
 * Se você escolher o atributo "Idade", vai ver:
 * - Todas as restrições sobre idade
 * - Todas as expressões que usam idade
 * - Todos os estados possíveis para idade
 * - Etc.
 *
 * IMPORTANTE: Este componente NÃO modifica a árvore diretamente.
 * Ele apenas PEDE para a página principal fazer as alterações.
 */

import { computed, ref } from "vue";
import { TorqBtn, TorqCard, TorqIcon } from "@torq/ds";
import type { RuleTreeNode } from "@/utils/groupNodesByAttribute";

/**
 * Interface que define as informações básicas de um atributo
 */
interface AtributoInfo {
  id: string | number;
  nome: string;
  tipo?: string | null;
}

/**
 * Props (propriedades/dados de entrada) do componente
 */
const props = defineProps<{
  atributo: AtributoInfo; // Informações do atributo selecionado
  nodes: RuleTreeNode[]; // Todos os nós que usam este atributo
}>();

/**
 * Emits (eventos que este componente dispara)
 *
 * EXPLICAÇÃO: O componente não faz as ações diretamente.
 * Em vez disso, ele "pede" para o componente pai fazer.
 * É como uma criança pedindo para o pai abrir a porta.
 */
const emit = defineEmits<{
  // Pedido para criar um novo nó
  (
    e: "request-create",
    payload: { tipo: RuleTreeNode["tipo"]; contexto: "atributo"; baseNode?: RuleTreeNode | null },
  ): void;
  // Pedido para editar um nó existente
  (e: "request-edit", node: RuleTreeNode): void;
  // Pedido para remover um nó
  (e: "request-delete", node: RuleTreeNode): void;
}>();

/**
 * Tipo das abas disponíveis no wizard
 */
type WizardTab = "restricoes" | "estados" | "expressoes" | "iteracoes" | "tabelas";

/**
 * Estado: qual aba está ativa no momento
 */
const activeTab = ref<WizardTab>("restricoes");

/**
 * Computed Properties (valores calculados automaticamente)
 *
 * Estes valores são recalculados automaticamente sempre que
 * a lista de nós (props.nodes) mudar.
 */

// Filtra apenas nós do tipo "Restricao"
const restricoes = computed(() => props.nodes.filter((n) => n.tipo === "Restricao"));

// Filtra apenas nós do tipo "DefinicaoEstadosPossiveis"
const estados = computed(() => props.nodes.filter((n) => n.tipo === "DefinicaoEstadosPossiveis"));

// Filtra apenas nós do tipo "ExpressaoCondicional"
const expressoes = computed(() => props.nodes.filter((n) => n.tipo === "ExpressaoCondicional"));

// Filtra apenas nós do tipo "Iteracao"
const iteracoes = computed(() => props.nodes.filter((n) => n.tipo === "Iteracao"));

// Filtra apenas nós do tipo "DefinicaoTabela"
const tabelas = computed(() => props.nodes.filter((n) => n.tipo === "DefinicaoTabela"));

/**
 * Funções
 */

// Muda a aba ativa
function setTab(tab: WizardTab) {
  activeTab.value = tab;
}

// Solicita a criação de um novo nó
function solicitarCriacao(tipo: RuleTreeNode["tipo"]) {
  emit("request-create", { tipo, contexto: "atributo", baseNode: null });
}

// Solicita a edição de um nó existente
function solicitarEdicao(node: RuleTreeNode) {
  emit("request-edit", node);
}

// Solicita a remoção de um nó
function solicitarRemocao(node: RuleTreeNode) {
  emit("request-delete", node);
}
</script>

<template>
  <div class="space-y-4">
    <!-- ========================================
         HEADER: Informações do Atributo
         ======================================== -->
    <TorqCard class="p-4">
      <div class="flex items-start justify-between gap-4">
        <div>
          <p class="text-fg-secondary text-xs tracking-wide uppercase">Atributo selecionado</p>
          <p class="text-fg mt-1 text-lg font-semibold">
            {{ atributo.nome }}
          </p>
          <p
            v-if="atributo.tipo"
            class="text-fg-secondary text-xs"
          >
            Tipo: {{ atributo.tipo }}
          </p>
        </div>
        <div class="text-fg-secondary text-right text-xs">
          <p>Total de usos nesta regra:</p>
          <p class="text-fg mt-1 text-base font-semibold">
            {{ nodes.length }}
          </p>
        </div>
      </div>
    </TorqCard>

    <!-- ========================================
         TABS: Navegação por Tipo de Uso
         ======================================== -->
    <TorqCard class="p-2">
      <div class="flex flex-wrap gap-2">
        <TorqBtn
          size="sm"
          :variant="activeTab === 'restricoes' ? 'primary' : 'ghost'"
          @click="setTab('restricoes')"
        >
          <TorqIcon
            icon="mdi:alert-circle"
            class="mr-1.5"
          />
          Restrições
          <span class="ml-1 text-xs opacity-70"> ({{ restricoes.length }}) </span>
        </TorqBtn>

        <TorqBtn
          size="sm"
          :variant="activeTab === 'estados' ? 'primary' : 'ghost'"
          @click="setTab('estados')"
        >
          <TorqIcon
            icon="mdi:clipboard-list"
            class="mr-1.5"
          />
          Estados possíveis
          <span class="ml-1 text-xs opacity-70"> ({{ estados.length }}) </span>
        </TorqBtn>

        <TorqBtn
          size="sm"
          :variant="activeTab === 'expressoes' ? 'primary' : 'ghost'"
          @click="setTab('expressoes')"
        >
          <TorqIcon
            icon="mdi:comment-quote-outline"
            class="mr-1.5"
          />
          Expressões
          <span class="ml-1 text-xs opacity-70"> ({{ expressoes.length }}) </span>
        </TorqBtn>

        <TorqBtn
          size="sm"
          :variant="activeTab === 'iteracoes' ? 'primary' : 'ghost'"
          @click="setTab('iteracoes')"
        >
          <TorqIcon
            icon="mdi:repeat"
            class="mr-1.5"
          />
          Iterações
          <span class="ml-1 text-xs opacity-70"> ({{ iteracoes.length }}) </span>
        </TorqBtn>

        <TorqBtn
          size="sm"
          :variant="activeTab === 'tabelas' ? 'primary' : 'ghost'"
          @click="setTab('tabelas')"
        >
          <TorqIcon
            icon="mdi:table-large"
            class="mr-1.5"
          />
          Tabelas
          <span class="ml-1 text-xs opacity-70"> ({{ tabelas.length }}) </span>
        </TorqBtn>
      </div>
    </TorqCard>

    <!-- ========================================
         CONTEÚDO: Mostra nós por tipo
         ======================================== -->
    <TorqCard class="space-y-4 p-4">
      <!-- TAB: Restrições -->
      <section v-if="activeTab === 'restricoes'">
        <div class="mb-3 flex items-center justify-between">
          <h3 class="text-fg text-sm font-semibold">Restrições para {{ atributo.nome }}</h3>
          <TorqBtn
            size="sm"
            variant="secondary"
            @click="solicitarCriacao('Restricao')"
          >
            <TorqIcon
              icon="mdi:plus"
              class="mr-1.5"
            />
            Nova restrição
          </TorqBtn>
        </div>

        <div
          v-if="restricoes.length === 0"
          class="text-fg-secondary text-sm"
        >
          Nenhuma restrição configurada para este atributo.
        </div>

        <ul
          v-else
          class="space-y-2"
        >
          <li
            v-for="node in restricoes"
            :key="node.id"
            class="border-border bg-surface-subtle text-fg flex items-start justify-between gap-2 rounded-lg border px-3 py-2 text-sm"
          >
            <div class="flex flex-1 flex-col gap-1">
              <div class="flex items-center gap-2">
                <TorqIcon
                  :icon="node.icon"
                  class="text-primary-500 text-base"
                />
                <span class="font-medium">
                  {{ node.label }}
                </span>
              </div>
              <p
                v-if="node.comentario"
                class="text-fg-secondary text-xs"
              >
                {{ node.comentario }}
              </p>
            </div>
            <div class="flex flex-col gap-1">
              <TorqBtn
                size="xs"
                variant="ghost"
                @click="solicitarEdicao(node)"
              >
                <TorqIcon
                  icon="mdi:pencil"
                  class="mr-1"
                />
                Editar
              </TorqBtn>
              <TorqBtn
                size="xs"
                variant="ghost"
                @click="solicitarRemocao(node)"
              >
                <TorqIcon
                  icon="mdi:delete-outline"
                  class="mr-1"
                />
                Remover
              </TorqBtn>
            </div>
          </li>
        </ul>
      </section>

      <!-- TAB: Estados possíveis -->
      <section v-else-if="activeTab === 'estados'">
        <div class="mb-3 flex items-center justify-between">
          <h3 class="text-fg text-sm font-semibold">Estados possíveis para {{ atributo.nome }}</h3>
          <TorqBtn
            size="sm"
            variant="secondary"
            @click="solicitarCriacao('DefinicaoEstadosPossiveis')"
          >
            <TorqIcon
              icon="mdi:plus"
              class="mr-1.5"
            />
            Definir estados
          </TorqBtn>
        </div>

        <div
          v-if="estados.length === 0"
          class="text-fg-secondary text-sm"
        >
          Nenhuma definição de estados configurada para este atributo.
        </div>

        <ul
          v-else
          class="space-y-2"
        >
          <li
            v-for="node in estados"
            :key="node.id"
            class="border-border bg-surface-subtle text-fg flex items-start justify-between gap-2 rounded-lg border px-3 py-2 text-sm"
          >
            <div class="flex flex-1 flex-col gap-1">
              <div class="flex items-center gap-2">
                <TorqIcon
                  :icon="node.icon"
                  class="text-primary-500 text-base"
                />
                <span class="font-medium">
                  {{ node.label }}
                </span>
              </div>
              <p
                v-if="node.comentario"
                class="text-fg-secondary text-xs"
              >
                {{ node.comentario }}
              </p>
            </div>
            <div class="flex flex-col gap-1">
              <TorqBtn
                size="xs"
                variant="ghost"
                @click="solicitarEdicao(node)"
              >
                <TorqIcon
                  icon="mdi:pencil"
                  class="mr-1"
                />
                Editar
              </TorqBtn>
              <TorqBtn
                size="xs"
                variant="ghost"
                @click="solicitarRemocao(node)"
              >
                <TorqIcon
                  icon="mdi:delete-outline"
                  class="mr-1"
                />
                Remover
              </TorqBtn>
            </div>
          </li>
        </ul>
      </section>

      <!-- TAB: Expressões condicionais -->
      <section v-else-if="activeTab === 'expressoes'">
        <div class="mb-3 flex items-center justify-between">
          <h3 class="text-fg text-sm font-semibold">
            Expressões condicionais que usam {{ atributo.nome }}
          </h3>
          <TorqBtn
            size="sm"
            variant="secondary"
            @click="solicitarCriacao('ExpressaoCondicional')"
          >
            <TorqIcon
              icon="mdi:plus"
              class="mr-1.5"
            />
            Nova expressão
          </TorqBtn>
        </div>

        <div
          v-if="expressoes.length === 0"
          class="text-fg-secondary text-sm"
        >
          Nenhuma expressão condicional ligada a este atributo.
        </div>

        <ul
          v-else
          class="space-y-2"
        >
          <li
            v-for="node in expressoes"
            :key="node.id"
            class="border-border bg-surface-subtle text-fg flex items-start justify-between gap-2 rounded-lg border px-3 py-2 text-sm"
          >
            <div class="flex flex-1 flex-col gap-1">
              <div class="flex items-center gap-2">
                <TorqIcon
                  :icon="node.icon"
                  class="text-primary-500 text-base"
                />
                <span class="font-medium">
                  {{ node.label }}
                </span>
              </div>
              <p
                v-if="node.comentario"
                class="text-fg-secondary text-xs"
              >
                {{ node.comentario }}
              </p>
            </div>
            <div class="flex flex-col gap-1">
              <TorqBtn
                size="xs"
                variant="ghost"
                @click="solicitarEdicao(node)"
              >
                <TorqIcon
                  icon="mdi:pencil"
                  class="mr-1"
                />
                Editar
              </TorqBtn>
              <TorqBtn
                size="xs"
                variant="ghost"
                @click="solicitarRemocao(node)"
              >
                <TorqIcon
                  icon="mdi:delete-outline"
                  class="mr-1"
                />
                Remover
              </TorqBtn>
            </div>
          </li>
        </ul>
      </section>

      <!-- TAB: Iterações -->
      <section v-else-if="activeTab === 'iteracoes'">
        <div class="mb-3 flex items-center justify-between">
          <h3 class="text-fg text-sm font-semibold">
            Iterações relacionadas a {{ atributo.nome }}
          </h3>
          <TorqBtn
            size="sm"
            variant="secondary"
            @click="solicitarCriacao('Iteracao')"
          >
            <TorqIcon
              icon="mdi:plus"
              class="mr-1.5"
            />
            Nova iteração
          </TorqBtn>
        </div>

        <div
          v-if="iteracoes.length === 0"
          class="text-fg-secondary text-sm"
        >
          Nenhuma iteração configurada para este atributo.
        </div>

        <ul
          v-else
          class="space-y-2"
        >
          <li
            v-for="node in iteracoes"
            :key="node.id"
            class="border-border bg-surface-subtle text-fg flex items-start justify-between gap-2 rounded-lg border px-3 py-2 text-sm"
          >
            <div class="flex flex-1 flex-col gap-1">
              <div class="flex items-center gap-2">
                <TorqIcon
                  :icon="node.icon"
                  class="text-primary-500 text-base"
                />
                <span class="font-medium">
                  {{ node.label }}
                </span>
              </div>
              <p
                v-if="node.comentario"
                class="text-fg-secondary text-xs"
              >
                {{ node.comentario }}
              </p>
            </div>
            <div class="flex flex-col gap-1">
              <TorqBtn
                size="xs"
                variant="ghost"
                @click="solicitarEdicao(node)"
              >
                <TorqIcon
                  icon="mdi:pencil"
                  class="mr-1"
                />
                Editar
              </TorqBtn>
              <TorqBtn
                size="xs"
                variant="ghost"
                @click="solicitarRemocao(node)"
              >
                <TorqIcon
                  icon="mdi:delete-outline"
                  class="mr-1"
                />
                Remover
              </TorqBtn>
            </div>
          </li>
        </ul>
      </section>

      <!-- TAB: Tabelas -->
      <section v-else-if="activeTab === 'tabelas'">
        <div class="mb-3 flex items-center justify-between">
          <h3 class="text-fg text-sm font-semibold">Tabelas ligadas a {{ atributo.nome }}</h3>
          <TorqBtn
            size="sm"
            variant="secondary"
            @click="solicitarCriacao('DefinicaoTabela')"
          >
            <TorqIcon
              icon="mdi:plus"
              class="mr-1.5"
            />
            Nova definição de tabela
          </TorqBtn>
        </div>

        <div
          v-if="tabelas.length === 0"
          class="text-fg-secondary text-sm"
        >
          Nenhuma definição de tabela ligada a este atributo.
        </div>

        <ul
          v-else
          class="space-y-2"
        >
          <li
            v-for="node in tabelas"
            :key="node.id"
            class="border-border bg-surface-subtle text-fg flex items-start justify-between gap-2 rounded-lg border px-3 py-2 text-sm"
          >
            <div class="flex flex-1 flex-col gap-1">
              <div class="flex items-center gap-2">
                <TorqIcon
                  :icon="node.icon"
                  class="text-primary-500 text-base"
                />
                <span class="font-medium">
                  {{ node.label }}
                </span>
              </div>
              <p
                v-if="node.comentario"
                class="text-fg-secondary text-xs"
              >
                {{ node.comentario }}
              </p>
            </div>
            <div class="flex flex-col gap-1">
              <TorqBtn
                size="xs"
                variant="ghost"
                @click="solicitarEdicao(node)"
              >
                <TorqIcon
                  icon="mdi:pencil"
                  class="mr-1"
                />
                Editar
              </TorqBtn>
              <TorqBtn
                size="xs"
                variant="ghost"
                @click="solicitarRemocao(node)"
              >
                <TorqIcon
                  icon="mdi:delete-outline"
                  class="mr-1"
                />
                Remover
              </TorqBtn>
            </div>
          </li>
        </ul>
      </section>
    </TorqCard>
  </div>
</template>
