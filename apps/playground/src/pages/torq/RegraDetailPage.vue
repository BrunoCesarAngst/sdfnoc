<script setup lang="ts">
import { computed, onMounted, onBeforeUnmount, reactive, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import {
  TorqBtn,
  TorqIcon,
  TorqJsonEditor,
  TorqCard,
  TorqAlert,
  getGlobalNotifications,
} from "@torq/ds";
import TorqToolbarCard from "@/components/TorqToolbarCard.vue";
import TorqTable from "@/components/TorqTable.vue";
import {
  TorqCheckbox,
  TorqInput,
  TorqSelect,
  TorqRuleTreeView,
  TorqInstructionAssignmentDialog,
  TorqInstructionExpressionDialog,
  TorqInstructionIterationDialog,
  TorqInstructionRestrictionDialog,
  TorqInstructionStatesDialog,
  TorqInstructionTableDialog,
} from "@/components";
import TorqRuleActionsBar from "@/components/TorqRuleActionsBar.vue";
import TorqDialogWrapper from "@/components/TorqDialogWrapper.vue";
import TorqRuleContextMenu, {
  type RuleMenuAction,
  type RuleMenuGroup,
} from "@/components/TorqRuleContextMenu.vue";
import type { TorqAssignmentResult } from "@/components/TorqInstructionAssignmentDialog.vue";
import type { TorqStatesResult } from "@/components/TorqInstructionStatesDialog.vue";
import type { TorqExpressionResult } from "@/components/TorqInstructionExpressionDialog.vue";
import type { TorqIterationResult } from "@/components/TorqInstructionIterationDialog.vue";
import type { TorqRestrictionResult } from "@/components/TorqInstructionRestrictionDialog.vue";
import type { TorqTableResult } from "@/components/TorqInstructionTableDialog.vue";
import type { Regra, RegraEscopo, RegraEntidadeResumo, Entidade } from "@/types";
import { useRegraStore } from "@/stores/regra";
import { useEntidadeStore } from "@/stores/entidade";
import { atributosMock, tabelasMock } from "@/mocks/data";

const route = useRoute();
const router = useRouter();
const regraStore = useRegraStore();
const entidadeStore = useEntidadeStore();
const notifications = getGlobalNotifications();
const jsonEditorRef = ref<InstanceType<typeof TorqJsonEditor> | null>(null);

const carregando = ref(false);
const erroCarregamento = ref<string | null>(null);
const dialogAtalhosAberto = ref(false);
const versaoAtualSelecionada = ref(true);

interface RuleTreeNode {
  id: string;
  label: string;
  tipo: "expressao" | "atribuicao" | "restricao" | "iteracao" | "tabela" | "estados" | "bloco";
  icon: string;
  comentario?: string | null;
  comentado?: boolean;
  children?: RuleTreeNode[];
}

const arvoreRegra = ref<RuleTreeNode[]>([
  {
    id: "exp-1",
    label: "Se atributo 40.305 = PREMIUM",
    tipo: "expressao",
    icon: "mdi-source-branch",
    comentado: false,
    comentario: "Validação premium",
    children: [
      {
        id: "then-1",
        label: "Então",
        tipo: "bloco",
        icon: "mdi-check-circle-outline",
        children: [
          {
            id: "att-1",
            label: "Obrigar opcional 305",
            tipo: "atribuicao",
            icon: "mdi-playlist-check",
          },
        ],
      },
      {
        id: "else-1",
        label: "Senão",
        tipo: "bloco",
        icon: "mdi-close-circle-outline",
        children: [
          {
            id: "tbl-1",
            label: "Aplicar tabela de descontos CAB-ACC-01",
            tipo: "tabela",
            icon: "mdi-table-plus",
          },
        ],
      },
    ],
  },
]);

const ativosArvore = ref<string[]>([]);
const selecionado = ref<RuleTreeNode | null>(null);
const clipboard = ref<RuleTreeNode[]>([]);
const dicaUsabilidade = ref(false);
let dicaTimeoutId: number | null = null;
const contextoVisivel = ref(false);
const contextoPos = reactive({ x: 0, y: 0 });
const contextoNode = ref<RuleTreeNode | null>(null);

const dialogAtribuicaoAberto = ref(false);
const dialogAtribuicaoModo = ref<"sibling" | "child">("sibling");
const dialogAtribuicaoAlvo = ref<RuleTreeNode | null>(null);

const atributosDisponiveis = computed(() =>
  atributosMock.map((attr) => ({
    id: attr.id,
    nome: attr.nomeCompleto ?? attr.nome,
    tipo: attr.tipoDado ?? null,
  }))
);

const dialogEstadosAberto = ref(false);
const dialogEstadosModo = ref<"sibling" | "child">("sibling");
const dialogEstadosAlvo = ref<RuleTreeNode | null>(null);

const dialogExpressaoAberto = ref(false);
const dialogExpressaoModo = ref<"sibling" | "child">("sibling");
const dialogExpressaoAlvo = ref<RuleTreeNode | null>(null);
const dialogExpressaoInitial = ref<Partial<TorqExpressionResult> | null>(null);

const dialogIteracaoAberto = ref(false);
const dialogIteracaoModo = ref<"sibling" | "child">("sibling");
const dialogIteracaoAlvo = ref<RuleTreeNode | null>(null);
const dialogIteracaoInitial = ref<Partial<TorqIterationResult> | null>(null);

const dialogRestricaoAberto = ref(false);
const dialogRestricaoModo = ref<"sibling" | "child">("sibling");
const dialogRestricaoAlvo = ref<RuleTreeNode | null>(null);
const dialogRestricaoInitial = ref<Partial<TorqRestrictionResult> | null>(null);

const dialogTabelaAberto = ref(false);
const dialogTabelaModo = ref<"sibling" | "child">("sibling");
const dialogTabelaAlvo = ref<RuleTreeNode | null>(null);
const dialogTabelaInitial = ref<Partial<TorqTableResult> | null>(null);

const tabelasDisponiveis = computed(() =>
  tabelasMock.map((tabela) => ({
    id: tabela.id,
    codigo: tabela.codigo,
    nome: tabela.nome,
    referencia: tabela.referencia ?? null,
  }))
);

const operadoresEstados = [
  { id: "=", nome: "Igual (=)" },
  { id: "+", nome: "Adicionar (+)" },
];

const contextoTemItem = computed(() => contextoNode.value !== null);
const dialogParentLabel = computed(() => {
  if (!dialogAtribuicaoAberto.value) return null;
  return calcularLabelPai(dialogAtribuicaoAlvo.value, dialogAtribuicaoModo.value);
});

const dialogEstadosParentLabel = computed(() => {
  if (!dialogEstadosAberto.value) return null;
  return calcularLabelPai(dialogEstadosAlvo.value, dialogEstadosModo.value);
});

const dialogExpressaoParentLabel = computed(() => {
  if (!dialogExpressaoAberto.value) return null;
  return calcularLabelPai(dialogExpressaoAlvo.value, dialogExpressaoModo.value);
});

const dialogIteracaoParentLabel = computed(() => {
  if (!dialogIteracaoAberto.value) return null;
  return calcularLabelPai(dialogIteracaoAlvo.value, dialogIteracaoModo.value);
});

const dialogRestricaoParentLabel = computed(() => {
  if (!dialogRestricaoAberto.value) return null;
  return calcularLabelPai(dialogRestricaoAlvo.value, dialogRestricaoModo.value);
});

const dialogTabelaParentLabel = computed(() => {
  if (!dialogTabelaAberto.value) return null;
  return calcularLabelPai(dialogTabelaAlvo.value, dialogTabelaModo.value);
});

const menuAdicionarDefault = [
  {
    title: "Atribuição",
    icon: "mdi-arrow-left-bold-box-outline",
    action: "adicionar",
    type: "atribuicao",
  },
  {
    title: "Restrição",
    icon: "mdi-comment-alert-outline",
    action: "adicionar",
    type: "restricao",
  },
  {
    title: "Expressão condicional",
    icon: "mdi-comment-quote-outline",
    action: "adicionar",
    type: "expressao",
  },
  {
    title: "Estados possíveis",
    icon: "mdi-code-parentheses-box",
    action: "adicionar",
    type: "estados",
  },
  {
    title: "Tabela",
    icon: "mdi-table-large-plus",
    action: "adicionar",
    type: "tabela",
  },
  {
    title: "Iteração",
    icon: "mdi-debug-step-over",
    action: "adicionar",
    type: "iteracao",
  },
] satisfies RuleMenuGroup["items"];

const menuActions = computed<RuleMenuAction[]>(() => [
  {
    title: "Copiar para área de transferência",
    icon: "mdi-content-copy",
    action: "copiar",
    disabled: !contextoTemItem.value,
  },
  {
    title: "Colar antes",
    icon: "mdi-tag-arrow-up-outline",
    action: "colar",
    type: "antes",
    disabled: clipboard.value.length === 0,
  },
  {
    title: "Colar depois",
    icon: "mdi-tag-arrow-down",
    action: "colar",
    type: "depois",
    disabled: clipboard.value.length === 0,
  },
  {
    title: "Editar",
    icon: "mdi-pencil",
    action: "editar",
    disabled: !contextoTemItem.value,
  },
  {
    title: "Remover",
    icon: "mdi-minus",
    action: "deletar",
    disabled: !contextoTemItem.value,
  },
]);

const menuGroups = computed<RuleMenuGroup[]>(() => [
  {
    title: "Adicionar",
    items: menuAdicionarDefault,
  },
]);

const novoEscopo = reactive<{ codigo: string; nome: string }>({ codigo: "", nome: "" });
const entidadeSelecionada = ref<RegraEntidadeResumo | null>(null);
const especializacaoEntidade = computed(() => entidadeSelecionada.value?.especializacao ?? "");

const colunasEscopos = [
  { key: "codigo", label: "Código", width: "120px" },
  { key: "nome", label: "Nome" },
  { key: "acoes", label: "Ações", width: "140px" },
];

const opcoesEntidade = computed<RegraEntidadeResumo[]>(() => {
  const itens: RegraEntidadeResumo[] = [];
  const percorrer = (lista: Entidade[]) => {
    for (const entidade of lista) {
      itens.push({
        id: entidade.id,
        uuid: entidade.uuid,
        nome: entidade.nome,
        especializacao: entidade.especializacao,
      });
      if (entidade.filhos?.length) percorrer(entidade.filhos);
    }
  };
  percorrer(entidadeStore.arvore);
  return itens;
});

watch(
  opcoesEntidade,
  (lista: RegraEntidadeResumo[]) => {
    if (!lista.length) return;
    if (
      !entidadeSelecionada.value ||
      !lista.some((item) => item.id === entidadeSelecionada.value?.id)
    ) {
      entidadeSelecionada.value = lista[0];
      if (isNova.value) {
        formulario.entidade = lista[0];
      }
    }
  },
  { immediate: true }
);

function criarRegraVazia(): Regra {
  return {
    id: 0,
    uuid: globalThis.crypto?.randomUUID?.() ?? `reg-${Date.now()}`,
    codigo: 0,
    nome: "",
    conteudo: '{"condicao":"","atributo":"","valor":"","acao":""}',
    desabilitada: false,
    escopos: [],
    entidade: null,
  };
}

const formulario = reactive<Regra>(criarRegraVazia());
const isNova = computed(() => route.name === "torq-regra-nova");
const titulo = computed(() =>
  isNova.value ? "Nova Regra" : `Editar regra ${formulario.codigo || ""}`
);

async function carregarRegra() {
  carregando.value = true;
  erroCarregamento.value = null;
  try {
    if (isNova.value) {
      Object.assign(formulario, criarRegraVazia());
      entidadeSelecionada.value = opcoesEntidade.value[0] ?? null;
      formulario.entidade = entidadeSelecionada.value;
      return;
    }
    const codigoParam = Number(route.params.codigo);
    if (Number.isNaN(codigoParam)) throw new Error("Código inválido.");
    await regraStore.selecionarPorCodigo(codigoParam);
    if (regraStore.selecionada) {
      Object.assign(formulario, JSON.parse(JSON.stringify(regraStore.selecionada)));
      entidadeSelecionada.value = formulario.entidade;
    }
  } catch (error) {
    erroCarregamento.value = (error as Error).message;
  } finally {
    carregando.value = false;
  }
}

async function salvarRegra() {
  if (jsonEditorRef.value && !jsonEditorRef.value.validate()) {
    notifications?.error(
      "JSON inválido. Ajuste o conteúdo antes de salvar.",
      "Erro na regra",
      6000
    );
    return;
  }
  try {
    carregando.value = true;
    formulario.entidade = entidadeSelecionada.value;
    const salva = await regraStore.salvar({ ...formulario });
    notifications?.success("Regra salva com sucesso.", "Regras", 4000);
    if (isNova.value && salva) {
      router.replace({ name: "torq-regra-detalhe", params: { codigo: salva.codigo } });
    }
  } catch (error) {
    notifications?.error((error as Error).message, "Erro ao salvar", 6000);
  } finally {
    carregando.value = false;
  }
}

async function removerRegra() {
  try {
    carregando.value = true;
    await regraStore.remover(formulario.id);
    notifications?.success("Regra removida.", "Regras", 4000);
    router.push({ name: "torq-regras" });
  } catch (error) {
    notifications?.error((error as Error).message, "Erro ao remover", 6000);
  } finally {
    carregando.value = false;
  }
}

function adicionarEscopo() {
  if (!novoEscopo.codigo || !novoEscopo.nome) return;
  const codigoNumero = Number(novoEscopo.codigo);
  const escopo: RegraEscopo = {
    id: Number(Date.now()),
    codigo: Number.isNaN(codigoNumero) ? Date.now() : codigoNumero,
    nome: novoEscopo.nome,
  };
  formulario.escopos.push(escopo);
  novoEscopo.codigo = "";
  novoEscopo.nome = "";
}

function removerEscopo(codigo: number) {
  formulario.escopos = formulario.escopos.filter((escopo: RegraEscopo) => escopo.codigo !== codigo);
}

function voltar() {
  router.push({ name: "torq-regras" });
}

function abrirNovaInstrucao() {
  abrirDialogoAtribuicao(selecionado.value, "sibling");
}

function mostrarDialogAtalhos() {
  dialogAtalhosAberto.value = true;
}

function carregarVersaoMock(target: "anterior" | "atual") {
  if (target === "anterior") {
    versaoAtualSelecionada.value = false;
    notifications?.info(
      "Versão anterior carregada (mock). Conecte ao histórico real quando disponível.",
      "Carregar versão",
      5000
    );
  } else {
    versaoAtualSelecionada.value = true;
    notifications?.success("Retornou para a versão atual armazenada.", "Carregar versão", 4000);
  }
}

interface LocatedNode {
  node: RuleTreeNode;
  parent: RuleTreeNode | null;
  siblings: RuleTreeNode[];
  index: number;
}

function localizarNo(
  id: string,
  nodes: RuleTreeNode[],
  parent: RuleTreeNode | null = null
): LocatedNode | null {
  for (let index = 0; index < nodes.length; index += 1) {
    const node = nodes[index];
    if (node.id === id) {
      return { node, parent, siblings: nodes, index };
    }
    const children = node.children;
    if (children?.length) {
      const found = localizarNo(id, children, node);
      if (found) {
        return found;
      }
    }
  }
  return null;
}

function handleActive(ids: string[]) {
  ativosArvore.value = ids;
  if (!ids.length) {
    selecionado.value = null;
    return;
  }
  const alvo = localizarNo(ids[0], arvoreRegra.value);
  selecionado.value = alvo?.node ?? null;
}

function gerarId(tipo: RuleTreeNode["tipo"]): string {
  return `${tipo}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

function gerarInstrucao(tipo: RuleTreeNode["tipo"]): RuleTreeNode {
  switch (tipo) {
    case "expressao":
      return {
        id: gerarId("expressao"),
        label: "Se (atributo == valor)",
        tipo: "expressao",
        icon: "mdi-source-branch",
        children: [
          {
            id: gerarId("bloco"),
            label: "Então",
            tipo: "bloco",
            icon: "mdi-check-circle-outline",
            children: [],
          },
          {
            id: gerarId("bloco"),
            label: "Senão",
            tipo: "bloco",
            icon: "mdi-close-circle-outline",
            children: [],
          },
        ],
      };
    case "atribuicao":
      return {
        id: gerarId("atribuicao"),
        label: "Definir atributo...",
        tipo: "atribuicao",
        icon: "mdi-playlist-check",
      };
    case "restricao":
      return {
        id: gerarId("restricao"),
        label: "Restringir valor...",
        tipo: "restricao",
        icon: "mdi-alert-circle-outline",
      };
    case "iteracao":
      return {
        id: gerarId("iteracao"),
        label: "Iterar valores...",
        tipo: "iteracao",
        icon: "mdi-repeat",
        children: [],
      };
    case "tabela":
      return {
        id: gerarId("tabela"),
        label: "Aplicar tabela...",
        tipo: "tabela",
        icon: "mdi-table-plus",
      };
    case "estados":
      return {
        id: gerarId("estados"),
        label: "Definir estados possíveis...",
        tipo: "estados",
        icon: "mdi-format-list-bulleted",
      };
    default:
      return {
        id: gerarId("bloco"),
        label: "Bloco",
        tipo: "bloco",
        icon: "mdi-shape-outline",
        children: [],
      };
  }
}

function mostrarDicaTemporaria() {
  dicaUsabilidade.value = true;
  if (dicaTimeoutId) {
    window.clearTimeout(dicaTimeoutId);
  }
  dicaTimeoutId = window.setTimeout(() => {
    dicaUsabilidade.value = false;
  }, 4000);
}

function calcularLabelPai(alvo: RuleTreeNode | null, modo: "sibling" | "child"): string | null {
  if (!alvo) return null;
  if (modo === "child") {
    return alvo.label;
  }
  const localizado = localizarNo(alvo.id, arvoreRegra.value);
  return localizado?.parent?.label ?? null;
}

function abrirDialogoAtribuicao(alvo: RuleTreeNode | null, modo: "sibling" | "child") {
  dialogAtribuicaoAlvo.value = alvo;
  dialogAtribuicaoModo.value = modo;
  dialogAtribuicaoAberto.value = true;
  fecharMenuContexto();
}

function abrirDialogoEstados(alvo: RuleTreeNode | null, modo: "sibling" | "child") {
  dialogEstadosAlvo.value = alvo;
  dialogEstadosModo.value = modo;
  dialogEstadosAberto.value = true;
  fecharMenuContexto();
}

function abrirDialogoExpressao(
  alvo: RuleTreeNode | null,
  modo: "sibling" | "child",
  initial?: Partial<TorqExpressionResult> | null
) {
  dialogExpressaoAlvo.value = alvo;
  dialogExpressaoModo.value = modo;
  dialogExpressaoInitial.value = initial ?? null;
  dialogExpressaoAberto.value = true;
  fecharMenuContexto();
}

function abrirDialogoIteracao(
  alvo: RuleTreeNode | null,
  modo: "sibling" | "child",
  initial?: Partial<TorqIterationResult> | null
) {
  dialogIteracaoAlvo.value = alvo;
  dialogIteracaoModo.value = modo;
  dialogIteracaoInitial.value = initial ?? null;
  dialogIteracaoAberto.value = true;
  fecharMenuContexto();
}

function abrirDialogoRestricao(
  alvo: RuleTreeNode | null,
  modo: "sibling" | "child",
  initial?: Partial<TorqRestrictionResult> | null
) {
  dialogRestricaoAlvo.value = alvo;
  dialogRestricaoModo.value = modo;
  dialogRestricaoInitial.value = initial ?? null;
  dialogRestricaoAberto.value = true;
  fecharMenuContexto();
}

function abrirDialogoTabela(
  alvo: RuleTreeNode | null,
  modo: "sibling" | "child",
  initial?: Partial<TorqTableResult> | null
) {
  dialogTabelaAlvo.value = alvo;
  dialogTabelaModo.value = modo;
  dialogTabelaInitial.value = initial ?? null;
  dialogTabelaAberto.value = true;
  fecharMenuContexto();
}

function adicionarInstrucaoDepois(tipo: RuleTreeNode["tipo"]) {
  const alvo = selecionado.value ? localizarNo(selecionado.value.id, arvoreRegra.value) : null;
  const novo = gerarInstrucao(tipo);
  if (!alvo) {
    arvoreRegra.value = [...arvoreRegra.value, novo];
    handleActive([novo.id]);
  } else {
    alvo.siblings.splice(alvo.index + 1, 0, novo);
    handleActive([novo.id]);
  }
  mostrarDicaTemporaria();
}

function removerSelecionado() {
  if (!selecionado.value) return;
  const alvo = localizarNo(selecionado.value.id, arvoreRegra.value);
  if (!alvo) return;
  alvo.siblings.splice(alvo.index, 1);
  selecionado.value = null;
  ativosArvore.value = [];
}

function clonarNo(node: RuleTreeNode): RuleTreeNode {
  const clone = JSON.parse(JSON.stringify(node)) as RuleTreeNode;
  const remap = (n: RuleTreeNode) => {
    n.id = gerarId(n.tipo);
    if (n.children?.length) {
      n.children.forEach(remap);
    }
  };
  remap(clone);
  return clone;
}

function copiarSelecionado() {
  if (!selecionado.value) return;
  clipboard.value = [clonarNo(selecionado.value), ...clipboard.value].slice(0, 8);
  notifications?.success("Instrução copiada para a área de transferência.", "Clipboard", 3000);
}

function colarDepois() {
  if (!clipboard.value.length) return;
  const origem = clonarNo(clipboard.value[0]);
  const alvo = selecionado.value ? localizarNo(selecionado.value.id, arvoreRegra.value) : null;
  if (!alvo) {
    arvoreRegra.value = [...arvoreRegra.value, origem];
  } else {
    alvo.siblings.splice(alvo.index + 1, 0, origem);
  }
  handleActive([origem.id]);
  mostrarDicaTemporaria();
}

function colarAntes() {
  if (!clipboard.value.length) return;
  const origem = clonarNo(clipboard.value[0]);
  const alvo = selecionado.value ? localizarNo(selecionado.value.id, arvoreRegra.value) : null;
  if (!alvo) {
    arvoreRegra.value = [origem, ...arvoreRegra.value];
  } else {
    alvo.siblings.splice(alvo.index, 0, origem);
  }
  handleActive([origem.id]);
  mostrarDicaTemporaria();
}

function colarComoFilho() {
  if (!clipboard.value.length) return;
  const origem = clonarNo(clipboard.value[0]);
  const alvo = selecionado.value ? localizarNo(selecionado.value.id, arvoreRegra.value) : null;
  if (!alvo) {
    arvoreRegra.value = [...arvoreRegra.value, origem];
  } else {
    const children = alvo.node.children ?? [];
    children.push(origem);
    alvo.node.children = children;
  }
  handleActive([origem.id]);
  mostrarDicaTemporaria();
}

function limparClipboard() {
  clipboard.value = [];
}

function atualizarComentarioSelecionado(valor: string) {
  if (!selecionado.value) return;
  selecionado.value.comentario = valor;
}

function atualizarComentadoSelecionado(valor: boolean) {
  if (!selecionado.value) return;
  selecionado.value.comentado = valor;
}

function handleAtribuicaoSubmit(payload: TorqAssignmentResult) {
  const alvo = dialogAtribuicaoAlvo.value
    ? localizarNo(dialogAtribuicaoAlvo.value.id, arvoreRegra.value)
    : null;

  const novo: RuleTreeNode = {
    id: gerarId("atribuicao"),
    label: `${payload.atributoNome} = ${payload.valorLabel}`,
    tipo: "atribuicao",
    icon: "mdi-playlist-check",
    comentario: payload.comentario ?? null,
    comentado: payload.comentado,
  };

  (novo as Record<string, unknown>).atributoId = payload.atributoId;
  (novo as Record<string, unknown>).valor = payload.valor;

  if (dialogAtribuicaoModo.value === "child") {
    const alvoNode = alvo?.node ?? dialogAtribuicaoAlvo.value;
    if (!alvoNode) {
      arvoreRegra.value = [...arvoreRegra.value, novo];
    } else {
      alvoNode.children = [...(alvoNode.children ?? []), novo];
    }
  } else if (!alvo) {
    arvoreRegra.value = [...arvoreRegra.value, novo];
  } else {
    alvo.siblings.splice(alvo.index + 1, 0, novo);
  }

  handleActive([novo.id]);
  mostrarDicaTemporaria();
  dialogAtribuicaoAberto.value = false;
  dialogAtribuicaoAlvo.value = null;
}

function handleEstadosSubmit(payload: TorqStatesResult) {
  const alvo = dialogEstadosAlvo.value
    ? localizarNo(dialogEstadosAlvo.value.id, arvoreRegra.value)
    : null;

  const novo: RuleTreeNode = {
    id: gerarId("estados"),
    label: `${payload.atributoNome} ${payload.operador} ${payload.valores.join(", ")}`,
    tipo: "estados",
    icon: "mdi-format-list-bulleted",
    comentario: payload.comentario ?? null,
    comentado: payload.comentado,
  };

  (novo as Record<string, unknown>).atributoId = payload.atributoId;
  (novo as Record<string, unknown>).valores = payload.valores;
  (novo as Record<string, unknown>).operador = payload.operador;

  if (dialogEstadosModo.value === "child") {
    const alvoNode = alvo?.node ?? dialogEstadosAlvo.value;
    if (!alvoNode) {
      arvoreRegra.value = [...arvoreRegra.value, novo];
    } else {
      alvoNode.children = [...(alvoNode.children ?? []), novo];
    }
  } else if (!alvo) {
    arvoreRegra.value = [...arvoreRegra.value, novo];
  } else {
    alvo.siblings.splice(alvo.index + 1, 0, novo);
  }

  handleActive([novo.id]);
  mostrarDicaTemporaria();
  dialogEstadosAberto.value = false;
  dialogEstadosAlvo.value = null;
}

function handleExpressaoSubmit(payload: TorqExpressionResult) {
  const alvo = dialogExpressaoAlvo.value
    ? localizarNo(dialogExpressaoAlvo.value.id, arvoreRegra.value)
    : null;

  const novo: RuleTreeNode = {
    id: gerarId("expressao"),
    label: payload.label,
    tipo: "expressao",
    icon: "mdi-source-branch",
    comentario: payload.comentario ?? null,
    comentado: payload.comentado,
    children: [
      {
        id: gerarId("bloco"),
        label: "Então",
        tipo: "bloco",
        icon: "mdi-check-circle-outline",
        children: [],
      },
      {
        id: gerarId("bloco"),
        label: "Senão",
        tipo: "bloco",
        icon: "mdi-close-circle-outline",
        children: [],
      },
    ],
  };

  const meta = novo as Record<string, unknown>;
  meta.atributoId = payload.atributoId ?? null;
  meta.atributoNome = payload.atributoNome ?? null;
  meta.operador = payload.operador;
  meta.valor = payload.valor;
  meta.condicao = payload.label;

  if (dialogExpressaoModo.value === "child") {
    const alvoNode = alvo?.node ?? dialogExpressaoAlvo.value;
    if (!alvoNode) {
      arvoreRegra.value = [...arvoreRegra.value, novo];
    } else {
      alvoNode.children = [...(alvoNode.children ?? []), novo];
    }
  } else if (!alvo) {
    arvoreRegra.value = [...arvoreRegra.value, novo];
  } else {
    alvo.siblings.splice(alvo.index + 1, 0, novo);
  }

  handleActive([novo.id]);
  mostrarDicaTemporaria();
  dialogExpressaoAberto.value = false;
  dialogExpressaoAlvo.value = null;
  dialogExpressaoInitial.value = null;
}

function cancelarExpressao() {
  dialogExpressaoAberto.value = false;
  dialogExpressaoInitial.value = null;
}

function handleIteracaoSubmit(payload: TorqIterationResult) {
  const alvo = dialogIteracaoAlvo.value
    ? localizarNo(dialogIteracaoAlvo.value.id, arvoreRegra.value)
    : null;

  const novo: RuleTreeNode = {
    id: gerarId("iteracao"),
    label: payload.label,
    tipo: "iteracao",
    icon: "mdi-debug-step-over",
    comentario: payload.comentario ?? null,
    comentado: payload.comentado,
    children: [],
  };

  (novo as Record<string, unknown>).valor = payload.intervalo;

  if (dialogIteracaoModo.value === "child") {
    const alvoNode = alvo?.node ?? dialogIteracaoAlvo.value;
    if (!alvoNode) {
      arvoreRegra.value = [...arvoreRegra.value, novo];
    } else {
      alvoNode.children = [...(alvoNode.children ?? []), novo];
    }
  } else if (!alvo) {
    arvoreRegra.value = [...arvoreRegra.value, novo];
  } else {
    alvo.siblings.splice(alvo.index + 1, 0, novo);
  }

  handleActive([novo.id]);
  mostrarDicaTemporaria();
  dialogIteracaoAberto.value = false;
  dialogIteracaoAlvo.value = null;
  dialogIteracaoInitial.value = null;
}

function cancelarIteracao() {
  dialogIteracaoAberto.value = false;
  dialogIteracaoInitial.value = null;
}

function handleRestricaoSubmit(payload: TorqRestrictionResult) {
  const alvo = dialogRestricaoAlvo.value
    ? localizarNo(dialogRestricaoAlvo.value.id, arvoreRegra.value)
    : null;

  const novo: RuleTreeNode = {
    id: gerarId("restricao"),
    label: payload.label,
    tipo: "restricao",
    icon: "mdi-alert-circle-outline",
    comentario: payload.comentario ?? null,
    comentado: payload.comentado,
    children: [],
  };

  const meta = novo as Record<string, unknown>;
  meta.atributoId = payload.atributoId;
  meta.atributoNome = payload.atributoNome;
  meta.atributoTipo = payload.atributoTipo ?? null;
  meta.operador = payload.operador;
  meta.valor = payload.valor;
  meta.estadoPadrao = payload.estadoPadrao ?? null;

  if (dialogRestricaoModo.value === "child") {
    const alvoNode = alvo?.node ?? dialogRestricaoAlvo.value;
    if (!alvoNode) {
      arvoreRegra.value = [...arvoreRegra.value, novo];
    } else {
      alvoNode.children = [...(alvoNode.children ?? []), novo];
    }
  } else if (!alvo) {
    arvoreRegra.value = [...arvoreRegra.value, novo];
  } else {
    alvo.siblings.splice(alvo.index + 1, 0, novo);
  }

  handleActive([novo.id]);
  mostrarDicaTemporaria();
  dialogRestricaoAberto.value = false;
  dialogRestricaoAlvo.value = null;
  dialogRestricaoInitial.value = null;
}

function cancelarRestricao() {
  dialogRestricaoAberto.value = false;
  dialogRestricaoInitial.value = null;
}

function handleTabelaSubmit(payload: TorqTableResult) {
  const alvo = dialogTabelaAlvo.value
    ? localizarNo(dialogTabelaAlvo.value.id, arvoreRegra.value)
    : null;

  const novo: RuleTreeNode = {
    id: gerarId("tabela"),
    label: payload.label,
    tipo: "tabela",
    icon: "mdi-table-plus",
    comentario: payload.comentario ?? null,
    comentado: payload.comentado,
    children: [],
  };

  const meta = novo as Record<string, unknown>;
  meta.tabelaId = payload.tabelaId;
  meta.tabelaNome = payload.nome;
  meta.tabelaCodigo = payload.codigo;
  meta.tabelaReferencia = payload.referencia ?? null;

  if (dialogTabelaModo.value === "child") {
    const alvoNode = alvo?.node ?? dialogTabelaAlvo.value;
    if (!alvoNode) {
      arvoreRegra.value = [...arvoreRegra.value, novo];
    } else {
      alvoNode.children = [...(alvoNode.children ?? []), novo];
    }
  } else if (!alvo) {
    arvoreRegra.value = [...arvoreRegra.value, novo];
  } else {
    alvo.siblings.splice(alvo.index + 1, 0, novo);
  }

  handleActive([novo.id]);
  mostrarDicaTemporaria();
  dialogTabelaAberto.value = false;
  dialogTabelaAlvo.value = null;
  dialogTabelaInitial.value = null;
}

function cancelarTabela() {
  dialogTabelaAberto.value = false;
  dialogTabelaInitial.value = null;
  dialogTabelaAlvo.value = null;
}

function handleEscape(event: KeyboardEvent) {
  if (event.key === "Escape") {
    fecharMenuContexto();
  }
}

function abrirMenuContexto(payload: { event: MouseEvent; item: RuleTreeNode }) {
  const { event, item } = payload;
  event.preventDefault();
  contextoNode.value = item;
  contextoPos.x = event.clientX;
  contextoPos.y = event.clientY;
  contextoVisivel.value = true;
  handleActive([item.id]);
}

function abrirMenuRaiz(event: MouseEvent) {
  event.preventDefault();
  contextoNode.value = null;
  contextoPos.x = event.clientX;
  contextoPos.y = event.clientY;
  contextoVisivel.value = true;
}

function fecharMenuContexto() {
  contextoVisivel.value = false;
}

function handleMenuSelect(item: RuleMenuAction) {
  if (item.disabled) return;
  const alvo = contextoNode.value;
  if (alvo) {
    selecionado.value = alvo;
    handleActive([alvo.id]);
  } else {
    selecionado.value = null;
    handleActive([]);
  }

  switch (item.action) {
    case "copiar":
      copiarSelecionado();
      break;
    case "colar":
      if (item.type === "antes") {
        colarAntes();
      } else {
        colarDepois();
      }
      break;
    case "editar":
      notifications?.info(
        "Edite os detalhes da instrução utilizando o painel lateral.",
        "Editar",
        4000
      );
      break;
    case "deletar":
      removerSelecionado();
      break;
    case "adicionar": {
      const tipo = item.type ?? "atribuicao";
      if (tipo === "atribuicao") {
        abrirDialogoAtribuicao(contextoNode.value, "sibling");
      } else if (tipo === "restricao") {
        abrirDialogoRestricao(
          contextoNode.value,
          "sibling",
          contextoNode.value?.tipo === "restricao"
            ? {
                atributoId: (contextoNode.value as Record<string, unknown>).atributoId,
                atributoNome: String(
                  (contextoNode.value as Record<string, unknown>).atributoNome ??
                    contextoNode.value?.label ??
                    ""
                ),
                atributoTipo: (contextoNode.value as Record<string, unknown>).atributoTipo ?? null,
                operador: String((contextoNode.value as Record<string, unknown>).operador ?? "="),
                valor: String((contextoNode.value as Record<string, unknown>).valor ?? ""),
                estadoPadrao: (contextoNode.value as Record<string, unknown>).estadoPadrao
                  ? String((contextoNode.value as Record<string, unknown>).estadoPadrao)
                  : undefined,
                comentario: contextoNode.value.comentario ?? undefined,
                comentado: contextoNode.value.comentado ?? false,
                label: contextoNode.value.label,
              }
            : null
        );
      } else if (tipo === "tabela") {
        abrirDialogoTabela(
          contextoNode.value,
          "sibling",
          contextoNode.value?.tipo === "tabela"
            ? {
                tabelaId: (contextoNode.value as Record<string, unknown>).tabelaId,
                nome: String(
                  (contextoNode.value as Record<string, unknown>).tabelaNome ??
                    contextoNode.value?.label ??
                    ""
                ),
                codigo: (contextoNode.value as Record<string, unknown>).tabelaCodigo ?? "",
                referencia:
                  (contextoNode.value as Record<string, unknown>).tabelaReferencia ?? undefined,
                comentario: contextoNode.value.comentario ?? undefined,
                comentado: contextoNode.value.comentado ?? false,
                label: contextoNode.value.label,
              }
            : null
        );
      } else if (tipo === "expressao") {
        abrirDialogoExpressao(
          contextoNode.value,
          "sibling",
          contextoNode.value?.tipo === "expressao"
            ? {
                atributoId: (contextoNode.value as Record<string, unknown>).atributoId ?? "",
                atributoNome: (contextoNode.value as Record<string, unknown>).atributoNome
                  ? String((contextoNode.value as Record<string, unknown>).atributoNome)
                  : undefined,
                operador: String((contextoNode.value as Record<string, unknown>).operador ?? "=="),
                valor: String((contextoNode.value as Record<string, unknown>).valor ?? ""),
                comentario: contextoNode.value.comentario ?? undefined,
                comentado: contextoNode.value.comentado ?? false,
                label: contextoNode.value.label,
              }
            : null
        );
      } else if (tipo === "estados") {
        abrirDialogoEstados(contextoNode.value, "sibling");
      } else if (tipo === "iteracao") {
        abrirDialogoIteracao(
          contextoNode.value,
          "sibling",
          contextoNode.value?.tipo === "iteracao"
            ? {
                intervalo: {
                  de: String(
                    (contextoNode.value as Record<string, unknown>).valor?.de ??
                      (contextoNode.value as Record<string, unknown>).de ??
                      ""
                  ),
                  ate: String(
                    (contextoNode.value as Record<string, unknown>).valor?.ate ??
                      (contextoNode.value as Record<string, unknown>).ate ??
                      ""
                  ),
                },
                comentario: contextoNode.value.comentario ?? undefined,
                comentado: contextoNode.value.comentado ?? false,
                label: contextoNode.value.label,
              }
            : null
        );
      } else {
        const mapa: Record<string, RuleTreeNode["tipo"]> = {
          restricao: "restricao",
        };
        adicionarInstrucaoDepois(mapa[tipo] ?? "atribuicao");
      }
      break;
    }
    default:
      break;
  }

  fecharMenuContexto();
}

function handleDblClick(node: RuleTreeNode) {
  selecionado.value = node;
  handleActive([node.id]);
  notifications?.info(
    "Utilize o painel lateral para ajustar esta instrução.",
    "Detalhes da instrução",
    4000
  );
}

watch(
  () => [route.params.codigo, route.name],
  () => {
    carregarRegra();
  },
  { immediate: true }
);

onMounted(async () => {
  if (!entidadeStore.arvore.length) {
    await entidadeStore.carregarArvore();
  }
  if (!regraStore.itens.length) {
    regraStore.carregar();
  }
  document.addEventListener("keydown", handleEscape);
});

onBeforeUnmount(() => {
  if (dicaTimeoutId) {
    window.clearTimeout(dicaTimeoutId);
  }
  document.removeEventListener("keydown", handleEscape);
});
</script>

<template>
  <TorqToolbarCard :title="titulo" subtitle="Valide escopos e JSON da regra com o motor">
    <template #actions>
      <TorqBtn variant="ghost" size="lg" @click="voltar">Voltar</TorqBtn>
    </template>

    <div
      v-if="erroCarregamento"
      class="p-4 rounded-xl bg-danger-50 border border-danger-200 text-danger-700"
    >
      {{ erroCarregamento }}
    </div>

    <div v-else class="space-y-6">
      <TorqRuleActionsBar
        :can-save="!carregando"
        :loading="carregando"
        :can-create-instruction="true"
        :disable-version-anterior="carregando"
        :disable-version-atual="carregando || versaoAtualSelecionada"
        shortcuts-hint="Ctrl + S salva, Ctrl + D remove instrução, Ctrl + F abre spotlight."
        @save="salvarRegra"
        @load-version="({ target }) => carregarVersaoMock(target)"
        @new-instruction="abrirNovaInstrucao"
        @show-shortcuts="mostrarDialogAtalhos"
      >
        <TorqBtn
          v-if="!isNova"
          variant="danger"
          size="lg"
          :disabled="carregando"
          @click="removerRegra"
        >
          <TorqIcon name="mdi-delete-outline" class="mr-2" />
          Remover
        </TorqBtn>
      </TorqRuleActionsBar>

      <section class="grid gap-4 md:grid-cols-3">
        <TorqInput v-model.number="formulario.codigo" label="Código" type="number" required />
        <TorqInput v-model="formulario.nome" label="Nome" required />
        <TorqCheckbox v-model="formulario.desabilitada" label="Regra desabilitada" />
      </section>

      <section class="grid gap-4 md:grid-cols-2">
        <TorqSelect
          v-model="entidadeSelecionada"
          :itens="opcoesEntidade"
          item-text="nome"
          item-value="id"
          label="Entidade vinculada"
          hint="Escolha onde a regra será aplicada"
        />
        <TorqInput :model-value="especializacaoEntidade" label="Especialização" readonly />
      </section>

      <section class="space-y-2">
        <TorqJsonEditor
          ref="jsonEditorRef"
          v-model="formulario.conteudo"
          label="Conteúdo (JSON)"
          hint="Formate e valide o payload antes de salvar"
          height="320px"
        />
      </section>

      <section class="grid gap-6 xl:grid-cols-[minmax(380px,1fr)_minmax(260px,320px)]">
        <TorqCard class="space-y-4 p-6" @contextmenu.prevent="abrirMenuRaiz">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 class="text-lg font-semibold text-fg">Fluxo de instruções</h3>
              <p class="text-sm text-fg-secondary">
                Monte condições e ações. Use os botões para adicionar novos passos.
              </p>
            </div>
            <div class="flex flex-wrap gap-2">
              <TorqBtn
                variant="secondary"
                size="sm"
                @click="abrirDialogoExpressao(selecionado.value, 'sibling')"
              >
                <TorqIcon name="mdi-source-branch" class="mr-2" />
                Nova condição
              </TorqBtn>
              <TorqBtn
                variant="ghost"
                size="sm"
                @click="abrirDialogoAtribuicao(selecionado.value, 'sibling')"
              >
                <TorqIcon name="mdi-playlist-plus" class="mr-2" />
                Nova ação
              </TorqBtn>
              <TorqBtn
                variant="ghost"
                size="sm"
                @click="abrirDialogoRestricao(selecionado.value, 'sibling')"
              >
                <TorqIcon name="mdi-alert-circle-outline" class="mr-2" />
                Nova restrição
              </TorqBtn>
              <TorqBtn
                variant="ghost"
                size="sm"
                @click="abrirDialogoEstados(selecionado.value, 'sibling')"
              >
                <TorqIcon name="mdi-format-list-bulleted" class="mr-2" />
                Estados possíveis
              </TorqBtn>
              <TorqBtn
                variant="ghost"
                size="sm"
                @click="abrirDialogoTabela(selecionado.value, 'sibling')"
              >
                <TorqIcon name="mdi-table-plus" class="mr-2" />
                Nova tabela
              </TorqBtn>
              <TorqBtn
                variant="ghost"
                size="sm"
                @click="abrirDialogoIteracao(selecionado.value, 'sibling')"
              >
                <TorqIcon name="mdi-debug-step-over" class="mr-2" />
                Nova iteração
              </TorqBtn>
            </div>
          </div>

          <div
            class="max-h-[420px] overflow-auto rounded-2xl border border-border bg-surface-subtle p-4 shadow-inner"
          >
            <TorqRuleTreeView
              :items="arvoreRegra"
              :active="ativosArvore"
              @update:active="handleActive"
              @context="abrirMenuContexto"
              @dblclick="handleDblClick"
            />
          </div>

          <TorqAlert v-if="dicaUsabilidade" variant="info" icon="mdi-information-outline">
            Dica: use copiar/colar para reaproveitar instruções ou movê-las rapidamente.
          </TorqAlert>
        </TorqCard>

        <div class="space-y-4">
          <TorqCard class="space-y-4 p-6">
            <div class="flex items-center justify-between">
              <h3 class="text-base font-semibold text-fg">Detalhes</h3>
              <TorqBtn
                variant="ghost"
                size="sm"
                :disabled="!selecionado"
                @click="removerSelecionado"
              >
                <TorqIcon name="mdi-delete-outline" class="mr-1.5" />
                Remover
              </TorqBtn>
            </div>

            <div v-if="selecionado" class="space-y-3">
              <TorqInput
                :model-value="selecionado.label"
                label="Título"
                @update:model-value="(valor: string) => (selecionado.label = valor)"
              />
              <TorqInput
                :model-value="selecionado.comentario ?? ''"
                label="Comentário"
                placeholder="Explicação opcional"
                @update:model-value="atualizarComentarioSelecionado"
              />
              <TorqCheckbox
                :model-value="selecionado.comentado ?? false"
                label="Comentário visível para revisão"
                @update:model-value="atualizarComentadoSelecionado"
              />
              <div class="flex flex-wrap gap-2 pt-1">
                <TorqBtn variant="secondary" size="sm" @click="copiarSelecionado">
                  <TorqIcon name="mdi-content-copy" class="mr-1.5" />
                  Copiar
                </TorqBtn>
                <TorqBtn
                  variant="ghost"
                  size="sm"
                  :disabled="!clipboard.length"
                  @click="colarAntes"
                >
                  <TorqIcon name="mdi-tag-arrow-up-outline" class="mr-1.5" />
                  Colar antes
                </TorqBtn>
                <TorqBtn
                  variant="ghost"
                  size="sm"
                  @click="abrirDialogoAtribuicao(selecionado.value, 'child')"
                >
                  <TorqIcon name="mdi-node-plus" class="mr-1.5" />
                  Atribuição filha
                </TorqBtn>
                <TorqBtn
                  variant="ghost"
                  size="sm"
                  @click="abrirDialogoEstados(selecionado.value, 'child')"
                >
                  <TorqIcon name="mdi-code-braces-box" class="mr-1.5" />
                  Estados filhos
                </TorqBtn>
                <TorqBtn
                  variant="ghost"
                  size="sm"
                  @click="abrirDialogoExpressao(selecionado.value, 'child')"
                >
                  <TorqIcon name="mdi-source-branch" class="mr-1.5" />
                  Condição filha
                </TorqBtn>
                <TorqBtn
                  variant="ghost"
                  size="sm"
                  @click="abrirDialogoTabela(selecionado.value, 'child')"
                >
                  <TorqIcon name="mdi-table-plus" class="mr-1.5" />
                  Tabela filha
                </TorqBtn>
                <TorqBtn
                  variant="ghost"
                  size="sm"
                  @click="abrirDialogoIteracao(selecionado.value, 'child')"
                >
                  <TorqIcon name="mdi-debug-step-over" class="mr-1.5" />
                  Iteração filha
                </TorqBtn>
                <TorqBtn
                  variant="ghost"
                  size="sm"
                  :disabled="!clipboard.length"
                  @click="colarDepois"
                >
                  <TorqIcon name="mdi-tag-arrow-down" class="mr-1.5" />
                  Colar após
                </TorqBtn>
                <TorqBtn
                  variant="ghost"
                  size="sm"
                  :disabled="!clipboard.length"
                  @click="colarComoFilho"
                >
                  <TorqIcon name="mdi-tag-arrow-up" class="mr-1.5" />
                  Colar como filho
                </TorqBtn>
              </div>
            </div>
            <div v-else class="text-sm text-fg-secondary">
              Selecione uma instrução na árvore para editar ou remover.
            </div>
          </TorqCard>

          <TorqCard class="space-y-4 p-6">
            <div class="flex items-center justify-between">
              <h3 class="text-base font-semibold text-fg">Área de transferência</h3>
              <TorqBtn
                variant="ghost"
                size="sm"
                :disabled="!clipboard.length"
                @click="limparClipboard"
              >
                Limpar
              </TorqBtn>
            </div>

            <div v-if="!clipboard.length" class="text-sm text-fg-secondary">
              Nenhuma instrução copiada ainda.
            </div>
            <ul v-else class="space-y-2">
              <li
                v-for="item in clipboard"
                :key="item.id"
                class="rounded-xl border border-border bg-surface-subtle px-3 py-2 text-sm text-fg"
              >
                <div class="flex items-center gap-2">
                  <TorqIcon :name="item.icon" class="text-lg text-primary-500" />
                  <span class="font-medium">{{ item.label }}</span>
                </div>
                <p v-if="item.comentario" class="mt-1 text-xs text-fg-secondary">
                  {{ item.comentario }}
                </p>
              </li>
            </ul>

            <div class="flex flex-wrap gap-2 pt-1">
              <TorqBtn
                variant="secondary"
                size="sm"
                :disabled="!clipboard.length"
                @click="colarDepois"
              >
                <TorqIcon name="mdi-clipboard-arrow-down-outline" class="mr-1.5" />
                Colar após seleção
              </TorqBtn>
              <TorqBtn
                variant="ghost"
                size="sm"
                :disabled="!clipboard.length"
                @click="colarComoFilho"
              >
                <TorqIcon name="mdi-clipboard-arrow-up-outline" class="mr-1.5" />
                Colar como filho
              </TorqBtn>
            </div>
          </TorqCard>
        </div>
      </section>

      <section class="space-y-4">
        <div class="grid gap-4 md:grid-cols-[180px_1fr_120px]">
          <TorqInput v-model="novoEscopo.codigo" label="Código do escopo" />
          <TorqInput v-model="novoEscopo.nome" label="Nome do escopo" />
          <TorqBtn variant="secondary" size="lg" class="self-end" @click="adicionarEscopo">
            Adicionar
          </TorqBtn>
        </div>

        <TorqTable
          title="Escopos"
          :columns="colunasEscopos"
          :items="formulario.escopos as unknown as Record<string, unknown>[]"
          search-placeholder="Buscar escopo"
        >
          <template #cell-acoes="{ row }">
            <TorqBtn variant="ghost" size="sm" @click="removerEscopo(row.codigo)">
              Remover
            </TorqBtn>
          </template>
        </TorqTable>
      </section>
    </div>
  </TorqToolbarCard>

  <TorqDialogWrapper
    v-model="dialogAtalhosAberto"
    title="Atalhos do editor"
    confirm-label="Entendi"
    :show-cancel="false"
  >
    <div class="space-y-3 text-sm text-fg-secondary">
      <p><strong>Ctrl + S</strong> • Salva a regra em edição.</p>
      <p><strong>Ctrl + D</strong> • Remove a linha selecionada da árvore.</p>
      <p><strong>Ctrl + C</strong> • Copia a instrução atual para a área de transferência.</p>
      <p><strong>Ctrl + X</strong> • Limpa a área de transferência.</p>
      <p><strong>Ctrl + F</strong> • Abre o spotlight de busca na árvore.</p>
    </div>
  </TorqDialogWrapper>

  <TorqRuleContextMenu
    :visible="contextoVisivel"
    :x="contextoPos.x"
    :y="contextoPos.y"
    :actions="menuActions"
    :groups="menuGroups"
    @select="handleMenuSelect"
    @close="fecharMenuContexto"
  />

  <TorqInstructionAssignmentDialog
    v-model="dialogAtribuicaoAberto"
    :atributos="atributosDisponiveis"
    :parent-label="dialogParentLabel"
    @submit="handleAtribuicaoSubmit"
    @cancel="dialogAtribuicaoAberto = false"
  />
  <TorqInstructionExpressionDialog
    v-model="dialogExpressaoAberto"
    :parent-label="dialogExpressaoParentLabel"
    :initial-value="dialogExpressaoInitial ?? undefined"
    :editing="Boolean(dialogExpressaoInitial)"
    @submit="handleExpressaoSubmit"
    @cancel="cancelarExpressao"
  />
  <TorqInstructionRestrictionDialog
    v-model="dialogRestricaoAberto"
    :atributos="atributosDisponiveis"
    :parent-label="dialogRestricaoParentLabel"
    :initial-value="dialogRestricaoInitial ?? undefined"
    :editing="Boolean(dialogRestricaoInitial)"
    @submit="handleRestricaoSubmit"
    @cancel="cancelarRestricao"
  />
  <TorqInstructionTableDialog
    v-model="dialogTabelaAberto"
    :tabelas="tabelasDisponiveis"
    :parent-label="dialogTabelaParentLabel"
    :initial-value="dialogTabelaInitial ?? undefined"
    :editing="Boolean(dialogTabelaInitial)"
    @submit="handleTabelaSubmit"
    @cancel="cancelarTabela"
  />
  <TorqInstructionIterationDialog
    v-model="dialogIteracaoAberto"
    :parent-label="dialogIteracaoParentLabel"
    :initial-value="dialogIteracaoInitial ?? undefined"
    :editing="Boolean(dialogIteracaoInitial)"
    @submit="handleIteracaoSubmit"
    @cancel="cancelarIteracao"
  />
  <TorqInstructionStatesDialog
    v-model="dialogEstadosAberto"
    :atributos="atributosDisponiveis"
    :operadores="operadoresEstados"
    :parent-label="dialogEstadosParentLabel"
    @submit="handleEstadosSubmit"
    @cancel="dialogEstadosAberto = false"
  />
</template>
