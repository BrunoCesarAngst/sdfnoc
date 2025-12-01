<script setup lang="ts">
import { computed, reactive, ref, watch, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import {
  TorqBtn,
  TorqTabs,
  type TabItem,
  getGlobalNotifications,
  TorqSkeletonForm,
} from "@torq/ds";
import TorqToolbarCard from "@/components/TorqToolbarCard.vue";
import TorqTable from "@/components/TorqTable.vue";
import { TorqInput, TorqSelect } from "@/components";
import TorqDialogWrapper from "@/components/TorqDialogWrapper.vue";
import type { Entidade, Atributo, Tabela, Regra } from "@/types";
import { useEntidadeStore } from "@/stores/entidade";
import { atributosMock, tabelasMock, regrasMock } from "@/mocks/data";

const route = useRoute();
const router = useRouter();
const entidadeStore = useEntidadeStore();
const notifications = getGlobalNotifications();

const abaAtiva = ref<string>("dados");
const carregando = ref(false);
const erroCarregamento = ref<string | null>(null);
const mostrarDialogExclusao = ref(false);

const atributoSelecionado = ref<number | null>(null);
const tabelaSelecionada = ref<number | null>(null);
const regraSelecionada = ref<number | null>(null);
const paiSelecionado = ref<number | null>(null);

const tabs: TabItem[] = [
  { id: "dados", label: "Dados Gerais" },
  { id: "atributos", label: "Atributos" },
  { id: "tabelas", label: "Tabelas" },
  { id: "regras", label: "Regras" },
];

function criarEntidadeVazia(): Entidade {
  return {
    id: 0,
    nome: "",
    especializacao: null,
    uuid: globalThis.crypto?.randomUUID?.() ?? `ent-${Date.now()}`,
    filhos: [],
    atributos: [],
    tabelas: [],
    regras: [],
    pai: null,
  };
}

const formulario = reactive<Entidade>(criarEntidadeVazia());

const isNova = computed(() => route.name === "torq-entidade-nova");
const titulo = computed(() =>
  isNova.value ? "Nova Entidade" : `Editar ${formulario.nome || "Entidade"}`,
);
const podeRemover = computed(() => !isNova.value && Boolean(formulario.id));

const atributosColunas = [
  { key: "codigo", label: "Código", width: "120px" },
  { key: "nome", label: "Nome" },
  { key: "tipoDado", label: "Tipo", width: "120px" },
  { key: "codigoRetorno", label: "Código Retorno", width: "160px" },
  { key: "acoes", label: "Ações", width: "100px" },
];

const tabelasColunas = [
  { key: "codigo", label: "Código", width: "120px" },
  { key: "nome", label: "Nome" },
  { key: "referencia", label: "Referência", width: "140px" },
  { key: "habilitada", label: "Habilitada", width: "120px" },
  { key: "acoes", label: "Ações", width: "100px" },
];

const regrasColunas = [
  { key: "codigo", label: "Código", width: "120px" },
  { key: "nome", label: "Nome" },
  { key: "desabilitada", label: "Status", width: "140px" },
  { key: "acoes", label: "Ações", width: "100px" },
];

const atributosLista = computed(() => (formulario.atributos ?? []) as Atributo[]);
const tabelasLista = computed(() => (formulario.tabelas ?? []) as Tabela[]);
const regrasLista = computed(() => (formulario.regras ?? []) as Regra[]);

const atributosDisponiveis = computed(() =>
  atributosMock.filter(
    (attr) => !atributosLista.value.some((selecionado) => selecionado.id === attr.id),
  ),
);

const tabelasDisponiveis = computed(() =>
  tabelasMock.filter((tbl) => !tabelasLista.value.some((selecionado) => selecionado.id === tbl.id)),
);

const regrasDisponiveis = computed(() =>
  regrasMock.filter(
    (regra) => !regrasLista.value.some((selecionado) => selecionado.id === regra.id),
  ),
);

function encontrarNoArvore(id: number): { node: Entidade; parent: Entidade | null } | null {
  const pilha: Array<{ node: Entidade; parent: Entidade | null }> = entidadeStore.arvore.map(
    (node) => ({ node, parent: null }),
  );
  while (pilha.length) {
    const atual = pilha.pop()!;
    if (atual.node.id === id) {
      return atual;
    }
    atual.node.filhos?.forEach((filho) => pilha.push({ node: filho, parent: atual.node }));
  }
  return null;
}

const descendentesIds = computed(() => {
  if (!formulario.id) return new Set<number>();
  const conjunto = new Set<number>();
  const encontrado = encontrarNoArvore(formulario.id);
  const percorrer = (ent?: Entidade) => {
    ent?.filhos?.forEach((filho) => {
      conjunto.add(filho.id);
      percorrer(filho);
    });
  };
  percorrer(encontrado?.node);
  return conjunto;
});

const opcoesPai = computed(() => {
  const opcoes: Array<{ value: number | null; label: string; disabled?: boolean }> = [
    { value: null, label: "Sem pai (raiz)" },
  ];

  const descendants = descendentesIds.value;
  const atualId = formulario.id;

  const visitar = (lista: Entidade[], profundidade: number) => {
    lista.forEach((entidade) => {
      if (entidade.id === atualId || descendants.has(entidade.id)) {
        visitar(entidade.filhos ?? [], profundidade + 1);
        return;
      }
      opcoes.push({
        value: entidade.id,
        label: `${"— ".repeat(profundidade)}${entidade.nome}`,
      });
      if (entidade.filhos?.length) {
        visitar(entidade.filhos, profundidade + 1);
      }
    });
  };

  visitar(entidadeStore.arvore, 0);
  return opcoes;
});

function atualizarPaiSelecionado(id: number) {
  const encontrado = encontrarNoArvore(id);
  paiSelecionado.value = encontrado?.parent?.id ?? null;
}

function garantirColecoes() {
  formulario.atributos = formulario.atributos ?? [];
  formulario.tabelas = formulario.tabelas ?? [];
  formulario.regras = formulario.regras ?? [];
  formulario.filhos = formulario.filhos ?? [];
}

async function carregarEntidade() {
  carregando.value = true;
  erroCarregamento.value = null;
  try {
    if (isNova.value) {
      Object.assign(formulario, criarEntidadeVazia());
      const paiQuery = Number(route.query.pai);
      paiSelecionado.value = Number.isFinite(paiQuery) ? paiQuery : null;
      garantirColecoes();
      return;
    }

    const idParam = Number(route.params.id);
    if (Number.isNaN(idParam)) {
      throw new Error("Identificador inválido.");
    }
    await entidadeStore.selecionar(idParam);
    if (entidadeStore.selecionada) {
      Object.assign(formulario, JSON.parse(JSON.stringify(entidadeStore.selecionada)));
      garantirColecoes();
      atualizarPaiSelecionado(formulario.id);
    }
  } catch (error) {
    erroCarregamento.value = (error as Error).message;
  } finally {
    carregando.value = false;
  }
}

function montarPaiParaSalvar(): Entidade | null {
  if (paiSelecionado.value == null) {
    return null;
  }
  const parentNode = encontrarNoArvore(paiSelecionado.value)?.node;
  if (!parentNode) {
    return {
      id: paiSelecionado.value,
      nome: "",
      especializacao: null,
      uuid: "",
      filhos: [],
    };
  }
  return {
    id: parentNode.id,
    nome: parentNode.nome,
    especializacao: parentNode.especializacao ?? null,
    uuid: parentNode.uuid,
    filhos: [],
  };
}

async function salvarEntidade() {
  try {
    carregando.value = true;
    garantirColecoes();
    formulario.pai = montarPaiParaSalvar();
    const salvo = await entidadeStore.salvar(JSON.parse(JSON.stringify(formulario)));
    notifications?.success("Entidade salva com sucesso.", "Entidades", 4000);
    if (isNova.value && salvo) {
      router.replace({ name: "torq-entidade-detalhe", params: { id: salvo.id } });
    } else {
      await entidadeStore.selecionar(salvo?.id ?? formulario.id);
      atualizarPaiSelecionado(salvo?.id ?? formulario.id);
    }
  } catch (error) {
    notifications?.error((error as Error).message, "Erro ao salvar", 6000);
  } finally {
    carregando.value = false;
  }
}

function cancelar() {
  router.push({ name: "torq-entidades" });
}

async function removerEntidade() {
  if (!formulario.id) return;
  try {
    carregando.value = true;
    await entidadeStore.remover(formulario.id);
    notifications?.success("Entidade excluída.", "Entidades", 4000);
    router.push({ name: "torq-entidades" });
  } catch (error) {
    notifications?.error((error as Error).message, "Erro ao excluir", 6000);
  } finally {
    carregando.value = false;
    mostrarDialogExclusao.value = false;
  }
}

function adicionarAtributo() {
  if (atributoSelecionado.value == null) return;
  const atributo = atributosMock.find((attr) => attr.id === atributoSelecionado.value);
  if (!atributo) return;
  if (!formulario.atributos?.some((attr) => attr.id === atributo.id)) {
    formulario.atributos = [...(formulario.atributos ?? []), JSON.parse(JSON.stringify(atributo))];
  }
  atributoSelecionado.value = null;
}

function removerAtributo(id: number) {
  formulario.atributos = (formulario.atributos ?? []).filter((attr) => attr.id !== id);
}

function adicionarTabela() {
  if (tabelaSelecionada.value == null) return;
  const tabela = tabelasMock.find((tbl) => tbl.id === tabelaSelecionada.value);
  if (!tabela) return;
  if (!formulario.tabelas?.some((tbl) => tbl.id === tabela.id)) {
    formulario.tabelas = [...(formulario.tabelas ?? []), JSON.parse(JSON.stringify(tabela))];
  }
  tabelaSelecionada.value = null;
}

function removerTabela(id: number) {
  formulario.tabelas = (formulario.tabelas ?? []).filter((tbl) => tbl.id !== id);
}

function adicionarRegra() {
  if (regraSelecionada.value == null) return;
  const regra = regrasMock.find((reg) => reg.id === regraSelecionada.value);
  if (!regra) return;
  if (!formulario.regras?.some((reg) => reg.id === regra.id)) {
    const copia = JSON.parse(JSON.stringify(regra)) as Regra;
    if (formulario.id) {
      copia.entidade = {
        id: formulario.id,
        uuid: formulario.uuid,
        nome: formulario.nome,
        especializacao: formulario.especializacao ?? null,
      };
    } else {
      copia.entidade = null;
    }
    formulario.regras = [...(formulario.regras ?? []), copia];
  }
  regraSelecionada.value = null;
}

function removerRegra(id: number) {
  formulario.regras = (formulario.regras ?? []).filter((reg) => reg.id !== id);
}

watch(
  () => [route.params.id, route.name],
  () => {
    carregarEntidade();
  },
  { immediate: true },
);

onMounted(async () => {
  if (!entidadeStore.arvore.length) {
    await entidadeStore.carregarArvore();
  }
});
</script>

<template>
  <TorqToolbarCard
    :title="titulo"
    subtitle="Gerencie dados e relacionamentos da entidade"
  >
    <template #actions>
      <TorqBtn
        variant="ghost"
        size="lg"
        @click="cancelar"
      >
        Voltar
      </TorqBtn>
      <TorqBtn
        v-if="podeRemover"
        variant="danger"
        size="lg"
        :disabled="carregando"
        @click="mostrarDialogExclusao = true"
      >
        Remover
      </TorqBtn>
      <TorqBtn
        variant="primary"
        size="lg"
        :loading="carregando"
        @click="salvarEntidade"
      >
        Salvar
      </TorqBtn>
    </template>

    <div
      v-if="erroCarregamento"
      class="bg-danger-50 border-danger-200 text-danger-700 rounded-xl border p-4"
    >
      {{ erroCarregamento }}
    </div>

    <!-- Skeleton durante carregamento inicial -->
    <TorqSkeletonForm
      v-else-if="carregando && !formulario.id && !isNova"
      :fields="4"
      :columns="2"
    />

    <div
      v-else
      class="space-y-6"
    >
      <TorqTabs
        v-model="abaAtiva"
        :tabs="tabs"
        :closable="false"
      />

      <div
        v-if="abaAtiva === 'dados'"
        class="grid gap-4 md:grid-cols-2"
      >
        <TorqInput
          v-model="formulario.nome"
          label="Nome"
          placeholder="Nome da entidade"
          required
        />
        <TorqInput
          v-model="formulario.especializacao"
          label="Especialização"
          placeholder="Código da especialização"
        />
        <TorqInput
          v-model="formulario.uuid"
          label="UUID"
          placeholder="Identificador único"
          readonly
        />
        <TorqSelect
          v-model="paiSelecionado"
          :itens="opcoesPai"
          item-text="label"
          item-value="value"
          label="Entidade pai"
          placeholder="Selecione a entidade pai (opcional)"
        />
      </div>

      <div
        v-if="abaAtiva === 'atributos'"
        class="space-y-4"
      >
        <div class="flex flex-col gap-3 md:flex-row md:items-end">
          <TorqSelect
            v-model="atributoSelecionado"
            :itens="atributosDisponiveis"
            item-text="nomeCompleto"
            item-value="id"
            label="Adicionar atributo"
            placeholder="Selecione um atributo"
          />
          <TorqBtn
            variant="secondary"
            size="md"
            :disabled="atributoSelecionado === null"
            @click="adicionarAtributo"
          >
            Adicionar
          </TorqBtn>
        </div>

        <TorqTable
          title="Atributos"
          :columns="atributosColunas"
          :items="atributosLista as unknown as Record<string, unknown>[]"
          search-placeholder="Buscar atributo"
        >
          <template #cell-acoes="{ row }">
            <TorqBtn
              variant="ghost"
              size="sm"
              @click="removerAtributo(row.id)"
            >
              Remover
            </TorqBtn>
          </template>
        </TorqTable>
      </div>

      <div
        v-if="abaAtiva === 'tabelas'"
        class="space-y-4"
      >
        <div class="flex flex-col gap-3 md:flex-row md:items-end">
          <TorqSelect
            v-model="tabelaSelecionada"
            :itens="tabelasDisponiveis"
            item-text="nome"
            item-value="id"
            label="Adicionar tabela"
            placeholder="Selecione uma tabela"
          />
          <TorqBtn
            variant="secondary"
            size="md"
            :disabled="tabelaSelecionada === null"
            @click="adicionarTabela"
          >
            Adicionar
          </TorqBtn>
        </div>

        <TorqTable
          title="Tabelas"
          :columns="tabelasColunas"
          :items="tabelasLista as unknown as Record<string, unknown>[]"
          search-placeholder="Buscar tabela"
        >
          <template #cell-habilitada="{ value }">
            {{ value ? "Sim" : "Não" }}
          </template>
          <template #cell-acoes="{ row }">
            <TorqBtn
              variant="ghost"
              size="sm"
              @click="removerTabela(row.id)"
            >
              Remover
            </TorqBtn>
          </template>
        </TorqTable>
      </div>

      <div
        v-if="abaAtiva === 'regras'"
        class="space-y-4"
      >
        <div class="flex flex-col gap-3 md:flex-row md:items-end">
          <TorqSelect
            v-model="regraSelecionada"
            :itens="regrasDisponiveis"
            item-text="nome"
            item-value="id"
            label="Adicionar regra existente"
            placeholder="Selecione uma regra"
          />
          <div class="flex gap-2">
            <TorqBtn
              variant="secondary"
              size="md"
              :disabled="regraSelecionada === null"
              @click="adicionarRegra"
            >
              Vincular regra
            </TorqBtn>
            <TorqBtn
              variant="ghost"
              size="md"
              @click="router.push({ name: 'torq-regras', query: { codigo: '' } })"
            >
              Ver biblioteca
            </TorqBtn>
          </div>
        </div>

        <TorqTable
          title="Regras vinculadas"
          :columns="regrasColunas"
          :items="regrasLista as unknown as Record<string, unknown>[]"
          search-placeholder="Buscar regra"
        >
          <template #cell-desabilitada="{ value }">
            {{ value ? "Desativada" : "Ativa" }}
          </template>
          <template #cell-acoes="{ row }">
            <TorqBtn
              variant="ghost"
              size="sm"
              @click="removerRegra(row.id)"
            >
              Remover
            </TorqBtn>
          </template>
        </TorqTable>
      </div>
    </div>
  </TorqToolbarCard>

  <TorqDialogWrapper
    v-model="mostrarDialogExclusao"
    title="Remover entidade"
    description="Tem certeza que deseja remover esta entidade e todos os seus filhos? Essa ação não poderá ser desfeita."
    confirm-label="Remover"
    cancel-label="Cancelar"
    confirm-variant="danger"
    :loading="carregando"
    @confirm="removerEntidade"
  >
    <p class="text-fg-secondary text-sm">
      Todas as entidades descendentes serão removidas em conjunto.
    </p>
  </TorqDialogWrapper>
</template>
