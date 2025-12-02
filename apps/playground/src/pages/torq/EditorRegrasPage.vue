<script setup lang="ts">
import { computed, onMounted, onBeforeUnmount, reactive, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import {
  TorqBtn,
  TorqIcon,
  TorqJsonEditor,
  TorqCard,
  TorqSection,
  TorqBreadcrumb,
  TorqInput,
  TorqAlert,
  TorqContextMenu,
  getGlobalNotifications,
  TorqSkeleton,
} from "@torq/ds";
import type { TorqMenuItem } from "@torq/ds";
import {
  TorqCheckbox,
  TorqSelect,
  TorqRuleTreeView,
  TorqInstructionAssignmentDialog,
  TorqInstructionExpressionDialog,
  TorqInstructionIterationDialog,
  TorqInstructionRestrictionDialog,
  TorqInstructionStatesDialog,
  TorqInstructionTableDialog,
  TorqAttributeRuleWizard,
} from "@/components";
import TorqTable from "@/components/TorqTable.vue";
import TorqDialogWrapper from "@/components/TorqDialogWrapper.vue";
import type { TorqAssignmentResult } from "@/components/TorqInstructionAssignmentDialog.vue";
import type { TorqStatesResult } from "@/components/TorqInstructionStatesDialog.vue";
import type { TorqExpressionResult } from "@/components/TorqInstructionExpressionDialog.vue";
import type { TorqIterationResult } from "@/components/TorqInstructionIterationDialog.vue";
import type { TorqRestrictionResult } from "@/components/TorqInstructionRestrictionDialog.vue";
import type { TorqTableResult } from "@/components/TorqInstructionTableDialog.vue";
import type { Regra, RegraEscopo, RegraEntidadeResumo, Entidade } from "@/types";
import { migrarArvore } from "@/utils/tipoInstrucaoMapper";
import {
  buildNodeLabel,
  type ParsedFields,
  OPERADORES_POR_TIPO,
} from "@/utils/treeNodeLabelParser";
import type { RuleTreeNode as ParserRuleTreeNode } from "@/utils/treeNodeLabelParser";
import { groupNodesByAttribute } from "@/utils/groupNodesByAttribute";
import { useRegraStore } from "@/stores/regra";
import { useEntidadeStore } from "@/stores/entidade";
import { atributosMock, tabelasMock } from "@/mocks/data";

// ============================================
// INTERFACES E TIPOS
// ============================================

interface RuleTreeNode {
  id: string;
  label: string;
  tipo:
    | "ExpressaoCondicional"
    | "Atribuicao"
    | "Restricao"
    | "Iteracao"
    | "DefinicaoTabela"
    | "DefinicaoEstadosPossiveis"
    | "bloco";
  icon: string;
  comentario?: string | null;
  comentado?: boolean;
  children?: RuleTreeNode[];
  // Metadados extras
  atributoId?: number | string;
  atributoNome?: string;
  atributoNome2?: string; // Segundo atributo opcional para restrição
  atributoTipo?: string | null;
  valor?: string | { de?: string; ate?: string } | unknown;
  valores?: string[];
  operador?: string;
  estadoPadrao?: string | null;
  condicao?: string;
  tabelaId?: number | string;
  tabelaNome?: string;
  tabelaCodigo?: string | number;
  tabelaReferencia?: string | null;
  de?: string;
  ate?: string;
}

interface LocatedNode {
  node: RuleTreeNode;
  parent: RuleTreeNode | null;
  siblings: RuleTreeNode[];
  index: number;
}

// ============================================
// INICIALIZAÇÃO
// ============================================

const route = useRoute();
const router = useRouter();
const regraStore = useRegraStore();
const entidadeStore = useEntidadeStore();
const notifications = getGlobalNotifications();
const jsonEditorRef = ref<InstanceType<typeof TorqJsonEditor> | null>(null);

// ============================================
// ESTADO REATIVO
// ============================================

const carregando = ref(false);
const erroCarregamento = ref<string | null>(null);

// Árvore de regras
const arvoreRegra = ref<RuleTreeNode[]>([]);
const ativosArvore = ref<string[]>([]);
const selecionado = ref<RuleTreeNode | null>(null);

// Clipboard
const clipboard = ref<RuleTreeNode[]>([]);

// Busca
const buscaQuery = ref("");

// Menu de contexto
const contextoVisivel = ref(false);
const contextoPos = reactive({ x: 0, y: 0 });
const contextoNode = ref<RuleTreeNode | null>(null);

// Diálogos de instruções
const dialogs = reactive({
  atribuicao: {
    aberto: false,
    modo: "sibling" as "sibling" | "child",
    alvo: null as RuleTreeNode | null,
    initial: null as Partial<TorqAssignmentResult> | null,
  },
  estados: {
    aberto: false,
    modo: "sibling" as "sibling" | "child",
    alvo: null as RuleTreeNode | null,
    initial: null as Partial<TorqStatesResult> | null,
  },
  expressao: {
    aberto: false,
    modo: "sibling" as "sibling" | "child",
    alvo: null as RuleTreeNode | null,
    initial: null as Partial<TorqExpressionResult> | null,
  },
  iteracao: {
    aberto: false,
    modo: "sibling" as "sibling" | "child",
    alvo: null as RuleTreeNode | null,
    initial: null as Partial<TorqIterationResult> | null,
  },
  restricao: {
    aberto: false,
    modo: "sibling" as "sibling" | "child",
    alvo: null as RuleTreeNode | null,
    initial: null as Partial<TorqRestrictionResult> | null,
  },
  tabela: {
    aberto: false,
    modo: "sibling" as "sibling" | "child",
    alvo: null as RuleTreeNode | null,
    initial: null as Partial<TorqTableResult> | null,
  },
  atalhos: false,
});

// Estado do Wizard de Atributos
const wizardAtributoAberto = ref(false);
const wizardAtributoSelecionado = ref<{
  id: string | number;
  nome: string;
  tipo?: string | null;
} | null>(null);

// Formulário
const formulario = reactive<Regra>({
  id: 0,
  uuid: "",
  codigo: 0,
  nome: "",
  conteudo: JSON.stringify({ arvore: [] }),
  desabilitada: false,
  escopos: [],
  entidade: null,
});

const novoEscopo = reactive<{ codigo: string; nome: string }>({ codigo: "", nome: "" });
const entidadeSelecionada = ref<RegraEntidadeResumo | null>(null);

// Contador de IDs
let contadorId = 1;

// ============================================
// COMPUTED PROPERTIES
// ============================================

const isNova = computed(() => route.name === "torq-regra-nova" || !route.params.codigo);
const titulo = computed(() =>
  isNova.value ? "Nova Regra" : `Editar Regra ${formulario.codigo || ""}`,
);
const subtitulo = computed(() =>
  isNova.value
    ? "Crie uma nova regra de negócio de forma visual e intuitiva"
    : "Edite e valide regras de negócio",
);
const especializacaoEntidade = computed(() => entidadeSelecionada.value?.especializacao ?? "");

const atributosDisponiveis = computed(() =>
  atributosMock.map((attr) => ({
    id: attr.id,
    nome: attr.nomeCompleto ?? attr.nome,
    tipo: attr.tipoDado ?? null,
  })),
);

const tabelasDisponiveis = computed(() =>
  tabelasMock.map((tabela) => ({
    id: tabela.id,
    codigo: tabela.codigo,
    nome: tabela.nome,
    referencia: tabela.referencia ?? null,
  })),
);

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

const contextoTemItem = computed(() => contextoNode.value !== null);

const menuItems = computed<TorqMenuItem[]>(() => {
  const items: TorqMenuItem[] = [];

  // Ações principais
  items.push({
    label: "Copiar para área de transferência",
    icon: "mdi:content-copy",
    shortcut: "Ctrl+C",
    disabled: !contextoTemItem.value,
    action: () => copiarSelecionado(),
  });

  items.push({
    label: "Colar antes",
    icon: "mdi:tag-arrow-up-outline",
    disabled: clipboard.value.length === 0,
    action: () => colarAntes(),
  });

  items.push({
    label: "Colar depois",
    icon: "mdi:tag-arrow-down",
    disabled: clipboard.value.length === 0,
    action: () => colarDepois(),
  });

  items.push({
    label: "Editar",
    icon: "mdi:pencil",
    disabled: !contextoTemItem.value,
    action: () => editarNodeContexto(),
  });

  items.push({
    label: "Remover",
    icon: "mdi:minus",
    danger: true,
    disabled: !contextoTemItem.value,
    action: () => removerSelecionado(),
  });

  items.push({ divider: true });
  items.push({ label: "Adicionar", disabled: true });

  // Opções de adicionar
  items.push({
    label: "Atribuição",
    icon: "mdi:arrow-left-bold-box-outline",
    action: () => abrirDialogo("Atribuicao", contextoNode.value, "sibling"),
  });

  items.push({
    label: "Restrição",
    icon: "mdi:comment-alert-outline",
    action: () => abrirDialogo("Restricao", contextoNode.value, "sibling"),
  });

  items.push({
    label: "Expressão condicional",
    icon: "mdi:comment-quote-outline",
    action: () => abrirDialogo("ExpressaoCondicional", contextoNode.value, "sibling"),
  });

  items.push({
    label: "Estados possíveis",
    icon: "mdi:code-parentheses-box",
    action: () => abrirDialogo("DefinicaoEstadosPossiveis", contextoNode.value, "sibling"),
  });

  items.push({
    label: "Tabela",
    icon: "mdi:table-large-plus",
    action: () => abrirDialogo("DefinicaoTabela", contextoNode.value, "sibling"),
  });

  items.push({
    label: "Iteração",
    icon: "mdi:debug-step-over",
    action: () => abrirDialogo("Iteracao", contextoNode.value, "sibling"),
  });

  return items;
});

const colunasEscopos = [
  { key: "codigo", label: "Código", width: "120px" },
  { key: "nome", label: "Nome" },
  { key: "acoes", label: "Ações", width: "140px" },
];

const operadoresEstados = [
  { id: "=", nome: "Igual (=)" },
  { id: "+", nome: "Adicionar (+)" },
];

// Computed: Clusters de atributos (agrupamento por atributo)
const clustersPorAtributo = computed(() => groupNodesByAttribute(arvoreRegra.value));

// Computed: Nós do atributo selecionado no wizard
const nodesDoAtributoSelecionado = computed(() => {
  if (!wizardAtributoSelecionado.value) return [];
  const cluster = clustersPorAtributo.value.find(
    (c) => c.atributoId === wizardAtributoSelecionado.value?.id,
  );
  return cluster?.nodes ?? [];
});

// ============================================
// FUNÇÕES UTILITÁRIAS
// ============================================

function gerarId(tipo: RuleTreeNode["tipo"], prefixo?: string): string {
  if (prefixo) {
    const id = `${prefixo}${contadorId.toString().padStart(3, "0")}`;
    contadorId += 1;
    return id;
  }
  const id = contadorId.toString().padStart(3, "0");
  contadorId += 1;
  return id;
}

function reinicializarContador() {
  contadorId = 1;
  const percorrer = (nodes: RuleTreeNode[]) => {
    for (const node of nodes) {
      const match = node.id.match(/\d+/);
      if (match) {
        const num = parseInt(match[0], 10);
        if (num >= contadorId) {
          contadorId = num + 1;
        }
      }
      if (node.children?.length) {
        percorrer(node.children);
      }
    }
  };
  percorrer(arvoreRegra.value);
}

function localizarNo(
  id: string,
  nodes: RuleTreeNode[],
  parent: RuleTreeNode | null = null,
): LocatedNode | null {
  for (let index = 0; index < nodes.length; index += 1) {
    const node = nodes[index];
    if (node.id === id) {
      return { node, parent, siblings: nodes, index };
    }
    if (node.children?.length) {
      const found = localizarNo(id, node.children, node);
      if (found) return found;
    }
  }
  return null;
}

function arvoreParaJson(arvore: RuleTreeNode[]): string {
  try {
    return JSON.stringify({ arvore }, null, 2);
  } catch {
    notifications?.error("Erro ao converter árvore para JSON.", "Erro", 6000);
    return JSON.stringify({ arvore: [] });
  }
}

function jsonParaArvore(jsonString: string): RuleTreeNode[] {
  try {
    if (!jsonString || jsonString.trim() === "") {
      return [];
    }
    const parsed = JSON.parse(jsonString);

    // Estrutura antiga - retornar vazio
    if (parsed.condicao !== undefined || parsed.atributo !== undefined) {
      notifications?.info("Estrutura antiga detectada. Árvore iniciada vazia.", "Aviso", 5000);
      return [];
    }

    // Estrutura nova com arvore
    if (parsed.arvore && Array.isArray(parsed.arvore)) {
      return migrarArvore(parsed.arvore);
    }

    // Array direto
    if (Array.isArray(parsed)) {
      return migrarArvore(parsed);
    }

    return [];
  } catch {
    notifications?.error("Erro ao converter JSON para árvore.", "Erro", 6000);
    return [];
  }
}

function sincronizarArvoreParaConteudo() {
  formulario.conteudo = arvoreParaJson(arvoreRegra.value);
}

function obterIconePorTipo(tipo: string): string {
  const icones: Record<string, string> = {
    ExpressaoCondicional: "mdi:target",
    bloco: "mdi:package-variant",
    Iteracao: "mdi:repeat",
    Atribuicao: "mdi:arrow-right-bold-box",
    Restricao: "mdi:alert-circle",
    DefinicaoTabela: "mdi:table-large",
    DefinicaoEstadosPossiveis: "mdi:clipboard-list",
  };
  return icones[tipo] || "mdi:package-variant";
}

// ============================================
// MANIPULAÇÃO DA ÁRVORE
// ============================================

function handleActive(ids: string[]) {
  ativosArvore.value = ids;
  if (!ids.length) {
    selecionado.value = null;
    return;
  }
  const alvo = localizarNo(ids[0], arvoreRegra.value);
  selecionado.value = alvo?.node ?? null;
}

function clonarNo(node: RuleTreeNode): RuleTreeNode {
  const clone = JSON.parse(JSON.stringify(node)) as RuleTreeNode;
  const remap = (n: RuleTreeNode) => {
    if (n.tipo === "bloco") {
      if (n.id.startsWith("e-")) {
        n.id = gerarId("bloco", "e-");
      } else if (n.id.startsWith("s-")) {
        n.id = gerarId("bloco", "s-");
      } else if (n.id.startsWith("i-")) {
        n.id = gerarId("bloco", "i-");
      } else {
        n.id = gerarId("bloco");
      }
    } else {
      n.id = gerarId(n.tipo);
    }
    if (n.children?.length) {
      n.children.forEach(remap);
    }
  };
  remap(clone);
  return clone;
}

function copiarSelecionado() {
  if (!selecionado.value) return;
  clipboard.value = [clonarNo(selecionado.value), ...clipboard.value].slice(0, 10);
  notifications?.success("Instrução copiada.", "Clipboard", 3000);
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
  sincronizarArvoreParaConteudo();
  notifications?.success("Instrução colada após o item selecionado.", "Clipboard", 2000);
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
  sincronizarArvoreParaConteudo();
  notifications?.success("Instrução colada antes do item selecionado.", "Clipboard", 2000);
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
  sincronizarArvoreParaConteudo();
  notifications?.success("Instrução colada como filho.", "Clipboard", 2000);
}

function removerSelecionado() {
  if (!selecionado.value) return;
  const alvo = localizarNo(selecionado.value.id, arvoreRegra.value);
  if (!alvo) return;
  alvo.siblings.splice(alvo.index, 1);
  selecionado.value = null;
  ativosArvore.value = [];
  sincronizarArvoreParaConteudo();
  notifications?.success("Instrução removida.", "Removido", 2000);
}

function handleNodeSegmentedEdited(node: RuleTreeNode, fields: ParsedFields) {
  const oldLabel = node.label;

  // Atualizar campos individuais do nó
  if (fields.atributoNome !== undefined) {
    node.atributoNome = fields.atributoNome;
  }
  if (fields.operador !== undefined) {
    node.operador = fields.operador;
  }
  if (fields.valor !== undefined) {
    node.valor = fields.valor;
  }
  if (fields.valores !== undefined) {
    node.valores = fields.valores;
  }
  if (fields.de !== undefined) {
    node.de = fields.de;
  }
  if (fields.ate !== undefined) {
    node.ate = fields.ate;
  }

  // Reconstruir o label a partir dos campos atualizados
  node.label = buildNodeLabel(node as ParserRuleTreeNode, fields);

  // Atualizar condicao para expressões
  if (node.tipo === "ExpressaoCondicional") {
    node.condicao = node.label;
  }

  // Atualizar valor para iterações (objeto com de/ate)
  if (node.tipo === "Iteracao" && fields.de !== undefined && fields.ate !== undefined) {
    node.valor = { de: fields.de, ate: fields.ate };
  }

  sincronizarArvoreParaConteudo();
  notifications?.success(`Instrução atualizada: "${oldLabel}" → "${node.label}"`, "Edição", 3000);
}

// ============================================
// MENU DE CONTEXTO
// ============================================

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

function editarNodeContexto() {
  if (!contextoNode.value) return;
  const node = contextoNode.value;

  switch (node.tipo) {
    case "Atribuicao":
      abrirDialogo("Atribuicao", node, "sibling", {
        atributoId: node.atributoId ?? "",
        atributoNome: node.atributoNome ?? "",
        atributoTipo: node.atributoTipo ?? null,
        valor: typeof node.valor === "string" ? node.valor : "",
        valorLabel: node.label.split(" = ")[1] ?? "",
        comentario: node.comentario ?? undefined,
        comentado: node.comentado ?? false,
      });
      break;
    case "ExpressaoCondicional":
      abrirDialogo("ExpressaoCondicional", node, "sibling", {
        atributoId: node.atributoId ?? "",
        atributoNome: node.atributoNome ?? undefined,
        operador: String(node.operador ?? "=="),
        valor: String(node.valor ?? ""),
        comentario: node.comentario ?? undefined,
        comentado: node.comentado ?? false,
        label: node.label,
      });
      break;
    case "Restricao":
      abrirDialogo("Restricao", node, "sibling", {
        atributoId: node.atributoId ?? "",
        atributoNome: node.atributoNome ?? node.label ?? "",
        atributoTipo: node.atributoTipo ?? null,
        operador: String(node.operador ?? "="),
        valor: String(node.valor ?? ""),
        estadoPadrao: node.estadoPadrao ? String(node.estadoPadrao) : undefined,
        comentario: node.comentario ?? undefined,
        comentado: node.comentado ?? false,
        label: node.label,
      });
      break;
    case "DefinicaoTabela":
      abrirDialogo("DefinicaoTabela", node, "sibling", {
        tabelaId: node.tabelaId ?? "",
        nome: node.tabelaNome ?? node.label ?? "",
        codigo: node.tabelaCodigo ?? "",
        referencia: node.tabelaReferencia ?? undefined,
        comentario: node.comentario ?? undefined,
        comentado: node.comentado ?? false,
        label: node.label,
      });
      break;
    case "Iteracao": {
      const valorNode = node.valor;
      const intervaloValor =
        typeof valorNode === "object" &&
        valorNode !== null &&
        "de" in valorNode &&
        "ate" in valorNode
          ? (valorNode as { de: string; ate: string })
          : null;
      abrirDialogo("Iteracao", node, "sibling", {
        intervalo: {
          de: intervaloValor?.de ?? node.de ?? "",
          ate: intervaloValor?.ate ?? node.ate ?? "",
        },
        comentario: node.comentario ?? undefined,
        comentado: node.comentado ?? false,
        label: node.label,
      });
      break;
    }
    case "DefinicaoEstadosPossiveis":
      abrirDialogo("DefinicaoEstadosPossiveis", node, "sibling", {
        atributoId: node.atributoId ?? "",
        atributoNome: node.atributoNome ?? "",
        operador: String(node.operador ?? "="),
        valores: node.valores ?? [],
        comentario: node.comentario ?? undefined,
        comentado: node.comentado ?? false,
      });
      break;
    default:
      notifications?.info(
        "Edite os detalhes da instrução utilizando o painel lateral.",
        "Editar",
        4000,
      );
  }
}

// ============================================
// WIZARD DE ATRIBUTOS
// ============================================

/**
 * Abre o wizard de atributos para o nó selecionado
 *
 * EXPLICAÇÃO: Quando o usuário clica no botão "Ver tudo para este atributo",
 * esta função é chamada. Ela:
 * 1. Verifica se o nó selecionado tem um atributo
 * 2. Busca o cluster (grupo) de todos os nós que usam esse atributo
 * 3. Abre o wizard mostrando esse cluster
 */
function abrirWizardParaAtributoDoNodeSelecionado() {
  if (!selecionado.value || (!selecionado.value.atributoId && !selecionado.value.atributoNome)) {
    notifications?.info(
      "Selecione uma instrução ligada a um atributo para abrir o modo guiado.",
      "Wizard",
      4000,
    );
    return;
  }

  const id = selecionado.value.atributoId ?? selecionado.value.atributoNome ?? "";
  const cluster = clustersPorAtributo.value.find((c) => c.atributoId === id);

  if (!cluster) {
    notifications?.info("Nenhum agrupamento encontrado para este atributo.", "Wizard", 4000);
    return;
  }

  wizardAtributoSelecionado.value = {
    id: cluster.atributoId,
    nome: cluster.atributoNome,
    tipo: cluster.atributoTipo ?? null,
  };
  wizardAtributoAberto.value = true;
}

/**
 * Handler para quando o wizard solicita a criação de um novo nó
 *
 * EXPLICAÇÃO: O wizard não cria nós diretamente. Ele "pede" para
 * esta função fazer isso, usando os dialogs que já existem.
 */
function handleWizardRequestCreate(payload: {
  tipo: RuleTreeNode["tipo"];
  contexto: "atributo";
  baseNode?: RuleTreeNode | null;
}) {
  const alvo = payload.baseNode ?? null;
  switch (payload.tipo) {
    case "Restricao":
      abrirDialogo("Restricao", alvo, "sibling");
      break;
    case "DefinicaoEstadosPossiveis":
      abrirDialogo("DefinicaoEstadosPossiveis", alvo, "sibling");
      break;
    case "ExpressaoCondicional":
      abrirDialogo("ExpressaoCondicional", alvo, "sibling");
      break;
    case "Iteracao":
      abrirDialogo("Iteracao", alvo, "sibling");
      break;
    case "DefinicaoTabela":
      abrirDialogo("DefinicaoTabela", alvo, "sibling");
      break;
  }
}

/**
 * Handler para quando o wizard solicita a edição de um nó
 *
 * EXPLICAÇÃO: Usa a mesma função editarNodeContexto() que já existe.
 * Só precisamos definir o contextoNode antes de chamar.
 */
function handleWizardRequestEdit(node: RuleTreeNode) {
  contextoNode.value = node;
  editarNodeContexto();
}

/**
 * Handler para quando o wizard solicita a remoção de um nó
 *
 * EXPLICAÇÃO: Usa a mesma função removerSelecionado() que já existe.
 * Só precisamos definir o selecionado antes de chamar.
 */
function handleWizardRequestDelete(node: RuleTreeNode) {
  selecionado.value = node;
  removerSelecionado();
}

// ============================================
// DIÁLOGOS
// ============================================

function abrirDialogo(
  tipo:
    | "Atribuicao"
    | "DefinicaoEstadosPossiveis"
    | "ExpressaoCondicional"
    | "Iteracao"
    | "Restricao"
    | "DefinicaoTabela",
  alvo: RuleTreeNode | null,
  modo: "sibling" | "child",
  initial?: Partial<
    | TorqAssignmentResult
    | TorqStatesResult
    | TorqExpressionResult
    | TorqIterationResult
    | TorqRestrictionResult
    | TorqTableResult
  > | null,
) {
  // Mapear tipos novos para chaves antigas dos dialogs
  const dialogKeyMap: Record<string, keyof typeof dialogs> = {
    Atribuicao: "atribuicao",
    DefinicaoEstadosPossiveis: "estados",
    ExpressaoCondicional: "expressao",
    Iteracao: "iteracao",
    Restricao: "restricao",
    DefinicaoTabela: "tabela",
  };

  const dialogKey = dialogKeyMap[tipo];
  if (dialogKey) {
    dialogs[dialogKey].alvo = alvo;
    dialogs[dialogKey].modo = modo;
    dialogs[dialogKey].initial = initial ?? null;
    dialogs[dialogKey].aberto = true;
  }
  fecharMenuContexto();
}

// Handlers de submit dos diálogos
function handleAtribuicaoSubmit(payload: TorqAssignmentResult) {
  if (dialogs.atribuicao.initial && dialogs.atribuicao.alvo) {
    // Editar existente
    const alvo = localizarNo(dialogs.atribuicao.alvo.id, arvoreRegra.value);
    if (alvo?.node) {
      alvo.node.label = `${payload.atributoNome} = ${payload.valorLabel}`;
      alvo.node.comentario = payload.comentario ?? null;
      alvo.node.comentado = payload.comentado;
      alvo.node.atributoId = payload.atributoId;
      alvo.node.valor = payload.valor;
      handleActive([alvo.node.id]);
      sincronizarArvoreParaConteudo();
    }
  } else {
    // Criar novo
    const novo: RuleTreeNode = {
      id: gerarId("Atribuicao"),
      label: `${payload.atributoNome} = ${payload.valorLabel}`,
      tipo: "Atribuicao",
      icon: obterIconePorTipo("Atribuicao"),
      comentario: payload.comentario ?? null,
      comentado: payload.comentado,
      atributoId: payload.atributoId,
      valor: payload.valor,
    };
    inserirNo(dialogs.atribuicao.alvo, dialogs.atribuicao.modo, novo);
  }
  dialogs.atribuicao.aberto = false;
  dialogs.atribuicao.alvo = null;
  dialogs.atribuicao.initial = null;
}

function handleEstadosSubmit(payload: TorqStatesResult) {
  if (dialogs.estados.initial && dialogs.estados.alvo) {
    const alvo = localizarNo(dialogs.estados.alvo.id, arvoreRegra.value);
    if (alvo?.node) {
      alvo.node.label = `${payload.atributoNome} ${payload.operador} ${payload.valores.join(", ")}`;
      alvo.node.comentario = payload.comentario ?? null;
      alvo.node.comentado = payload.comentado;
      alvo.node.atributoId = payload.atributoId;
      alvo.node.valores = payload.valores;
      alvo.node.operador = payload.operador;
      handleActive([alvo.node.id]);
      sincronizarArvoreParaConteudo();
    }
  } else {
    const novo: RuleTreeNode = {
      id: gerarId("DefinicaoEstadosPossiveis"),
      label: `${payload.atributoNome} ${payload.operador} ${payload.valores.join(", ")}`,
      tipo: "DefinicaoEstadosPossiveis",
      icon: obterIconePorTipo("DefinicaoEstadosPossiveis"),
      comentario: payload.comentario ?? null,
      comentado: payload.comentado,
      atributoId: payload.atributoId,
      valores: payload.valores,
      operador: payload.operador,
    };
    inserirNo(dialogs.estados.alvo, dialogs.estados.modo, novo);
  }
  dialogs.estados.aberto = false;
  dialogs.estados.alvo = null;
  dialogs.estados.initial = null;
}

function handleExpressaoSubmit(payload: TorqExpressionResult) {
  if (dialogs.expressao.initial && dialogs.expressao.alvo) {
    const alvo = localizarNo(dialogs.expressao.alvo.id, arvoreRegra.value);
    if (alvo?.node) {
      alvo.node.label = payload.label;
      alvo.node.comentario = payload.comentario ?? null;
      alvo.node.comentado = payload.comentado;
      alvo.node.atributoId = payload.atributoId ?? undefined;
      alvo.node.atributoNome = payload.atributoNome ?? undefined;
      alvo.node.operador = payload.operador;
      alvo.node.valor = payload.valor;
      alvo.node.condicao = payload.label;
      handleActive([alvo.node.id]);
      sincronizarArvoreParaConteudo();
      notifications?.success(`Condição "${payload.label}" atualizada!`, "Atualizado", 3000);
    }
  } else {
    const novo: RuleTreeNode = {
      id: gerarId("ExpressaoCondicional"),
      label: payload.label,
      tipo: "ExpressaoCondicional",
      icon: obterIconePorTipo("ExpressaoCondicional"),
      comentario: payload.comentario ?? null,
      comentado: payload.comentado,
      atributoId: payload.atributoId ?? undefined,
      atributoNome: payload.atributoNome ?? undefined,
      operador: payload.operador,
      valor: payload.valor,
      condicao: payload.label,
      children: [
        {
          id: gerarId("bloco", "e-"),
          label: "Então",
          tipo: "bloco",
          icon: obterIconePorTipo("bloco"),
          children: [],
        },
        {
          id: gerarId("bloco", "s-"),
          label: "Senão",
          tipo: "bloco",
          icon: obterIconePorTipo("bloco"),
          children: [],
        },
      ],
    };
    inserirNo(dialogs.expressao.alvo, dialogs.expressao.modo, novo);
    notifications?.success(`Condição "${payload.label}" criada!`, "Nova condição", 3000);
  }
  dialogs.expressao.aberto = false;
  dialogs.expressao.alvo = null;
  dialogs.expressao.initial = null;
}

function handleIteracaoSubmit(payload: TorqIterationResult) {
  if (dialogs.iteracao.initial && dialogs.iteracao.alvo) {
    const alvo = localizarNo(dialogs.iteracao.alvo.id, arvoreRegra.value);
    if (alvo?.node) {
      alvo.node.label = payload.label;
      alvo.node.comentario = payload.comentario ?? null;
      alvo.node.comentado = payload.comentado;
      alvo.node.valor = payload.intervalo;
      alvo.node.de = payload.intervalo.de;
      alvo.node.ate = payload.intervalo.ate;
      handleActive([alvo.node.id]);
      sincronizarArvoreParaConteudo();
    }
  } else {
    const novo: RuleTreeNode = {
      id: gerarId("Iteracao"),
      label: payload.label,
      tipo: "Iteracao",
      icon: obterIconePorTipo("Iteracao"),
      comentario: payload.comentario ?? null,
      comentado: payload.comentado,
      valor: payload.intervalo,
      de: payload.intervalo.de,
      ate: payload.intervalo.ate,
      children: [],
    };
    inserirNo(dialogs.iteracao.alvo, dialogs.iteracao.modo, novo);
  }
  dialogs.iteracao.aberto = false;
  dialogs.iteracao.alvo = null;
  dialogs.iteracao.initial = null;
}

function handleRestricaoSubmit(payload: TorqRestrictionResult) {
  if (dialogs.restricao.initial && dialogs.restricao.alvo) {
    const alvo = localizarNo(dialogs.restricao.alvo.id, arvoreRegra.value);
    if (alvo?.node) {
      alvo.node.label = payload.label;
      alvo.node.comentario = payload.comentario ?? null;
      alvo.node.comentado = payload.comentado;
      alvo.node.atributoId = payload.atributoId;
      alvo.node.atributoNome = payload.atributoNome;
      alvo.node.atributoTipo = payload.atributoTipo ?? null;
      alvo.node.operador = payload.operador;
      alvo.node.valor = payload.valor;
      alvo.node.estadoPadrao = payload.estadoPadrao ?? null;
      handleActive([alvo.node.id]);
      sincronizarArvoreParaConteudo();
    }
  } else {
    const novo: RuleTreeNode = {
      id: gerarId("Restricao"),
      label: payload.label,
      tipo: "Restricao",
      icon: obterIconePorTipo("Restricao"),
      comentario: payload.comentario ?? null,
      comentado: payload.comentado,
      atributoId: payload.atributoId,
      atributoNome: payload.atributoNome,
      atributoTipo: payload.atributoTipo ?? null,
      operador: payload.operador,
      valor: payload.valor,
      estadoPadrao: payload.estadoPadrao ?? null,
      children: [],
    };
    inserirNo(dialogs.restricao.alvo, dialogs.restricao.modo, novo);
  }
  dialogs.restricao.aberto = false;
  dialogs.restricao.alvo = null;
  dialogs.restricao.initial = null;
}

function handleTabelaSubmit(payload: TorqTableResult) {
  if (dialogs.tabela.initial && dialogs.tabela.alvo) {
    const alvo = localizarNo(dialogs.tabela.alvo.id, arvoreRegra.value);
    if (alvo?.node) {
      alvo.node.label = payload.label;
      alvo.node.comentario = payload.comentario ?? null;
      alvo.node.comentado = payload.comentado;
      alvo.node.tabelaId = payload.tabelaId;
      alvo.node.tabelaNome = payload.nome;
      alvo.node.tabelaCodigo = payload.codigo;
      alvo.node.tabelaReferencia = payload.referencia ?? null;
      handleActive([alvo.node.id]);
      sincronizarArvoreParaConteudo();
    }
  } else {
    const novo: RuleTreeNode = {
      id: gerarId("DefinicaoTabela"),
      label: payload.label,
      tipo: "DefinicaoTabela",
      icon: obterIconePorTipo("DefinicaoTabela"),
      comentario: payload.comentario ?? null,
      comentado: payload.comentado,
      tabelaId: payload.tabelaId,
      tabelaNome: payload.nome,
      tabelaCodigo: payload.codigo,
      tabelaReferencia: payload.referencia ?? null,
      children: [],
    };
    inserirNo(dialogs.tabela.alvo, dialogs.tabela.modo, novo);
  }
  dialogs.tabela.aberto = false;
  dialogs.tabela.alvo = null;
  dialogs.tabela.initial = null;
}

function inserirNo(alvo: RuleTreeNode | null, modo: "sibling" | "child", novo: RuleTreeNode) {
  if (modo === "child") {
    if (!alvo) {
      arvoreRegra.value = [...arvoreRegra.value, novo];
    } else {
      const alvoLocalizado = localizarNo(alvo.id, arvoreRegra.value);
      if (alvoLocalizado?.node) {
        alvoLocalizado.node.children = [...(alvoLocalizado.node.children ?? []), novo];
      } else {
        arvoreRegra.value = [...arvoreRegra.value, novo];
      }
    }
  } else {
    if (!alvo) {
      arvoreRegra.value = [...arvoreRegra.value, novo];
    } else {
      const alvoLocalizado = localizarNo(alvo.id, arvoreRegra.value);
      if (alvoLocalizado) {
        alvoLocalizado.siblings.splice(alvoLocalizado.index + 1, 0, novo);
      } else {
        arvoreRegra.value = [...arvoreRegra.value, novo];
      }
    }
  }
  handleActive([novo.id]);
  sincronizarArvoreParaConteudo();
}

// ============================================
// VALIDAÇÃO
// ============================================

function verificaSeBlocosTemConteudo(nodes: RuleTreeNode[]): boolean {
  if (!Array.isArray(nodes)) return true;

  for (const node of nodes) {
    // Verifica se é um nó condicional (que deve ter pelo menos entao ou senao preenchido)
    if (node.tipo === "ExpressaoCondicional") {
      const temEntao =
        node.children?.some((c) => c.id.startsWith("e-") && c.children?.length) ?? false;
      const temSenao =
        node.children?.some((c) => c.id.startsWith("s-") && c.children?.length) ?? false;

      // Se ambos estiverem vazios, mostra erro
      if (!temEntao && !temSenao) {
        notifications?.error(
          `Erro: O item ${node.id || "(sem ID)"} deve ter pelo menos um bloco 'então' ou 'senão' preenchido!`,
          "Validação",
          6000,
        );
        return false;
      }
    }

    // Para iterações, só verifica o 'entao' (se existir)
    else if (node.tipo === "Iteracao") {
      const temIterar = node.children?.length ?? 0;
      if (temIterar === 0) {
        notifications?.error(
          `Erro: A iteração ${node.id || "(sem ID)"} deve ter o bloco 'Iterar' preenchido!`,
          "Validação",
          6000,
        );
        return false;
      }
    }

    // Valida recursivamente os filhos (se existirem)
    if (node.children && !verificaSeBlocosTemConteudo(node.children)) return false;
  }

  return true; // Árvore válida
}

// ============================================
// OPERAÇÕES DE REGRA
// ============================================

function criarRegraVazia(): Regra {
  return {
    id: 0,
    uuid: globalThis.crypto?.randomUUID?.() ?? `reg-${Date.now()}`,
    codigo: 0,
    nome: "",
    conteudo: JSON.stringify({ arvore: [] }),
    desabilitada: false,
    escopos: [],
    entidade: null,
  };
}

async function carregarRegra() {
  carregando.value = true;
  erroCarregamento.value = null;
  try {
    if (isNova.value) {
      Object.assign(formulario, criarRegraVazia());
      arvoreRegra.value = [];
      reinicializarContador();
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
      const arvoreCarregada = jsonParaArvore(formulario.conteudo);
      arvoreRegra.value = arvoreCarregada;
      reinicializarContador();
    }
  } catch (error) {
    erroCarregamento.value = (error as Error).message;
  } finally {
    carregando.value = false;
  }
}

async function salvarRegra() {
  if (!verificaSeBlocosTemConteudo(arvoreRegra.value)) {
    return;
  }

  sincronizarArvoreParaConteudo();

  if (jsonEditorRef.value && !jsonEditorRef.value.validate()) {
    notifications?.error("JSON inválido. Ajuste o conteúdo antes de salvar.", "Erro", 6000);
    return;
  }

  try {
    carregando.value = true;
    formulario.entidade = entidadeSelecionada.value;
    sincronizarArvoreParaConteudo();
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

// ============================================
// KEYBINDS
// ============================================

function setupKeybinds() {
  const handler = (event: KeyboardEvent) => {
    const target = event.target as HTMLElement;
    if (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable) {
      return;
    }

    if (event.ctrlKey || event.metaKey) {
      switch (event.key.toLowerCase()) {
        case "s":
          event.preventDefault();
          salvarRegra();
          break;
        case "c":
          if (selecionado.value) {
            event.preventDefault();
            copiarSelecionado();
          }
          break;
        case "x":
          if (selecionado.value) {
            event.preventDefault();
            copiarSelecionado();
            removerSelecionado();
          }
          break;
        case "v":
          if (clipboard.value.length) {
            event.preventDefault();
            colarDepois();
          }
          break;
        case "d":
          if (selecionado.value) {
            event.preventDefault();
            const duplicado = clonarNo(selecionado.value);
            const alvo = localizarNo(selecionado.value.id, arvoreRegra.value);
            if (alvo) {
              alvo.siblings.splice(alvo.index + 1, 0, duplicado);
              handleActive([duplicado.id]);
              sincronizarArvoreParaConteudo();
            }
            notifications?.success("Instrução duplicada.", "Duplicar", 2000);
          }
          break;
      }
    }
  };

  document.addEventListener("keydown", handler);
  return () => document.removeEventListener("keydown", handler);
}

// ============================================
// WATCHERS
// ============================================

watch(
  () => [route.params.codigo, route.name],
  () => {
    carregarRegra();
  },
  { immediate: true },
);

watch(
  opcoesEntidade,
  (lista: RegraEntidadeResumo[], listaAnterior: RegraEntidadeResumo[]) => {
    if (!lista.length) return;
    // Só resetar se a lista mudou (não foi apenas uma atualização)
    const listaMudou =
      !listaAnterior ||
      lista.length !== listaAnterior.length ||
      lista.some((item, idx) => item.id !== listaAnterior[idx]?.id);

    // Só resetar se realmente não há seleção ou se a seleção atual não está mais na lista
    if (
      listaMudou &&
      (!entidadeSelecionada.value ||
        !lista.some((item) => item.id === entidadeSelecionada.value?.id))
    ) {
      entidadeSelecionada.value = lista[0];
      if (isNova.value) {
        formulario.entidade = lista[0];
      }
    }
  },
  { immediate: true },
);

// Watch para sincronizar entidadeSelecionada com formulario.entidade quando o usuário selecionar
watch(entidadeSelecionada, (novaEntidade: RegraEntidadeResumo | null) => {
  if (novaEntidade) {
    formulario.entidade = novaEntidade;
  }
});

// Watch para sincronizar quando o JSON Editor for editado manualmente
watch(
  () => formulario.conteudo,
  (novoValor: string, valorAnterior: string) => {
    // Só sincronizar se não estiver carregando e o valor realmente mudou
    if (!carregando.value && novoValor !== valorAnterior) {
      const novaArvore = jsonParaArvore(novoValor);
      // Evitar loops - só atualizar se realmente mudou
      if (JSON.stringify(novaArvore) !== JSON.stringify(arvoreRegra.value)) {
        arvoreRegra.value = novaArvore;
        reinicializarContador();
      }
    }
  },
);

// ============================================
// LIFECYCLE
// ============================================

// Armazenar função de cleanup dos keybinds
let keybindsCleanup: (() => void) | null = null;

onMounted(async () => {
  if (!entidadeStore.arvore.length) {
    await entidadeStore.carregarArvore();
  }
  if (!regraStore.itens.length) {
    regraStore.carregar();
  }
  reinicializarContador();

  // Setup keybinds
  keybindsCleanup = setupKeybinds();
});

onBeforeUnmount(() => {
  if (keybindsCleanup) {
    keybindsCleanup();
  }
});
</script>

<template>
  <div class="bg-bg min-h-screen">
    <!-- Header -->
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Regras', to: '/torq/regras' },
          { label: titulo },
        ]"
      />
      <div class="mt-4 flex items-center justify-between">
        <div>
          <h1 class="text-fg text-4xl font-bold">{{ titulo }}</h1>
          <p class="text-fg-secondary mt-2 text-lg">{{ subtitulo }}</p>
        </div>
        <div class="flex gap-2">
          <TorqBtn
            variant="ghost"
            size="lg"
            @click="voltar"
          >
            Voltar
          </TorqBtn>
          <TorqBtn
            v-if="!isNova"
            variant="danger"
            size="lg"
            :disabled="carregando"
            @click="removerRegra"
          >
            <TorqIcon
              icon="mdi:delete-outline"
              class="mr-2"
            />
            Remover
          </TorqBtn>
          <TorqBtn
            variant="primary"
            size="lg"
            :disabled="carregando"
            @click="salvarRegra"
          >
            <TorqIcon
              icon="mdi:content-save"
              class="mr-2"
            />
            Salvar (Ctrl+S)
          </TorqBtn>
        </div>
      </div>
    </TorqSection>

    <!-- Erro de carregamento -->
    <TorqSection v-if="erroCarregamento">
      <TorqAlert variant="error">
        {{ erroCarregamento }}
      </TorqAlert>
    </TorqSection>

    <!-- Skeleton durante carregamento inicial -->
    <TorqSection v-else-if="carregando && !formulario.id && !isNova">
      <div class="space-y-6">
        <div class="grid gap-4 md:grid-cols-2">
          <TorqSkeleton
            v-for="i in 4"
            :key="i"
            height="40px"
          />
        </div>
        <TorqSkeleton height="200px" />
      </div>
    </TorqSection>

    <!-- Conteúdo principal -->
    <TorqSection
      v-else
      class="space-y-6"
    >
      <!-- Formulário básico da regra -->
      <TorqCard class="space-y-4 p-6">
        <h2 class="text-fg text-xl font-semibold">Informações da Regra</h2>
        <div class="grid gap-4 md:grid-cols-3">
          <TorqInput
            v-model.number="formulario.codigo"
            label="Código"
            type="number"
            required
            hint="Código numérico único da regra"
            :disabled="carregando"
          />
          <TorqInput
            v-model="formulario.nome"
            label="Nome"
            required
            hint="Nome descritivo da regra"
            placeholder="Ex: Regra de validação premium"
            :disabled="carregando"
          />
          <TorqCheckbox
            v-model="formulario.desabilitada"
            label="Regra desabilitada"
            hint="Quando marcado, a regra não será executada"
            :disabled="carregando"
          />
        </div>
        <div class="grid gap-4 md:grid-cols-2">
          <TorqSelect
            v-model="entidadeSelecionada"
            :itens="opcoesEntidade"
            item-text="nome"
            item-value="id"
            :return-object="true"
            label="Entidade vinculada"
            hint="Escolha onde a regra será aplicada"
            :disabled="carregando || !opcoesEntidade.length"
            placeholder="Selecione uma entidade"
          />
          <TorqInput
            :model-value="especializacaoEntidade"
            label="Especialização"
            readonly
            hint="Definida automaticamente pela entidade selecionada"
          />
        </div>
      </TorqCard>

      <!-- Layout duas colunas -->
      <div class="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_400px]">
        <!-- Coluna Esquerda: Árvore de Regras -->
        <TorqCard class="space-y-4 p-6">
          <div class="flex items-center justify-between">
            <h2 class="text-fg text-xl font-semibold">Árvore de Instruções</h2>
            <TorqBtn
              variant="ghost"
              size="sm"
              @click="abrirMenuRaiz"
            >
              <TorqIcon
                icon="mdi:plus"
                class="mr-1.5"
              />
              Adicionar
            </TorqBtn>
          </div>

          <!-- Campo de busca -->
          <TorqInput
            v-model="buscaQuery"
            placeholder="Buscar na árvore..."
            class="w-full"
          >
            <template #prepend>
              <TorqIcon icon="mdi:magnify" />
            </template>
          </TorqInput>

          <!-- Árvore -->
          <div
            v-if="arvoreRegra.length > 0"
            class="border-border bg-surface min-h-[400px] rounded-lg border p-4"
            @contextmenu="abrirMenuRaiz"
          >
            <TorqRuleTreeView
              :items="arvoreRegra"
              :active="ativosArvore"
              :search="buscaQuery"
              :editable="true"
              :highlight-fade-duration="10"
              @update:active="handleActive"
              @context="abrirMenuContexto"
              @node-segmented-edited="handleNodeSegmentedEdited"
            />
          </div>

          <!-- Árvore vazia -->
          <div
            v-else
            class="border-border bg-surface flex min-h-[400px] flex-col items-center justify-center rounded-lg border p-8 text-center"
          >
            <TorqIcon
              icon="mdi:file-tree-outline"
              class="text-fg-muted mb-4 text-6xl"
            />
            <p class="text-fg mb-2 text-lg font-medium">Árvore vazia</p>
            <p class="text-fg-secondary text-sm">
              Clique em "Adicionar" ou use o menu de contexto para começar
            </p>
          </div>
        </TorqCard>

        <!-- Coluna Direita: Painel de Detalhes -->
        <div class="space-y-6">
          <!-- Detalhes do Item Selecionado -->
          <TorqCard class="space-y-4 p-6">
            <h3 class="text-fg text-lg font-semibold">Detalhes</h3>

            <div
              v-if="selecionado"
              class="space-y-4"
            >
              <div>
                <label class="text-fg-secondary mb-1 block text-sm font-medium">ID</label>
                <p class="text-fg font-mono text-sm">{{ selecionado.id }}</p>
              </div>

              <div>
                <label class="text-fg-secondary mb-1 block text-sm font-medium">Tipo</label>
                <p class="text-fg text-sm">{{ selecionado.tipo }}</p>
              </div>

              <div>
                <label class="text-fg-secondary mb-1 block text-sm font-medium">Label</label>
                <p class="text-fg text-sm">{{ selecionado.label }}</p>
              </div>

              <div v-if="selecionado.comentario">
                <label class="text-fg-secondary mb-1 block text-sm font-medium">Comentário</label>
                <p class="text-fg text-sm">{{ selecionado.comentario }}</p>
              </div>

              <div class="flex flex-wrap gap-2 pt-2">
                <TorqBtn
                  variant="secondary"
                  size="sm"
                  @click="editarNodeContexto"
                >
                  <TorqIcon
                    icon="mdi:pencil"
                    class="mr-1.5"
                  />
                  Editar
                </TorqBtn>
                <TorqBtn
                  variant="danger"
                  size="sm"
                  @click="removerSelecionado"
                >
                  <TorqIcon
                    icon="mdi:delete"
                    class="mr-1.5"
                  />
                  Remover
                </TorqBtn>

                <!-- Botão para abrir wizard de atributo -->
                <TorqBtn
                  v-if="selecionado.atributoId || selecionado.atributoNome"
                  variant="ghost"
                  size="sm"
                  @click="abrirWizardParaAtributoDoNodeSelecionado"
                >
                  <TorqIcon
                    icon="mdi:filter-variant"
                    class="mr-1.5"
                  />
                  Ver tudo para este atributo
                </TorqBtn>
              </div>
            </div>

            <div
              v-else
              class="py-8 text-center"
            >
              <TorqIcon
                icon="mdi:cursor-pointer"
                class="text-fg-muted mx-auto mb-2 text-4xl"
              />
              <p class="text-fg mb-1 font-medium">Nenhuma instrução selecionada</p>
              <p class="text-fg-secondary text-xs">
                Clique em uma instrução na árvore ao lado para ver seus detalhes
              </p>
            </div>
          </TorqCard>

          <!-- Área de Transferência -->
          <TorqCard class="space-y-4 p-6">
            <div class="flex items-center justify-between">
              <h3 class="text-fg text-lg font-semibold">Área de transferência</h3>
              <TorqBtn
                v-if="clipboard.length > 0"
                variant="ghost"
                size="sm"
                @click="clipboard = []"
              >
                Limpar
              </TorqBtn>
            </div>

            <div
              v-if="clipboard.length === 0"
              class="py-8 text-center"
            >
              <TorqIcon
                icon="mdi:clipboard-outline"
                class="text-fg-muted mx-auto mb-2 text-4xl"
              />
              <p class="text-fg mb-1 font-medium">Área de transferência vazia</p>
              <p class="text-fg-secondary text-xs">
                Copie uma instrução (Ctrl+C) para começar a usar a área de transferência
              </p>
            </div>

            <ul
              v-else
              class="space-y-2"
            >
              <li
                v-for="(item, index) in clipboard"
                :key="item.id"
                class="border-border bg-surface-subtle text-fg hover:bg-surface-hover cursor-pointer rounded-xl border px-3 py-2 text-sm transition-colors"
                @click="
                  clipboard = [
                    item,
                    ...clipboard.filter((_item: RuleTreeNode, i: number) => i !== index),
                  ].slice(0, 10);
                  notifications?.info('Item movido para o topo', 'Clipboard', 2000);
                "
              >
                <div class="flex items-center justify-between gap-2">
                  <div class="flex flex-1 items-center gap-2">
                    <TorqIcon
                      :icon="item.icon"
                      class="text-primary-500 text-lg"
                    />
                    <span class="font-medium">{{ item.label }}</span>
                  </div>
                  <TorqBtn
                    variant="ghost"
                    size="xs"
                    @click.stop="
                      clipboard = clipboard.filter((_item: RuleTreeNode, i: number) => i !== index);
                      notifications?.info('Item removido', 'Clipboard', 2000);
                    "
                  >
                    <TorqIcon
                      icon="mdi:close"
                      class="text-xs"
                    />
                  </TorqBtn>
                </div>
                <p
                  v-if="item.comentario"
                  class="text-fg-secondary mt-1 text-xs"
                >
                  {{ item.comentario }}
                </p>
              </li>
            </ul>

            <div
              v-if="clipboard.length > 0"
              class="flex flex-wrap gap-2 pt-2"
            >
              <TorqBtn
                variant="secondary"
                size="sm"
                :disabled="!selecionado"
                @click="colarDepois"
              >
                <TorqIcon
                  icon="mdi:clipboard-arrow-down-outline"
                  class="mr-1.5"
                />
                Colar depois
              </TorqBtn>
              <TorqBtn
                variant="secondary"
                size="sm"
                :disabled="!selecionado"
                @click="colarAntes"
              >
                <TorqIcon
                  icon="mdi:clipboard-arrow-up-outline"
                  class="mr-1.5"
                />
                Colar antes
              </TorqBtn>
              <TorqBtn
                variant="secondary"
                size="sm"
                :disabled="!selecionado"
                @click="colarComoFilho"
              >
                <TorqIcon
                  icon="mdi:clipboard-arrow-left-outline"
                  class="mr-1.5"
                />
                Colar como filho
              </TorqBtn>
            </div>
          </TorqCard>
        </div>
      </div>

      <!-- JSON Editor -->
      <TorqCard class="space-y-4 p-6">
        <h2 class="text-fg text-xl font-semibold">Conteúdo (JSON)</h2>
        <TorqJsonEditor
          ref="jsonEditorRef"
          v-model="formulario.conteudo"
          label="Conteúdo da regra em JSON"
          hint="Formate e valide o payload antes de salvar. Use Ctrl+S para salvar."
          height="320px"
          :disabled="carregando"
        />
      </TorqCard>

      <!-- Escopos -->
      <TorqCard class="space-y-4 p-6">
        <h2 class="text-fg text-xl font-semibold">Escopos</h2>
        <div class="grid gap-4 md:grid-cols-[180px_1fr_120px]">
          <TorqInput
            v-model="novoEscopo.codigo"
            label="Código do escopo"
            type="number"
            placeholder="Ex: 100"
            hint="Código numérico do escopo"
          />
          <TorqInput
            v-model="novoEscopo.nome"
            label="Nome do escopo"
            placeholder="Ex: Escopo de teste"
            hint="Nome descritivo do escopo"
            required
          />
          <TorqBtn
            variant="secondary"
            size="lg"
            class="self-end"
            :disabled="!novoEscopo.codigo || !novoEscopo.nome"
            @click="adicionarEscopo"
          >
            Adicionar
          </TorqBtn>
        </div>

        <TorqTable
          title="Escopos da regra"
          :columns="colunasEscopos"
          :items="formulario.escopos as unknown as Record<string, unknown>[]"
          search-placeholder="Buscar escopo"
        >
          <template #cell-acoes="{ row }">
            <TorqBtn
              variant="ghost"
              size="sm"
              @click="removerEscopo(row.codigo)"
            >
              Remover
            </TorqBtn>
          </template>
        </TorqTable>
      </TorqCard>
    </TorqSection>
  </div>

  <!-- Menu de Contexto -->
  <TorqContextMenu
    v-model="contextoVisivel"
    :items="menuItems"
    :x="contextoPos.x"
    :y="contextoPos.y"
    @close="fecharMenuContexto"
  />

  <!-- Diálogos de Instruções -->
  <TorqInstructionAssignmentDialog
    v-model="dialogs.atribuicao.aberto"
    :atributos="atributosDisponiveis"
    :initial-value="dialogs.atribuicao.initial"
    @submit="handleAtribuicaoSubmit"
  />

  <TorqInstructionExpressionDialog
    v-model="dialogs.expressao.aberto"
    :atributos="atributosDisponiveis"
    :initial-value="dialogs.expressao.initial"
    @submit="handleExpressaoSubmit"
  />

  <TorqInstructionRestrictionDialog
    v-model="dialogs.restricao.aberto"
    :atributos="atributosDisponiveis"
    :operadores="OPERADORES_POR_TIPO.Restricao"
    :initial-value="dialogs.restricao.initial"
    @submit="handleRestricaoSubmit"
  />

  <TorqInstructionTableDialog
    v-model="dialogs.tabela.aberto"
    :tabelas="tabelasDisponiveis"
    :initial-value="dialogs.tabela.initial"
    @submit="handleTabelaSubmit"
  />

  <TorqInstructionIterationDialog
    v-model="dialogs.iteracao.aberto"
    :initial-value="dialogs.iteracao.initial"
    @submit="handleIteracaoSubmit"
  />

  <TorqInstructionStatesDialog
    v-model="dialogs.estados.aberto"
    :atributos="atributosDisponiveis"
    :operadores="operadoresEstados"
    :initial-value="dialogs.estados.initial"
    @submit="handleEstadosSubmit"
  />

  <!-- Diálogo de Atalhos -->
  <TorqDialogWrapper
    v-model="dialogs.atalhos"
    title="Atalhos do editor"
    confirm-label="Entendi"
    :show-cancel="false"
  >
    <div class="text-fg-secondary space-y-3 text-sm">
      <p><strong>Ctrl + S</strong> • Salva a regra em edição.</p>
      <p><strong>Ctrl + D</strong> • Duplica a instrução selecionada.</p>
      <p><strong>Ctrl + C</strong> • Copia a instrução atual para a área de transferência.</p>
      <p><strong>Ctrl + X</strong> • Recorta a instrução (copia e remove).</p>
      <p><strong>Ctrl + V</strong> • Cola após seleção.</p>
      <p><strong>Duplo clique</strong> • Edita a instrução inline.</p>
      <p><strong>Escape</strong> • Fecha menus.</p>
    </div>
  </TorqDialogWrapper>

  <!-- Wizard de Atributos -->
  <TorqDialogWrapper
    v-model="wizardAtributoAberto"
    title="Edição guiada por atributo"
    confirm-label="Fechar"
    :show-cancel="false"
    width="720px"
  >
    <TorqAttributeRuleWizard
      v-if="wizardAtributoSelecionado"
      :atributo="wizardAtributoSelecionado"
      :nodes="nodesDoAtributoSelecionado"
      @request-create="handleWizardRequestCreate"
      @request-edit="handleWizardRequestEdit"
      @request-delete="handleWizardRequestDelete"
    />
  </TorqDialogWrapper>
</template>
