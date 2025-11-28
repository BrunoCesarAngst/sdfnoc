<script setup lang="ts">
import { computed, onMounted, onBeforeUnmount, reactive, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import {
  TorqBtn,
  TorqIcon,
  TorqJsonEditor,
  TorqCard,
  TorqAlert,
  TorqContextMenu,
  getGlobalNotifications,
} from "@torq/ds";
import type { TorqMenuItem } from "@torq/ds";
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
import type { TorqAssignmentResult } from "@/components/TorqInstructionAssignmentDialog.vue";
import type { TorqStatesResult } from "@/components/TorqInstructionStatesDialog.vue";
import type { TorqExpressionResult } from "@/components/TorqInstructionExpressionDialog.vue";
import type { TorqIterationResult } from "@/components/TorqInstructionIterationDialog.vue";
import type { TorqRestrictionResult } from "@/components/TorqInstructionRestrictionDialog.vue";
import type { TorqTableResult } from "@/components/TorqInstructionTableDialog.vue";
import type { Regra, RegraEscopo, RegraEntidadeResumo, Entidade } from "@/types";
import { migrarArvore } from "@/utils/tipoInstrucaoMapper";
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

// Spotlight de busca
const buscaSpotlight = ref("");
const spotlightAberto = ref(false);

// Menu de contexto
const contextoVisivel = ref(false);
const contextoPos = reactive({ x: 0, y: 0 });
const contextoNode = ref<RuleTreeNode | null>(null);

// Dicas de usabilidade
const dicaUsabilidade = ref(false);
let dicaTimeoutId: number | null = null;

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

const isNova = computed(() => route.name === "torq-regra-nova");
const titulo = computed(() =>
  isNova.value ? "Nova Regra" : `Editar regra ${formulario.codigo || ""}`,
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
      // Migrar tipos antigos para novos
      return migrarArvore(parsed.arvore);
    }

    // Array direto
    if (Array.isArray(parsed)) {
      // Migrar tipos antigos para novos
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
  if (modo === "child") return alvo.label;
  const localizado = localizarNo(alvo.id, arvoreRegra.value);
  return localizado?.parent?.label ?? null;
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
  clipboard.value = [clonarNo(selecionado.value), ...clipboard.value].slice(0, 8);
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
  mostrarDicaTemporaria();
  sincronizarArvoreParaConteudo();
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
  sincronizarArvoreParaConteudo();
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
  sincronizarArvoreParaConteudo();
}

function removerSelecionado() {
  if (!selecionado.value) return;
  const alvo = localizarNo(selecionado.value.id, arvoreRegra.value);
  if (!alvo) return;
  alvo.siblings.splice(alvo.index, 1);
  selecionado.value = null;
  ativosArvore.value = [];
  sincronizarArvoreParaConteudo();
}

function atualizarComentarioSelecionado(valor: string | null) {
  if (!selecionado.value) return;
  selecionado.value.comentario = valor || null;
  sincronizarArvoreParaConteudo();
}

function atualizarComentadoSelecionado(valor: boolean) {
  if (!selecionado.value) return;
  selecionado.value.comentado = valor;
  sincronizarArvoreParaConteudo();
}

function handleNodeEdited(node: RuleTreeNode, oldValue: string, newValue: string) {
  node.label = newValue;
  sincronizarArvoreParaConteudo();
  notifications?.success(`Instrução atualizada: "${oldValue}" → "${newValue}"`, "Edição", 3000);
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

function handleMenuSelect() {
  // Ações já executadas pelos itens do menu
  fecharMenuContexto();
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
      icon: "mdi-playlist-check",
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
      icon: "mdi-format-list-bulleted",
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
      icon: "mdi-source-branch",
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
          icon: "mdi-check-circle-outline",
          children: [],
        },
        {
          id: gerarId("bloco", "s-"),
          label: "Senão",
          tipo: "bloco",
          icon: "mdi-close-circle-outline",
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
      icon: "mdi-debug-step-over",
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
      icon: "mdi-alert-circle-outline",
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
      icon: "mdi-table-plus",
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
  mostrarDicaTemporaria();
  sincronizarArvoreParaConteudo();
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

function abrirNovaInstrucao() {
  abrirDialogo("ExpressaoCondicional", selecionado.value, "sibling", undefined);
}

function handleDblClick(node: RuleTreeNode) {
  selecionado.value = node;
  handleActive([node.id]);
  notifications?.info("Utilize o painel lateral para ajustar esta instrução.", "Detalhes", 4000);
}

function handleEscape(event: KeyboardEvent) {
  if (event.key === "Escape") {
    fecharMenuContexto();
    if (spotlightAberto.value) {
      spotlightAberto.value = false;
      buscaSpotlight.value = "";
    }
  }
}

function handleKeybinds(event: KeyboardEvent) {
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
        event.preventDefault();
        copiarSelecionado();
        break;
      case "x":
        event.preventDefault();
        clipboard.value = [];
        notifications?.info("Área de transferência limpa.", "Clipboard", 2000);
        break;
      case "d":
        event.preventDefault();
        removerSelecionado();
        break;
      case "f":
        event.preventDefault();
        spotlightAberto.value = !spotlightAberto.value;
        if (!spotlightAberto.value) {
          buscaSpotlight.value = "";
        }
        break;
    }
  }
}

function limparClipboard() {
  clipboard.value = [];
}

function carregarVersaoMock(target: "anterior" | "atual") {
  notifications?.info(
    target === "anterior"
      ? "Versão anterior carregada (mock). Conecte ao histórico real quando disponível."
      : "Retornou para a versão atual armazenada.",
    "Carregar versão",
    4000,
  );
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
  { immediate: true },
);

// Watch para sincronizar quando o JSON Editor for editado manualmente
watch(
  () => formulario.conteudo,
  (novoValor, valorAnterior) => {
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

onMounted(async () => {
  if (!entidadeStore.arvore.length) {
    await entidadeStore.carregarArvore();
  }
  if (!regraStore.itens.length) {
    regraStore.carregar();
  }
  reinicializarContador();
  document.addEventListener("keydown", handleEscape);
  document.addEventListener("keydown", handleKeybinds);
});

onBeforeUnmount(() => {
  if (dicaTimeoutId) {
    window.clearTimeout(dicaTimeoutId);
  }
  document.removeEventListener("keydown", handleEscape);
  document.removeEventListener("keydown", handleKeybinds);
});
</script>

<template>
  <TorqToolbarCard
    :title="titulo"
    subtitle="Valide escopos e JSON da regra com o motor"
  >
    <template #actions>
      <TorqBtn
        variant="ghost"
        size="lg"
        @click="voltar"
      >
        Voltar
      </TorqBtn>
    </template>

    <div
      v-if="erroCarregamento"
      class="bg-danger-50 border-danger-200 text-danger-700 rounded-xl border p-4"
    >
      {{ erroCarregamento }}
    </div>

    <div
      v-else
      class="space-y-6"
    >
      <TorqRuleActionsBar
        :can-save="!carregando"
        :loading="carregando"
        :can-create-instruction="true"
        :disable-version-anterior="carregando"
        :disable-version-atual="carregando"
        shortcuts-hint="Ctrl + S salva, Ctrl + D remove instrução, Ctrl + F abre spotlight."
        @save="salvarRegra"
        @load-version="({ target }: { target: 'anterior' | 'atual' }) => carregarVersaoMock(target)"
        @new-instruction="abrirNovaInstrucao"
        @show-shortcuts="dialogs.atalhos = true"
      >
        <TorqBtn
          v-if="!isNova"
          variant="danger"
          size="lg"
          :disabled="carregando"
          @click="removerRegra"
        >
          <TorqIcon
            name="mdi-delete-outline"
            class="mr-2"
          />
          Remover
        </TorqBtn>
      </TorqRuleActionsBar>

      <section class="grid gap-4 md:grid-cols-3">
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
      </section>

      <section class="grid gap-4 md:grid-cols-2">
        <TorqSelect
          v-model="entidadeSelecionada"
          :itens="opcoesEntidade"
          item-text="nome"
          item-value="id"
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
      </section>

      <section class="space-y-2">
        <TorqJsonEditor
          ref="jsonEditorRef"
          v-model="formulario.conteudo"
          label="Conteúdo (JSON)"
          hint="Formate e valide o payload antes de salvar. Use Ctrl+S para salvar."
          height="320px"
          :disabled="carregando"
        />
      </section>

      <section class="grid gap-6 xl:grid-cols-[minmax(380px,1fr)_minmax(260px,320px)]">
        <TorqCard
          class="space-y-4 p-6"
          @contextmenu.prevent="abrirMenuRaiz"
        >
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 class="text-fg text-lg font-semibold">Fluxo de instruções</h3>
              <p class="text-fg-secondary text-sm">
                Monte condições e ações. Use os botões para adicionar novos passos. Clique com botão
                direito na árvore para mais opções.
              </p>
            </div>
            <div class="flex flex-wrap gap-2">
              <TorqBtn
                variant="secondary"
                size="sm"
                :disabled="carregando"
                @click="abrirDialogo('ExpressaoCondicional', selecionado, 'sibling', undefined)"
              >
                <TorqIcon
                  name="mdi-source-branch"
                  class="mr-2"
                />
                Nova condição
              </TorqBtn>
              <TorqBtn
                variant="ghost"
                size="sm"
                @click="abrirDialogo('Atribuicao', selecionado, 'sibling')"
              >
                <TorqIcon
                  name="mdi-playlist-plus"
                  class="mr-2"
                />
                Nova ação
              </TorqBtn>
              <TorqBtn
                variant="ghost"
                size="sm"
                @click="abrirDialogo('Restricao', selecionado, 'sibling')"
              >
                <TorqIcon
                  name="mdi-alert-circle-outline"
                  class="mr-2"
                />
                Nova restrição
              </TorqBtn>
              <TorqBtn
                variant="ghost"
                size="sm"
                @click="abrirDialogo('DefinicaoEstadosPossiveis', selecionado, 'sibling')"
              >
                <TorqIcon
                  name="mdi-format-list-bulleted"
                  class="mr-2"
                />
                Estados possíveis
              </TorqBtn>
              <TorqBtn
                variant="ghost"
                size="sm"
                @click="abrirDialogo('DefinicaoTabela', selecionado, 'sibling')"
              >
                <TorqIcon
                  name="mdi-table-plus"
                  class="mr-2"
                />
                Nova tabela
              </TorqBtn>
              <TorqBtn
                variant="ghost"
                size="sm"
                @click="abrirDialogo('Iteracao', selecionado, 'sibling')"
              >
                <TorqIcon
                  name="mdi-debug-step-over"
                  class="mr-2"
                />
                Nova iteração
              </TorqBtn>
            </div>
          </div>

          <!-- Spotlight de busca -->
          <div
            v-if="spotlightAberto"
            class="border-primary-300 bg-primary-50 dark:border-primary-700 dark:bg-primary-950 mb-3 rounded-lg border p-3"
          >
            <div class="flex items-center gap-2">
              <TorqIcon
                name="mdi-magnify"
                class="text-primary-600 dark:text-primary-400"
              />
              <input
                v-model="buscaSpotlight"
                type="text"
                placeholder="Buscar na árvore (Ctrl+F para fechar)..."
                class="border-primary-300 bg-surface text-fg placeholder:text-fg-muted focus:border-primary-500 dark:border-primary-700 flex-1 rounded-md border px-3 py-2 text-sm focus:outline-none"
                autofocus
              />
              <TorqBtn
                variant="ghost"
                size="sm"
                @click="
                  spotlightAberto = false;
                  buscaSpotlight = '';
                "
              >
                <TorqIcon name="mdi-close" />
              </TorqBtn>
            </div>
          </div>

          <div
            class="border-border bg-surface-subtle max-h-[420px] overflow-auto rounded-2xl border p-4 shadow-inner"
          >
            <TorqRuleTreeView
              :items="arvoreRegra"
              :active="ativosArvore"
              :search="buscaSpotlight"
              :editable="true"
              @update:active="handleActive"
              @context="abrirMenuContexto"
              @dblclick="handleDblClick"
              @node-edited="handleNodeEdited"
            />
          </div>

          <TorqAlert
            v-if="dicaUsabilidade"
            variant="info"
          >
            Dica: use copiar/colar para reaproveitar instruções ou movê-las rapidamente.
          </TorqAlert>
        </TorqCard>

        <div class="space-y-4">
          <TorqCard class="space-y-4 p-6">
            <div class="flex items-center justify-between">
              <h3 class="text-fg text-base font-semibold">Detalhes</h3>
              <TorqBtn
                variant="ghost"
                size="sm"
                :disabled="!selecionado"
                @click="removerSelecionado"
              >
                <TorqIcon
                  name="mdi-delete-outline"
                  class="mr-1.5"
                />
                Remover
              </TorqBtn>
            </div>

            <div
              v-if="selecionado"
              class="space-y-3"
            >
              <TorqInput
                :model-value="selecionado.label"
                label="Título"
                hint="Edite o título da instrução"
                clearable
                @update:model-value="
                  (val: string) => {
                    selecionado.label = val;
                    sincronizarArvoreParaConteudo();
                  }
                "
              />
              <TorqInput
                :model-value="selecionado.comentario ?? ''"
                label="Comentário"
                placeholder="Explicação opcional"
                hint="Adicione uma explicação para esta instrução"
                clearable
                @update:model-value="atualizarComentarioSelecionado"
              />
              <TorqCheckbox
                :model-value="selecionado.comentado ?? false"
                label="Comentário visível para revisão"
                @update:model-value="atualizarComentadoSelecionado"
              />
              <div class="flex flex-wrap gap-2 pt-1">
                <TorqBtn
                  variant="secondary"
                  size="sm"
                  :disabled="!selecionado"
                  @click="copiarSelecionado"
                >
                  <TorqIcon
                    name="mdi-content-copy"
                    class="mr-1.5"
                  />
                  Copiar
                </TorqBtn>
                <TorqBtn
                  variant="ghost"
                  size="sm"
                  :disabled="!clipboard.length"
                  @click="colarAntes"
                >
                  <TorqIcon
                    name="mdi-tag-arrow-up-outline"
                    class="mr-1.5"
                  />
                  Colar antes
                </TorqBtn>
                <TorqBtn
                  variant="ghost"
                  size="sm"
                  :disabled="!selecionado"
                  @click="abrirDialogo('Atribuicao', selecionado, 'child')"
                >
                  <TorqIcon
                    name="mdi-node-plus"
                    class="mr-1.5"
                  />
                  Atribuição filha
                </TorqBtn>
                <TorqBtn
                  variant="ghost"
                  size="sm"
                  :disabled="!selecionado"
                  @click="abrirDialogo('DefinicaoEstadosPossiveis', selecionado, 'child')"
                >
                  <TorqIcon
                    name="mdi-code-braces-box"
                    class="mr-1.5"
                  />
                  Estados filhos
                </TorqBtn>
                <TorqBtn
                  variant="ghost"
                  size="sm"
                  :disabled="!selecionado"
                  @click="abrirDialogo('ExpressaoCondicional', selecionado, 'child', undefined)"
                >
                  <TorqIcon
                    name="mdi-source-branch"
                    class="mr-1.5"
                  />
                  Condição filha
                </TorqBtn>
                <TorqBtn
                  variant="ghost"
                  size="sm"
                  :disabled="!selecionado"
                  @click="abrirDialogo('DefinicaoTabela', selecionado, 'child')"
                >
                  <TorqIcon
                    name="mdi-table-plus"
                    class="mr-1.5"
                  />
                  Tabela filha
                </TorqBtn>
                <TorqBtn
                  variant="ghost"
                  size="sm"
                  :disabled="!selecionado"
                  @click="abrirDialogo('Iteracao', selecionado, 'child')"
                >
                  <TorqIcon
                    name="mdi-debug-step-over"
                    class="mr-1.5"
                  />
                  Iteração filha
                </TorqBtn>
                <TorqBtn
                  variant="ghost"
                  size="sm"
                  :disabled="!clipboard.length"
                  @click="colarDepois"
                >
                  <TorqIcon
                    name="mdi-tag-arrow-down"
                    class="mr-1.5"
                  />
                  Colar após
                </TorqBtn>
                <TorqBtn
                  variant="ghost"
                  size="sm"
                  :disabled="!clipboard.length"
                  @click="colarComoFilho"
                >
                  <TorqIcon
                    name="mdi-tag-arrow-up"
                    class="mr-1.5"
                  />
                  Colar como filho
                </TorqBtn>
              </div>
            </div>
            <div
              v-else
              class="text-fg-secondary py-8 text-center text-sm"
            >
              <TorqIcon
                name="mdi-cursor-pointer"
                class="text-fg-muted mx-auto mb-2 text-4xl"
              />
              <p class="mb-1 font-medium">Nenhuma instrução selecionada</p>
              <p class="text-xs">
                Clique em uma instrução na árvore ao lado para editar seus detalhes
              </p>
            </div>
          </TorqCard>

          <TorqCard class="space-y-4 p-6">
            <div class="flex items-center justify-between">
              <h3 class="text-fg text-base font-semibold">Área de transferência</h3>
              <TorqBtn
                variant="ghost"
                size="sm"
                :disabled="!clipboard.length"
                @click="limparClipboard"
              >
                Limpar
              </TorqBtn>
            </div>

            <div
              v-if="!clipboard.length"
              class="text-fg-secondary py-8 text-center text-sm"
            >
              <TorqIcon
                name="mdi-clipboard-outline"
                class="text-fg-muted mx-auto mb-2 text-4xl"
              />
              <p class="mb-1 font-medium">Área de transferência vazia</p>
              <p class="text-xs">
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
                  clipboard.value = [
                    item,
                    ...clipboard.value.filter((_item: RuleTreeNode, i: number) => i !== index),
                  ].slice(0, 8);
                  notifications?.info(
                    'Item movido para o topo da área de transferência',
                    'Clipboard',
                    2000,
                  );
                "
              >
                <div class="flex items-center justify-between gap-2">
                  <div class="flex flex-1 items-center gap-2">
                    <TorqIcon
                      :name="item.icon"
                      class="text-primary-500 text-lg"
                    />
                    <span class="font-medium">{{ item.label }}</span>
                  </div>
                  <TorqBtn
                    variant="ghost"
                    size="xs"
                    @click.stop="
                      clipboard.value = clipboard.value.filter(
                        (_item: RuleTreeNode, i: number) => i !== index,
                      );
                      notifications?.info(
                        'Item removido da área de transferência',
                        'Clipboard',
                        2000,
                      );
                    "
                  >
                    <TorqIcon
                      name="mdi-close"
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

            <div class="flex flex-wrap gap-2 pt-1">
              <TorqBtn
                variant="secondary"
                size="sm"
                :disabled="!clipboard.length || !selecionado"
                @click="colarDepois"
              >
                <TorqIcon
                  name="mdi-clipboard-arrow-down-outline"
                  class="mr-1.5"
                />
                Colar após seleção
              </TorqBtn>
              <TorqBtn
                variant="ghost"
                size="sm"
                :disabled="!clipboard.length || !selecionado"
                @click="colarComoFilho"
              >
                <TorqIcon
                  name="mdi-clipboard-arrow-up-outline"
                  class="mr-1.5"
                />
                Colar como filho
              </TorqBtn>
            </div>
          </TorqCard>
        </div>
      </section>

      <section class="space-y-4">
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
          title="Escopos"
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
      </section>
    </div>
  </TorqToolbarCard>

  <!-- Diálogo de Atalhos -->
  <TorqDialogWrapper
    v-model="dialogs.atalhos"
    title="Atalhos do editor"
    confirm-label="Entendi"
    :show-cancel="false"
  >
    <div class="text-fg-secondary space-y-3 text-sm">
      <p><strong>Ctrl + S</strong> • Salva a regra em edição.</p>
      <p><strong>Ctrl + D</strong> • Remove a instrução selecionada da árvore.</p>
      <p><strong>Ctrl + C</strong> • Copia a instrução atual para a área de transferência.</p>
      <p><strong>Ctrl + X</strong> • Limpa a área de transferência.</p>
      <p><strong>Ctrl + F</strong> • Abre/fecha o spotlight de busca na árvore.</p>
      <p><strong>Duplo clique</strong> • Edita o label da instrução diretamente.</p>
      <p><strong>Escape</strong> • Fecha menus e spotlight.</p>
    </div>
  </TorqDialogWrapper>

  <!-- Menu de Contexto -->
  <TorqContextMenu
    v-model="contextoVisivel"
    :x="contextoPos.x"
    :y="contextoPos.y"
    :items="menuItems"
    :max-width="320"
    @select="handleMenuSelect"
    @close="fecharMenuContexto"
  />

  <!-- Diálogos de Instruções -->
  <TorqInstructionAssignmentDialog
    v-model="dialogs.atribuicao.aberto"
    :atributos="atributosDisponiveis"
    :parent-label="calcularLabelPai(dialogs.atribuicao.alvo, dialogs.atribuicao.modo)"
    :initial-value="dialogs.atribuicao.initial ?? undefined"
    :editing="Boolean(dialogs.atribuicao.initial)"
    @submit="handleAtribuicaoSubmit"
    @cancel="dialogs.atribuicao.aberto = false"
  />

  <TorqInstructionExpressionDialog
    v-model="dialogs.expressao.aberto"
    :atributos="atributosDisponiveis"
    :parent-label="calcularLabelPai(dialogs.expressao.alvo, dialogs.expressao.modo)"
    :initial-value="dialogs.expressao.initial || undefined"
    :editing="!!dialogs.expressao.initial"
    @submit="handleExpressaoSubmit"
    @cancel="dialogs.expressao.aberto = false"
  />

  <TorqInstructionRestrictionDialog
    v-model="dialogs.restricao.aberto"
    :atributos="atributosDisponiveis"
    :parent-label="calcularLabelPai(dialogs.restricao.alvo, dialogs.restricao.modo)"
    :initial-value="dialogs.restricao.initial ?? undefined"
    :editing="Boolean(dialogs.restricao.initial)"
    @submit="handleRestricaoSubmit"
    @cancel="dialogs.restricao.aberto = false"
  />

  <TorqInstructionTableDialog
    v-model="dialogs.tabela.aberto"
    :tabelas="tabelasDisponiveis"
    :parent-label="calcularLabelPai(dialogs.tabela.alvo, dialogs.tabela.modo)"
    :initial-value="dialogs.tabela.initial ?? undefined"
    :editing="Boolean(dialogs.tabela.initial)"
    @submit="handleTabelaSubmit"
    @cancel="dialogs.tabela.aberto = false"
  />

  <TorqInstructionIterationDialog
    v-model="dialogs.iteracao.aberto"
    :parent-label="calcularLabelPai(dialogs.iteracao.alvo, dialogs.iteracao.modo)"
    :initial-value="dialogs.iteracao.initial ?? undefined"
    :editing="Boolean(dialogs.iteracao.initial)"
    @submit="handleIteracaoSubmit"
    @cancel="dialogs.iteracao.aberto = false"
  />

  <TorqInstructionStatesDialog
    v-model="dialogs.estados.aberto"
    :atributos="atributosDisponiveis"
    :operadores="operadoresEstados"
    :parent-label="calcularLabelPai(dialogs.estados.alvo, dialogs.estados.modo)"
    :initial-value="dialogs.estados.initial ?? undefined"
    :editing="Boolean(dialogs.estados.initial)"
    @submit="handleEstadosSubmit"
    @cancel="dialogs.estados.aberto = false"
  />
</template>
