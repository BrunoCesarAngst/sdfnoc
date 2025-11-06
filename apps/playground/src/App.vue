<script setup lang="ts">
import {
  TorqBtn,
  TorqInput,
  TorqTextField,
  TorqComboField,
  TorqAlert,
  TorqCard,
  TorqCheckbox,
  TorqDialog,
  TorqDateField,
  TorqMoneyField,
  TorqAvatar,
  TorqBreadcrumb,
  TorqDataTable,
  TorqTreeView,
  TorqChip,
  TorqContextMenu,
  TorqSwitch,
  TorqSlider,
  TorqTabs,
  TorqToolbar,
  TorqIcon,
  useTorqDarkMode,
  useTorqToolbar,
  useTorqToolbarSearch,
  useTorqToolbarActions,
} from "@torq/ds";
import { ref } from "vue";

const { toggle, isDark } = useTorqDarkMode();
const currentComponent = ref<
  | "overview"
  | "components"
  | "examples"
  | "validation"
  | "toolbar-page"
  | "datatable-page"
  | "treeview-page"
>("overview");
const selectedComponent = ref<
  | "button"
  | "input"
  | "textfield"
  | "combofield"
  | "card"
  | "alert"
  | "checkbox"
  | "dialog"
  | "datefield"
  | "moneyfield"
  | "avatar"
  | "breadcrumb"
  | "datatable"
  | "treeview"
  | "chip"
  | "contextmenu"
  | "switch"
  | "slider"
  | "tabs"
  | "toolbar"
  | "icon"
  | ""
>("");

const name = ref("");
const email = ref("");
const cpf = ref("");
const phone = ref("");
const selectedCity = ref<{ id: number; nome: string; estado: string } | null>(null);
const showSuccess = ref(false);
const showError = ref(false);
const showDialog = ref(false);
const checkboxValue = ref(false);
const switchValue = ref(false);
const sliderValue = ref(50);
const activeTab = ref("tab1");
const dateValue = ref("");
const moneyValue = ref("");

// estados da toolbar
const toolbarDense = ref(false);
const notificationsCount = ref(12);
const selectedView = ref<"grid" | "list">("grid");
const filterStatus = ref<"all" | "active" | "archived">("all");

// exemplo de toolbar 1 - crm/dashboard
const crmToolbar = useTorqToolbar({
  initialDense: false,
  initialSearchQuery: "",
  persistDensity: false,
  onSearch: (query) => {
    console.log("Searching:", query);
  },
  searchDebounce: 300,
});

const crmActions = useTorqToolbarActions({
  initialActions: [
    {
      id: "refresh",
      label: "Atualizar",
      icon: "refresh",
      handler: () => alert("Atualizando dados..."),
    },
    {
      id: "export",
      label: "Exportar",
      icon: "download",
      handler: () => alert("Exportando..."),
    },
  ],
  maxVisible: 3,
});

// exemplo de toolbar 2 - editor de documentos
const editorToolbar = useTorqToolbar({
  initialDense: false,
  persistDensity: true,
  onDensityChange: (dense) => {
    toolbarDense.value = dense;
  },
});

const editorSearch = useTorqToolbarSearch({
  initialQuery: "",
  debounce: 400,
  minLength: 2,
  onSearch: (query) => {
    console.log("Searching document:", query);
  },
});

const isCollaborating = ref(true);
const documentTitle = ref("Proposta Comercial Q1 2024.docx");

// estado do menu de contexto
const contextMenuVisible = ref(false);
const contextMenuX = ref(200);
const contextMenuY = ref(100);
const contextMenuItems = ref([
  { label: "Novo documento", icon: "file", action: () => alert("Novo documento") },
  { label: "Abrir pasta", icon: "folder", action: () => alert("Abrir pasta") },
  { label: "Copiar", icon: "copy", shortcut: "Ctrl+C", action: () => alert("Copiar") },
  { divider: true },
  { label: "Renomear", icon: "edit", action: () => alert("Renomear") },
  { label: "Excluir", icon: "delete", danger: true, action: () => alert("Excluir") },
]);

// estado das abas
const tabsItems = ref([
  { id: "tab1", label: "Dashboard", icon: "home", modified: false, pinned: false },
  { id: "tab2", label: "Perfil", icon: "account", modified: true, pinned: false },
  { id: "tab3", label: "Configurações", icon: "settings", modified: false, pinned: false },
  { id: "tab4", label: "Documentação", icon: "file-document", modified: false, pinned: true },
]);

function handleTabClose(tab: unknown, index: number) {
  tabsItems.value.splice(index, 1);
}

// estados da página de toolbar
const toolbarPageToolbar = useTorqToolbar({
  initialDense: false,
  initialSearchQuery: "",
  persistDensity: false,
  onSearch: (query) => {
    console.log("Searching toolbar page:", query);
  },
  searchDebounce: 300,
});

const toolbarPageActions = useTorqToolbarActions({
  initialActions: [
    {
      id: "new-item",
      label: "Novo Item",
      icon: "plus",
      handler: () => alert("Criando novo item..."),
    },
    {
      id: "filter",
      label: "Filtrar",
      icon: "filter",
      handler: () => alert("Abrindo filtros..."),
    },
    {
      id: "sort",
      label: "Ordenar",
      icon: "sort",
      handler: () => alert("Ordenando itens..."),
    },
    {
      id: "export",
      label: "Exportar",
      icon: "download",
      handler: () => alert("Exportando dados..."),
    },
  ],
  maxVisible: 3,
});

const toolbarPageItemsCount = ref(1247);
const toolbarPageSelectedStatus = ref<"all" | "active" | "archived" | "draft">("all");
const toolbarPageViewMode = ref<"grid" | "list" | "kanban">("grid");
const toolbarPageNotifications = ref(8);

// estados da página de tabela de dados
const datatablePageData = ref([
  {
    id: 1,
    nome: "João Silva",
    email: "joao.silva@empresa.com",
    idade: 28,
    cargo: "Desenvolvedor Senior",
    salario: 12500,
    ativo: true,
    departamento: "TI",
    dataAdmissao: "2020-03-15",
    cidade: "São Paulo",
    telefone: "(11) 98765-4321",
  },
  {
    id: 2,
    nome: "Maria Santos",
    email: "maria.santos@empresa.com",
    idade: 32,
    cargo: "Designer UX/UI",
    salario: 9800,
    ativo: true,
    departamento: "Design",
    dataAdmissao: "2019-07-20",
    cidade: "Rio de Janeiro",
    telefone: "(21) 97654-3210",
  },
  {
    id: 3,
    nome: "Pedro Costa",
    email: "pedro.costa@empresa.com",
    idade: 25,
    cargo: "Analista de Sistemas",
    salario: 7500,
    ativo: false,
    departamento: "TI",
    dataAdmissao: "2021-11-10",
    cidade: "Belo Horizonte",
    telefone: "(31) 96543-2109",
  },
  {
    id: 4,
    nome: "Ana Oliveira",
    email: "ana.oliveira@empresa.com",
    idade: 29,
    cargo: "Gerente de Projetos",
    salario: 15200,
    ativo: true,
    departamento: "Gestão",
    dataAdmissao: "2018-05-12",
    cidade: "São Paulo",
    telefone: "(11) 95432-1098",
  },
  {
    id: 5,
    nome: "Carlos Souza",
    email: "carlos.souza@empresa.com",
    idade: 35,
    cargo: "Desenvolvedor Full Stack",
    salario: 13800,
    ativo: true,
    departamento: "TI",
    dataAdmissao: "2017-09-25",
    cidade: "Curitiba",
    telefone: "(41) 94321-0987",
  },
  {
    id: 6,
    nome: "Julia Pereira",
    email: "julia.pereira@empresa.com",
    idade: 27,
    cargo: "Designer Gráfico",
    salario: 8200,
    ativo: true,
    departamento: "Design",
    dataAdmissao: "2022-01-08",
    cidade: "Porto Alegre",
    telefone: "(51) 93210-9876",
  },
  {
    id: 7,
    nome: "Lucas Ferreira",
    email: "lucas.ferreira@empresa.com",
    idade: 31,
    cargo: "Analista de Negócios",
    salario: 11000,
    ativo: false,
    departamento: "Gestão",
    dataAdmissao: "2020-06-18",
    cidade: "São Paulo",
    telefone: "(11) 92109-8765",
  },
  {
    id: 8,
    nome: "Fernanda Lima",
    email: "fernanda.lima@empresa.com",
    idade: 26,
    cargo: "Desenvolvedor Frontend",
    salario: 9200,
    ativo: true,
    departamento: "TI",
    dataAdmissao: "2021-04-03",
    cidade: "Rio de Janeiro",
    telefone: "(21) 91098-7654",
  },
  {
    id: 9,
    nome: "Ricardo Alves",
    email: "ricardo.alves@empresa.com",
    idade: 33,
    cargo: "Diretor de Tecnologia",
    salario: 28000,
    ativo: true,
    departamento: "TI",
    dataAdmissao: "2015-02-14",
    cidade: "São Paulo",
    telefone: "(11) 90987-6543",
  },
  {
    id: 10,
    nome: "Beatriz Rocha",
    email: "beatriz.rocha@empresa.com",
    idade: 30,
    cargo: "Product Designer",
    salario: 13200,
    ativo: true,
    departamento: "Design",
    dataAdmissao: "2019-10-30",
    cidade: "Belo Horizonte",
    telefone: "(31) 89876-5432",
  },
  {
    id: 11,
    nome: "Rafael Mendes",
    email: "rafael.mendes@empresa.com",
    idade: 29,
    cargo: "Desenvolvedor Backend",
    salario: 11800,
    ativo: true,
    departamento: "TI",
    dataAdmissao: "2020-08-22",
    cidade: "São Paulo",
    telefone: "(11) 88765-4321",
  },
  {
    id: 12,
    nome: "Larissa Campos",
    email: "larissa.campos@empresa.com",
    idade: 28,
    cargo: "Analista de Qualidade",
    salario: 8800,
    ativo: true,
    departamento: "TI",
    dataAdmissao: "2021-03-17",
    cidade: "Curitiba",
    telefone: "(41) 87654-3210",
  },
  {
    id: 13,
    nome: "Thiago Ribeiro",
    email: "thiago.ribeiro@empresa.com",
    idade: 34,
    cargo: "Arquiteto de Software",
    salario: 16500,
    ativo: true,
    departamento: "TI",
    dataAdmissao: "2016-12-05",
    cidade: "São Paulo",
    telefone: "(11) 86543-2109",
  },
  {
    id: 14,
    nome: "Patricia Almeida",
    email: "patricia.almeida@empresa.com",
    idade: 31,
    cargo: "UX Researcher",
    salario: 11200,
    ativo: true,
    departamento: "Design",
    dataAdmissao: "2020-02-28",
    cidade: "Rio de Janeiro",
    telefone: "(21) 85432-1098",
  },
  {
    id: 15,
    nome: "Gabriel Martins",
    email: "gabriel.martins@empresa.com",
    idade: 27,
    cargo: "Desenvolvedor Mobile",
    salario: 10200,
    ativo: false,
    departamento: "TI",
    dataAdmissao: "2022-07-11",
    cidade: "São Paulo",
    telefone: "(11) 84321-0987",
  },
  {
    id: 16,
    nome: "Isabela Cardoso",
    email: "isabela.cardoso@empresa.com",
    idade: 26,
    cargo: "UI Designer",
    salario: 7900,
    ativo: true,
    departamento: "Design",
    dataAdmissao: "2022-05-09",
    cidade: "Belo Horizonte",
    telefone: "(31) 83210-9876",
  },
  {
    id: 17,
    nome: "Marcos Dias",
    email: "marcos.dias@empresa.com",
    idade: 36,
    cargo: "Gerente de TI",
    salario: 18500,
    ativo: true,
    departamento: "TI",
    dataAdmissao: "2014-08-20",
    cidade: "São Paulo",
    telefone: "(11) 82109-8765",
  },
  {
    id: 18,
    nome: "Camila Nunes",
    email: "camila.nunes@empresa.com",
    idade: 29,
    cargo: "Analista de Dados",
    salario: 9600,
    ativo: true,
    departamento: "TI",
    dataAdmissao: "2021-09-14",
    cidade: "Porto Alegre",
    telefone: "(51) 81098-7654",
  },
  {
    id: 19,
    nome: "Bruno Carvalho",
    email: "bruno.carvalho@empresa.com",
    idade: 32,
    cargo: "DevOps Engineer",
    salario: 14500,
    ativo: true,
    departamento: "TI",
    dataAdmissao: "2018-04-07",
    cidade: "São Paulo",
    telefone: "(11) 80987-6543",
  },
  {
    id: 20,
    nome: "Mariana Freitas",
    email: "mariana.freitas@empresa.com",
    idade: 28,
    cargo: "Designer de Produto",
    salario: 10800,
    ativo: true,
    departamento: "Design",
    dataAdmissao: "2020-11-23",
    cidade: "Rio de Janeiro",
    telefone: "(21) 79876-5432",
  },
]);

const datatablePageColumns = [
  { key: "nome", label: "Nome Completo", sortable: true, width: "200px" },
  { key: "email", label: "E-mail", sortable: true, width: "280px" },
  { key: "idade", label: "Idade", sortable: true, width: "100px" },
  { key: "cargo", label: "Cargo", sortable: true, width: "220px" },
  {
    key: "salario",
    label: "Salário",
    sortable: true,
    width: "150px",
    format: (value: number) => `R$ ${value.toLocaleString("pt-BR")}`,
  },
  { key: "departamento", label: "Departamento", sortable: true, width: "140px" },
  {
    key: "dataAdmissao",
    label: "Data Admissão",
    sortable: true,
    width: "150px",
    format: (value: string) => new Date(value).toLocaleDateString("pt-BR"),
  },
  { key: "cidade", label: "Cidade", sortable: true, width: "150px" },
  { key: "telefone", label: "Telefone", sortable: false, width: "150px" },
  {
    key: "ativo",
    label: "Status",
    sortable: true,
    width: "120px",
    format: (value: boolean) => (value ? "Ativo" : "Inativo"),
  },
];

const datatablePageEditableColumns = [
  { key: "nome", label: "Nome", sortable: true, editable: true, width: "200px" },
  { key: "email", label: "E-mail", sortable: true, editable: true, width: "280px" },
  { key: "idade", label: "Idade", sortable: true, editable: true, width: "100px" },
  { key: "cargo", label: "Cargo", sortable: true, editable: true, width: "220px" },
  { key: "departamento", label: "Departamento", sortable: true, editable: true, width: "140px" },
];

const datatablePageMinimalColumns = [
  { key: "nome", label: "Nome", sortable: true, width: "200px" },
  { key: "cargo", label: "Cargo", sortable: true, width: "200px" },
  { key: "departamento", label: "Departamento", sortable: true, width: "150px" },
  {
    key: "ativo",
    label: "Status",
    sortable: true,
    width: "120px",
    format: (v: boolean) => (v ? "Ativo" : "Inativo"),
  },
];

const datatablePageSelectedRows = ref<unknown[]>([]);
const datatablePageLoading = ref(false);
const datatablePageCurrentPage = ref(1);
const datatablePageItemsPerPage = ref(25);

function handleDatatableSelect(rows: readonly unknown[]) {
  datatablePageSelectedRows.value = [...rows];
}

function handleDatatableEdit(row: unknown, column: string, value: unknown) {
  console.log("Editando:", { row, column, value });
  // Aqui você atualizaria os dados reais
}

function toggleDatatableLoading() {
  datatablePageLoading.value = !datatablePageLoading.value;
}

function handleDatatableSort(column: string, order: "asc" | "desc") {
  console.log("Ordenando por:", column, order);
}

function handleDatatablePaginate(page: number, itemsPerPage: number) {
  datatablePageCurrentPage.value = page;
  datatablePageItemsPerPage.value = itemsPerPage;
  console.log("Paginação:", { page, itemsPerPage });
}

// estados da página de visualização em árvore
interface TreeViewNode {
  id: string | number;
  name: string;
  type?: string;
  icon?: string;
  children?: TreeViewNode[];
  metadata?: Record<string, unknown>;
}

const treeViewPageTreeData = ref<TreeViewNode[]>([
  {
    id: "root-1",
    name: "📁 Projetos",
    type: "folder",
    icon: "folder",
    children: [
      {
        id: "proj-1",
        name: "🎯 Projeto Alpha",
        type: "project",
        icon: "folder-multiple",
        children: [
          {
            id: "file-1",
            name: "📄 README.md",
            type: "file",
            icon: "file-document",
          },
          {
            id: "file-2",
            name: "📄 package.json",
            type: "file",
            icon: "file-code",
          },
          {
            id: "folder-1",
            name: "📁 src",
            type: "folder",
            icon: "folder",
            children: [
              {
                id: "file-3",
                name: "📄 index.ts",
                type: "file",
                icon: "file-code",
              },
              {
                id: "file-4",
                name: "📄 app.tsx",
                type: "file",
                icon: "file-code",
              },
            ],
          },
        ],
      },
      {
        id: "proj-2",
        name: "🚀 Projeto Beta",
        type: "project",
        icon: "folder-multiple",
        children: [
          {
            id: "file-5",
            name: "📄 config.json",
            type: "file",
            icon: "file-cog",
          },
        ],
      },
    ],
  },
  {
    id: "root-2",
    name: "📚 Documentação",
    type: "folder",
    icon: "folder",
    children: [
      {
        id: "doc-1",
        name: "📖 Guia do Usuário.pdf",
        type: "file",
        icon: "file-pdf",
      },
      {
        id: "doc-2",
        name: "📖 Manual Técnico.pdf",
        type: "file",
        icon: "file-pdf",
      },
    ],
  },
  {
    id: "root-3",
    name: "🛠️ Ferramentas",
    type: "folder",
    icon: "folder",
    children: [
      {
        id: "tool-1",
        name: "⚙️ Configurações",
        type: "folder",
        icon: "folder",
        children: [
          {
            id: "config-1",
            name: "🔧 settings.json",
            type: "file",
            icon: "file-cog",
          },
        ],
      },
    ],
  },
]);

const treeViewPageMenuData = ref<TreeViewNode[]>([
  {
    id: "menu-dashboard",
    name: "📊 Dashboard",
    type: "menu",
    icon: "view-dashboard",
    children: [
      {
        id: "menu-dash-overview",
        name: "Visão Geral",
        type: "menu-item",
      },
      {
        id: "menu-dash-analytics",
        name: "Analytics",
        type: "menu-item",
      },
    ],
  },
  {
    id: "menu-users",
    name: "👥 Usuários",
    type: "menu",
    icon: "account-group",
    children: [
      {
        id: "menu-users-list",
        name: "Lista de Usuários",
        type: "menu-item",
      },
      {
        id: "menu-users-roles",
        name: "Perfis e Permissões",
        type: "menu-item",
      },
    ],
  },
  {
    id: "menu-settings",
    name: "⚙️ Configurações",
    type: "menu",
    icon: "cog",
    children: [
      {
        id: "menu-settings-general",
        name: "Geral",
        type: "menu-item",
      },
      {
        id: "menu-settings-security",
        name: "Segurança",
        type: "menu-item",
      },
    ],
  },
]);

const treeViewPageOpenItems = ref<(string | number)[]>(["root-1", "proj-1"]);
const treeViewPageActiveItems = ref<(string | number)[]>([]);
const treeViewPageSearchQuery = ref("");
const treeViewPageSelectedNode = ref<TreeViewNode | null>(null);
const treeViewPageContextMenuVisible = ref(false);
const treeViewPageContextMenuX = ref(0);
const treeViewPageContextMenuY = ref(0);
const treeViewPageContextMenuItems = ref<
  Array<{
    label?: string;
    icon?: string;
    shortcut?: string;
    disabled?: boolean;
    danger?: boolean;
    divider?: boolean;
    action?: () => void;
  }>
>([]);
const treeViewPageEditDialogVisible = ref(false);
const treeViewPageEditNodeName = ref("");
const treeViewPageEditNodeId = ref<string | number | null>(null);
const treeViewPageVirtual = ref(false);
const treeViewPageDraggable = ref(false);

// Função para encontrar um nó na árvore
function findNodeInTree(
  tree: TreeViewNode[],
  id: string | number
): { node: TreeViewNode; parent: TreeViewNode[]; index: number } | null {
  for (let i = 0; i < tree.length; i++) {
    const node = tree[i];
    if (node.id === id) {
      return { node, parent: tree, index: i };
    }
    if (node.children) {
      const found = findNodeInTree(node.children, id);
      if (found) return found;
    }
  }
  return null;
}

// Função para criar itens do context menu
function createContextMenuItems(node: TreeViewNode): typeof treeViewPageContextMenuItems.value {
  return [
    {
      label: "✏️ Editar Nome",
      icon: "pencil",
      action: () => {
        treeViewPageEditNodeName.value = node.name;
        treeViewPageEditNodeId.value = node.id;
        treeViewPageEditDialogVisible.value = true;
      },
    },
    {
      label: "📋 Duplicar",
      icon: "content-copy",
      action: () => {
        const found = findNodeInTree(treeViewPageTreeData.value, node.id);
        if (found) {
          const newId = `${found.node.id}-copy-${Date.now()}`;
          const newNode = {
            ...found.node,
            id: newId,
            name: `${found.node.name} (cópia)`,
          };
          found.parent.splice(found.index + 1, 0, newNode);
        }
      },
    },
    {
      divider: true,
    },
    {
      label: "➕ Adicionar Filho",
      icon: "plus",
      action: () => {
        const found = findNodeInTree(treeViewPageTreeData.value, node.id);
        if (found) {
          const newChild: TreeViewNode = {
            id: `${node.id}-child-${Date.now()}`,
            name: "Novo Item",
            type: found.node.type === "folder" ? "file" : "folder",
            icon: found.node.type === "folder" ? "file" : "folder",
          };
          if (!found.node.children) {
            found.node.children = [];
          }
          found.node.children.push(newChild);
        }
      },
    },
    {
      label: "📁 Adicionar Pasta",
      icon: "folder-plus",
      action: () => {
        const found = findNodeInTree(treeViewPageTreeData.value, node.id);
        if (found) {
          const newFolder: TreeViewNode = {
            id: `${node.id}-folder-${Date.now()}`,
            name: "Nova Pasta",
            type: "folder",
            icon: "folder",
            children: [],
          };
          if (!found.node.children) {
            found.node.children = [];
          }
          found.node.children.push(newFolder);
        }
      },
    },
    {
      divider: true,
    },
    {
      label: "🗑️ Excluir",
      icon: "delete",
      danger: true,
      action: () => {
        const found = findNodeInTree(treeViewPageTreeData.value, node.id);
        if (found && confirm(`Deseja realmente excluir "${node.name}"?`)) {
          found.parent.splice(found.index, 1);
        }
      },
    },
  ];
}

function handleTreeViewContextMenu(event: MouseEvent, item: TreeViewNode) {
  event.preventDefault();
  treeViewPageSelectedNode.value = item;
  treeViewPageContextMenuX.value = event.clientX;
  treeViewPageContextMenuY.value = event.clientY;
  treeViewPageContextMenuItems.value = createContextMenuItems(item);
  treeViewPageContextMenuVisible.value = true;
}

function handleTreeViewEditSave() {
  if (treeViewPageEditNodeId.value !== null) {
    const found = findNodeInTree(treeViewPageTreeData.value, treeViewPageEditNodeId.value);
    if (found && treeViewPageEditNodeName.value.trim()) {
      found.node.name = treeViewPageEditNodeName.value.trim();
      treeViewPageEditDialogVisible.value = false;
      treeViewPageEditNodeName.value = "";
      treeViewPageEditNodeId.value = null;
    }
  }
}

function handleTreeViewEditCancel() {
  treeViewPageEditDialogVisible.value = false;
  treeViewPageEditNodeName.value = "";
  treeViewPageEditNodeId.value = null;
}

function handleMenuSelect() {
  // item de menu selecionado
}

function handleContextMenuClick(event: MouseEvent) {
  event.preventDefault();
  event.stopPropagation();
  contextMenuVisible.value = true;
  contextMenuX.value = event.clientX;
  contextMenuY.value = event.clientY;
}

// dados para TorqDataTable
const tableData = ref([
  {
    id: 1,
    nome: "João Silva",
    email: "joao@example.com",
    idade: 28,
    cargo: "Desenvolvedor",
    salario: 8500,
    ativo: true,
  },
  {
    id: 2,
    nome: "Maria Santos",
    email: "maria@example.com",
    idade: 32,
    cargo: "Designer",
    salario: 7200,
    ativo: true,
  },
  {
    id: 3,
    nome: "Pedro Costa",
    email: "pedro@example.com",
    idade: 25,
    cargo: "Analista",
    salario: 6500,
    ativo: false,
  },
  {
    id: 4,
    nome: "Ana Oliveira",
    email: "ana@example.com",
    idade: 29,
    cargo: "Gerente",
    salario: 12000,
    ativo: true,
  },
  {
    id: 5,
    nome: "Carlos Souza",
    email: "carlos@example.com",
    idade: 35,
    cargo: "Desenvolvedor",
    salario: 9500,
    ativo: true,
  },
  {
    id: 6,
    nome: "Julia Pereira",
    email: "julia@example.com",
    idade: 27,
    cargo: "Designer",
    salario: 6800,
    ativo: true,
  },
  {
    id: 7,
    nome: "Lucas Ferreira",
    email: "lucas@example.com",
    idade: 31,
    cargo: "Analista",
    salario: 7800,
    ativo: false,
  },
  {
    id: 8,
    nome: "Fernanda Lima",
    email: "fernanda@example.com",
    idade: 26,
    cargo: "Desenvolvedor",
    salario: 8200,
    ativo: true,
  },
  {
    id: 9,
    nome: "Ricardo Alves",
    email: "ricardo@example.com",
    idade: 33,
    cargo: "Gerente",
    salario: 13500,
    ativo: true,
  },
  {
    id: 10,
    nome: "Beatriz Rocha",
    email: "beatriz@example.com",
    idade: 30,
    cargo: "Designer",
    salario: 7500,
    ativo: true,
  },
]);

const tableColumns = [
  { key: "nome", label: "Nome", sortable: true, width: "200px" },
  { key: "email", label: "E-mail", sortable: true, width: "250px" },
  { key: "idade", label: "Idade", sortable: true, width: "100px" },
  { key: "cargo", label: "Cargo", sortable: true, width: "150px" },
  {
    key: "salario",
    label: "Salário",
    sortable: true,
    width: "150px",
    format: (value: number) => `R$ ${value.toLocaleString("pt-BR")}`,
  },
  {
    key: "ativo",
    label: "Status",
    sortable: true,
    width: "120px",
    format: (value: boolean) => (value ? "Ativo" : "Inativo"),
  },
];

const editableColumns = [
  { key: "nome", label: "Nome", sortable: true, editable: true, width: "200px" },
  { key: "email", label: "E-mail", sortable: true, editable: true, width: "250px" },
  { key: "idade", label: "Idade", sortable: true, editable: true, width: "100px" },
  { key: "cargo", label: "Cargo", sortable: true, editable: true, width: "150px" },
];

const isTableLoading = ref(false);
const selectedRows = ref<unknown[]>([]);

function handleTableSelect(rows: readonly unknown[]) {
  selectedRows.value = [...rows];
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function handleTableEdit(_row: unknown, _column: string, _value: unknown) {
  // Aqui você atualizaria os dados reais
  // Exemplo: atualizar o registro no banco de dados ou no estado
}

function toggleTableLoading() {
  isTableLoading.value = !isTableLoading.value;
}

// dados para TorqComboField
const cities = [
  { id: 1, nome: "São Paulo", estado: "SP" },
  { id: 2, nome: "Rio de Janeiro", estado: "RJ" },
  { id: 3, nome: "Belo Horizonte", estado: "MG" },
  { id: 4, nome: "Curitiba", estado: "PR" },
  { id: 5, nome: "Porto Alegre", estado: "RS" },
  { id: 6, nome: "Salvador", estado: "BA" },
  { id: 7, nome: "Fortaleza", estado: "CE" },
  { id: 8, nome: "Recife", estado: "PE" },
];

function handleSubmit() {
  if (!name.value || !email.value) {
    showError.value = true;
    setTimeout(() => (showError.value = false), 3000);
    return;
  }
  showSuccess.value = true;
  setTimeout(() => {
    showSuccess.value = false;
    name.value = "";
    email.value = "";
    selectedCity.value = null;
  }, 3000);
}

function handleClear() {
  name.value = "";
  email.value = "";
  cpf.value = "";
  phone.value = "";
  selectedCity.value = null;
}
</script>

<template>
  <div class="min-h-screen bg-bg transition-colors duration-300">
    <!-- Header Fixo Moderno com sombra -->
    <header
      class="sticky top-0 z-50 border-b border-border bg-bg/80 backdrop-blur-lg transition-all duration-300 shadow-sm"
    >
      <div class="mx-auto max-w-7xl px-6 py-4">
        <div class="flex items-center justify-between">
          <div
            class="flex items-center gap-3 cursor-pointer transition-opacity hover:opacity-80"
            @click="currentComponent = 'overview'"
          >
            <div
              class="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600 shadow-lg"
            >
              <svg
                class="h-8 w-8 text-white"
                viewBox="0 0 873 718"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="Torq Design System Logo"
              >
                <circle cx="318.652" cy="472.717" r="61.3829" fill="currentColor" />
                <circle cx="580.66" cy="215.519" r="61.3829" fill="currentColor" />
                <circle cx="61.3829" cy="258.003" r="61.3829" fill="currentColor" />
                <path
                  d="M617.805 610.974L280.641 717.584V475.139H351.463V620.914L546.986 559.089V371.202H617.805V610.974ZM351.463 176.927V356.626H280.641V247.746H176.633V176.927H351.463ZM872.478 247.746H617.805V247.797H546.986V176.927H801.655V71.5986H96.79V176.927H96.8408V247.746H25.9707V0.779297H872.478V247.746Z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <div>
              <h1 class="text-xl font-bold text-fg">Torq Design System</h1>
              <p class="text-xs font-medium text-fg-secondary">Componentes prontos para produção</p>
            </div>
          </div>
          <div class="flex items-center gap-4">
            <nav class="hidden items-center gap-2 md:flex">
              <a
                href="#"
                class="px-4 py-2 text-sm font-semibold text-fg transition-colors hover:text-primary"
                @click.prevent="currentComponent = 'overview'"
                >Docs</a
              >
              <a
                href="#"
                class="px-4 py-2 text-sm font-medium text-fg-secondary transition-colors hover:text-fg"
                @click.prevent="currentComponent = 'components'"
                >Componentes</a
              >
              <a
                href="#"
                class="px-4 py-2 text-sm font-medium text-fg-secondary transition-colors hover:text-fg"
                @click.prevent="currentComponent = 'examples'"
                >Exemplos</a
              >
              <a
                href="#"
                class="px-4 py-2 text-sm font-medium text-fg-secondary transition-colors hover:text-fg"
                @click.prevent="currentComponent = 'validation'"
                >Validação</a
              >
              <a
                href="#"
                class="px-4 py-2 text-sm font-medium text-fg-secondary transition-colors hover:text-fg"
                @click.prevent="currentComponent = 'toolbar-page'"
                >Toolbar Page</a
              >
              <a
                href="#"
                class="px-4 py-2 text-sm font-medium text-fg-secondary transition-colors hover:text-fg"
                @click.prevent="currentComponent = 'datatable-page'"
                >DataTable</a
              >
              <a
                href="#"
                class="px-4 py-2 text-sm font-medium text-fg-secondary transition-colors hover:text-fg"
                @click.prevent="currentComponent = 'treeview-page'"
                >TreeView</a
              >
            </nav>
            <button
              class="rounded-xl p-2.5 transition-all hover:bg-muted hover:shadow-md"
              aria-label="Alternar tema"
              @click="toggle"
            >
              <svg class="h-5 w-5 text-fg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>

    <!-- Main Content com padding generoso -->
    <main class="mx-auto max-w-7xl px-6 py-12">
      <!-- Hero Section Modernizado -->
      <div v-if="currentComponent === 'overview'" class="mb-32 space-y-24">
        <div
          class="relative overflow-hidden rounded-3xl border-2 border-primary-200/50 dark:border-primary-700/50 bg-primary-100 dark:bg-primary-900 shadow-2xl transition-all duration-500"
        >
          <div
            class="absolute inset-0 bg-grid-primary-200/20 dark:bg-grid-primary-700/20 [mask-image:linear-gradient(0deg,transparent,white)]"
          ></div>
          <!-- Pattern decorativo -->
          <div
            class="absolute top-0 right-0 h-96 w-96 rounded-full bg-primary-300/30 dark:bg-primary-700/30 blur-3xl transition-all duration-500"
          ></div>
          <div
            class="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-success-200/40 dark:bg-success-800/40 blur-3xl transition-all duration-500"
          ></div>

          <div class="relative px-10 py-24 text-center">
            <div
              class="mb-6 inline-flex items-center gap-2.5 rounded-full border border-primary-300/50 dark:border-primary-600/50 bg-primary-50/80 dark:bg-primary-900/80 px-5 py-2.5 backdrop-blur-md transition-all duration-300"
            >
              <TorqChip
                label="Novo"
                variant="success"
                class="!bg-success-400 dark:!bg-success-500 !text-white"
              />
              <span
                class="text-sm font-semibold text-primary-700 dark:text-primary-200 transition-colors"
                >Design System v0.1.0</span
              >
            </div>
            <h1
              class="mb-6 text-6xl font-extrabold leading-tight text-primary-900 dark:text-primary-50 drop-shadow-lg transition-colors duration-300"
            >
              Design System
              <span
                class="block pt-2 text-5xl font-black text-primary-600 dark:text-success-400 transition-colors duration-300"
                >Torq</span
              >
            </h1>
            <p
              class="mx-auto mb-12 max-w-2xl text-xl leading-relaxed text-primary-700 dark:text-primary-200 transition-colors duration-300"
            >
              Design System completo e moderno com
              <span class="font-bold text-primary-900 dark:text-primary-100">Vue 3</span>,
              <span class="font-bold text-primary-900 dark:text-primary-100">Tailwind CSS v4</span>,
              <span class="font-bold text-primary-900 dark:text-primary-100">TypeScript</span> e
              acessibilidade
              <span class="font-bold text-primary-900 dark:text-primary-100">WCAG AA</span>.
            </p>
            <div class="flex flex-wrap justify-center gap-4">
              <TorqBtn
                variant="primary"
                size="lg"
                class="shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                @click="currentComponent = 'components'"
              >
                Explorar Componentes
              </TorqBtn>
              <TorqBtn
                variant="secondary"
                size="lg"
                class="border-2 border-primary-300 dark:border-primary-600 bg-primary-50 dark:bg-primary-800 text-primary-700 dark:text-primary-200 backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-primary-100 dark:hover:bg-primary-700 hover:shadow-xl"
                @click="currentComponent = 'examples'"
              >
                Ver Exemplos Práticos
              </TorqBtn>
            </div>
          </div>
        </div>

        <!-- Feature Grid com hover effects -->
        <div class="grid gap-8 md:grid-cols-3">
          <TorqCard
            padding="lg"
            class="group transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary-100"
          >
            <div class="mb-6 inline-flex rounded-2xl bg-primary-100 p-4 text-primary-700 shadow-md">
              <svg class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            </div>
            <h3 class="mb-3 text-xl font-bold text-fg">Pronto para Produção</h3>
            <p class="text-base leading-relaxed text-fg-secondary">
              Construído com acessibilidade em mente, seguindo os padrões WCAG 2.1 AA e com testes
              automatizados.
            </p>
          </TorqCard>

          <TorqCard
            padding="lg"
            class="group transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand-100"
          >
            <div class="mb-6 inline-flex rounded-2xl bg-brand-100 p-4 text-brand-700 shadow-md">
              <svg class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
                />
              </svg>
            </div>
            <h3 class="mb-3 text-xl font-bold text-fg">Totalmente Customizável</h3>
            <p class="text-base leading-relaxed text-fg-secondary">
              Alimentado por variáveis CSS e Tailwind CSS para controle total sobre cada aspecto
              visual.
            </p>
          </TorqCard>

          <TorqCard
            padding="lg"
            class="group transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-info-100"
          >
            <div class="mb-6 inline-flex rounded-2xl bg-info-100 p-4 text-info-700 shadow-md">
              <svg class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                />
              </svg>
            </div>
            <h3 class="mb-3 text-xl font-bold text-fg">21 Composables</h3>
            <p class="text-base leading-relaxed text-fg-secondary">
              Composables Vue reutilizáveis para lógica compartilhada entre componentes com API
              consistente.
            </p>
          </TorqCard>
        </div>

        <!-- Quick Stats com animações -->
        <TorqCard padding="lg" class="border-2 border-primary-200/50 bg-bg shadow-xl">
          <div class="grid grid-cols-2 gap-12 text-center md:grid-cols-4">
            <div class="group transition-all duration-300 hover:scale-110">
              <div class="mb-3 text-6xl font-black text-primary-600">24</div>
              <div class="text-sm font-bold uppercase tracking-widest text-fg-secondary">
                Componentes
              </div>
            </div>
            <div class="group transition-all duration-300 hover:scale-110">
              <div class="mb-3 text-6xl font-black text-success-600">100%</div>
              <div class="text-sm font-bold uppercase tracking-widest text-fg-secondary">
                Acessível
              </div>
            </div>
            <div class="group transition-all duration-300 hover:scale-110">
              <div class="mb-3 text-6xl font-black text-brand-600">WCAG</div>
              <div class="text-sm font-bold uppercase tracking-widest text-fg-secondary">AA</div>
            </div>
            <div class="group transition-all duration-300 hover:scale-110">
              <div class="mb-3 text-6xl font-black text-info-600">21</div>
              <div class="text-sm font-bold uppercase tracking-widest text-fg-secondary">
                Composables
              </div>
            </div>
          </div>
        </TorqCard>

        <!-- Component Showcase com visual aprimorado -->
        <div class="space-y-12">
          <div class="flex items-center gap-6">
            <div class="h-0.5 flex-1 bg-primary-400"></div>
            <h2 class="text-4xl font-bold text-fg">Biblioteca de Componentes</h2>
            <div class="h-0.5 flex-1 bg-primary-400"></div>
          </div>

          <div class="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <TorqCard
              padding="lg"
              class="cursor-pointer transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl hover:shadow-primary-200"
              @click="
                currentComponent = 'components';
                selectedComponent = 'button';
              "
            >
              <div class="mb-6 flex items-start justify-between">
                <div class="flex items-center gap-3">
                  <div
                    class="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-600 shadow-lg"
                  >
                    <svg
                      class="h-6 w-6 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                      />
                    </svg>
                  </div>
                  <h3 class="text-2xl font-bold text-fg">Botão</h3>
                </div>
                <TorqChip label="Disponível" variant="primary" />
              </div>
              <p class="mb-8 text-base leading-relaxed text-fg-secondary">
                Componente de botão versátil com 7 variantes, estados de carregamento e suporte
                completo à acessibilidade.
              </p>
              <div class="flex gap-3">
                <TorqBtn size="sm" variant="primary">Primary</TorqBtn>
                <TorqBtn size="sm" variant="secondary">Secondary</TorqBtn>
                <TorqBtn size="sm" variant="ghost">Ghost</TorqBtn>
              </div>
            </TorqCard>

            <TorqCard
              padding="lg"
              class="cursor-pointer transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl hover:shadow-primary-200"
              @click="
                currentComponent = 'components';
                selectedComponent = 'input';
              "
            >
              <div class="mb-6 flex items-start justify-between">
                <div class="flex items-center gap-3">
                  <div
                    class="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600 shadow-lg"
                  >
                    <svg
                      class="h-6 w-6 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                      />
                    </svg>
                  </div>
                  <h3 class="text-2xl font-bold text-fg">Input</h3>
                </div>
                <TorqChip label="Disponível" variant="primary" />
              </div>
              <p class="mb-8 text-base leading-relaxed text-fg-secondary">
                Input de formulário com validação, estados de erro e recursos de acessibilidade
                integrados.
              </p>
              <TorqInput
                label="Email"
                placeholder="exemplo@email.com"
                type="email"
                :clearable="true"
              />
            </TorqCard>

            <TorqCard
              padding="lg"
              class="cursor-pointer transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl hover:shadow-primary-200"
              @click="
                currentComponent = 'components';
                selectedComponent = 'card';
              "
            >
              <div class="mb-6 flex items-start justify-between">
                <div class="flex items-center gap-3">
                  <div
                    class="flex h-12 w-12 items-center justify-center rounded-xl bg-success-600 shadow-lg"
                  >
                    <svg
                      class="h-6 w-6 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                      />
                    </svg>
                  </div>
                  <h3 class="text-2xl font-bold text-fg">Card</h3>
                </div>
                <TorqChip label="Disponível" variant="primary" />
              </div>
              <p class="mb-8 text-base leading-relaxed text-fg-secondary">
                Componente de container flexível com padding configurável e estrutura semântica.
              </p>
              <div
                class="rounded-2xl border-2 border-dashed border-primary-300 bg-primary-50 p-6 shadow-inner"
              >
                <p class="text-center text-sm font-medium text-fg-secondary">
                  Pré-visualização do conteúdo do card
                </p>
              </div>
            </TorqCard>

            <TorqCard
              padding="lg"
              class="cursor-pointer transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl hover:shadow-primary-200"
              @click="
                currentComponent = 'components';
                selectedComponent = 'alert';
              "
            >
              <div class="mb-6 flex items-start justify-between">
                <div class="flex items-center gap-3">
                  <div
                    class="flex h-12 w-12 items-center justify-center rounded-xl bg-info-600 shadow-lg"
                  >
                    <svg
                      class="h-6 w-6 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <h3 class="text-2xl font-bold text-fg">Alert</h3>
                </div>
                <TorqChip label="Disponível" variant="primary" />
              </div>
              <p class="mb-8 text-base leading-relaxed text-fg-secondary">
                Mensagens de feedback contextual com múltiplas variantes e opção de descartar.
              </p>
              <TorqAlert variant="info">Mensagem de alerta de pré-visualização</TorqAlert>
            </TorqCard>

            <TorqCard
              padding="lg"
              class="cursor-pointer transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl hover:shadow-primary-200"
              @click="
                currentComponent = 'components';
                selectedComponent = 'textfield';
              "
            >
              <div class="mb-6 flex items-start justify-between">
                <div class="flex items-center gap-3">
                  <div
                    class="flex h-12 w-12 items-center justify-center rounded-xl bg-warning-600 shadow-lg"
                  >
                    <svg
                      class="h-6 w-6 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                  </div>
                  <h3 class="text-2xl font-bold text-fg">TextField</h3>
                </div>
                <TorqChip label="Disponível" variant="primary" />
              </div>
              <p class="mb-8 text-base leading-relaxed text-fg-secondary">
                Campo de texto avançado com formatação automática, máscaras e validação integrada.
              </p>
              <TorqTextField
                label="CPF"
                hint="Formatação automática"
                cpf
                :habilitado="true"
                :clearable="true"
              />
            </TorqCard>

            <TorqCard
              padding="lg"
              class="cursor-pointer transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl hover:shadow-primary-200"
              @click="
                currentComponent = 'components';
                selectedComponent = 'datatable';
              "
            >
              <div class="mb-6 flex items-start justify-between">
                <div class="flex items-center gap-3">
                  <div
                    class="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-600 shadow-lg"
                  >
                    <svg
                      class="h-6 w-6 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <h3 class="text-2xl font-bold text-fg">DataTable</h3>
                </div>
                <TorqChip label="Disponível" variant="primary" />
              </div>
              <p class="mb-8 text-base leading-relaxed text-fg-secondary">
                Tabelas de dados avançadas com ordenação, busca, paginação e edição inline.
              </p>
              <div class="rounded-xl border border-border bg-bg-secondary p-4 text-center">
                <p class="text-xs text-fg-tertiary">Tabela com recursos avançados</p>
              </div>
            </TorqCard>

            <TorqCard
              padding="lg"
              class="cursor-pointer transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl hover:shadow-primary-200"
              @click="
                currentComponent = 'components';
                selectedComponent = 'tabs';
              "
            >
              <div class="mb-6 flex items-start justify-between">
                <div class="flex items-center gap-3">
                  <div
                    class="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-600 shadow-lg"
                  >
                    <svg
                      class="h-6 w-6 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                      />
                    </svg>
                  </div>
                  <h3 class="text-2xl font-bold text-fg">Tabs</h3>
                </div>
                <TorqChip label="Disponível" variant="primary" />
              </div>
              <p class="mb-8 text-base leading-relaxed text-fg-secondary">
                Sistema de abas para gerenciar múltiplas entidades com estados visuais.
              </p>
              <div class="flex gap-2">
                <div class="flex-1 rounded-lg bg-primary-100 p-2 text-center">
                  <span class="text-xs font-medium text-primary-700">Aba 1</span>
                </div>
                <div class="flex-1 rounded-lg bg-bg-secondary p-2 text-center">
                  <span class="text-xs text-fg-tertiary">Aba 2</span>
                </div>
              </div>
            </TorqCard>

            <TorqCard
              padding="lg"
              class="cursor-pointer transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl hover:shadow-primary-200"
              @click="
                currentComponent = 'components';
                selectedComponent = 'chip';
              "
            >
              <div class="mb-6 flex items-start justify-between">
                <div class="flex items-center gap-3">
                  <div
                    class="flex h-12 w-12 items-center justify-center rounded-xl bg-pink-600 shadow-lg"
                  >
                    <svg
                      class="h-6 w-6 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                      />
                    </svg>
                  </div>
                  <h3 class="text-2xl font-bold text-fg">Chip</h3>
                </div>
                <TorqChip label="Disponível" variant="primary" />
              </div>
              <p class="mb-8 text-base leading-relaxed text-fg-secondary">
                Tags e chips interativos para categorias, filtros e seleções múltiplas.
              </p>
              <div class="flex flex-wrap gap-2">
                <TorqChip label="Tag 1" variant="primary" size="sm" />
                <TorqChip label="Tag 2" variant="success" size="sm" />
                <TorqChip label="Tag 3" variant="info" size="sm" />
              </div>
            </TorqCard>

            <TorqCard
              padding="lg"
              class="cursor-pointer transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl hover:shadow-primary-200"
              @click="
                currentComponent = 'components';
                selectedComponent = 'toolbar';
              "
            >
              <div class="mb-6 flex items-start justify-between">
                <div class="flex items-center gap-3">
                  <div
                    class="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 shadow-lg"
                  >
                    <svg
                      class="h-6 w-6 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                      />
                    </svg>
                  </div>
                  <h3 class="text-2xl font-bold text-fg">Toolbar</h3>
                </div>
                <TorqChip label="Disponível" variant="primary" />
              </div>
              <p class="mb-8 text-base leading-relaxed text-fg-secondary">
                Barra de ferramentas flexível com slots personalizáveis e composables.
              </p>
              <div class="rounded-xl border border-border bg-bg-secondary p-3 text-center">
                <div class="flex justify-center gap-2">
                  <div class="h-2 w-2 rounded-full bg-primary"></div>
                  <div class="h-2 w-2 rounded-full bg-primary"></div>
                  <div class="h-2 w-2 rounded-full bg-primary"></div>
                </div>
              </div>
            </TorqCard>
          </div>
        </div>
      </div>

      <!-- Components Detail -->
      <div v-else-if="currentComponent === 'components'" class="mb-16 space-y-12">
        <!-- Navigation -->
        <TorqCard class="border-2 border-primary-100 bg-primary-50">
          <div class="flex flex-wrap gap-3">
            <TorqBtn
              variant="secondary"
              size="sm"
              class="transition-all hover:scale-105"
              @click="currentComponent = 'overview'"
            >
              ← Voltar
            </TorqBtn>
            <TorqBtn
              :variant="selectedComponent === 'button' ? 'primary' : 'secondary'"
              size="sm"
              class="transition-all hover:scale-105"
              @click="selectedComponent = 'button'"
            >
              Botão
            </TorqBtn>
            <TorqBtn
              :variant="selectedComponent === 'input' ? 'primary' : 'secondary'"
              size="sm"
              class="transition-all hover:scale-105"
              @click="selectedComponent = 'input'"
            >
              Input
            </TorqBtn>
            <TorqBtn
              :variant="selectedComponent === 'textfield' ? 'primary' : 'secondary'"
              size="sm"
              class="transition-all hover:scale-105"
              @click="selectedComponent = 'textfield'"
            >
              TextField
            </TorqBtn>
            <TorqBtn
              :variant="selectedComponent === 'combofield' ? 'primary' : 'secondary'"
              size="sm"
              class="transition-all hover:scale-105"
              @click="selectedComponent = 'combofield'"
            >
              ComboField
            </TorqBtn>
            <TorqBtn
              :variant="selectedComponent === 'card' ? 'primary' : 'secondary'"
              size="sm"
              class="transition-all hover:scale-105"
              @click="selectedComponent = 'card'"
            >
              Card
            </TorqBtn>
            <TorqBtn
              :variant="selectedComponent === 'alert' ? 'primary' : 'secondary'"
              size="sm"
              class="transition-all hover:scale-105"
              @click="selectedComponent = 'alert'"
            >
              Alert
            </TorqBtn>
            <TorqBtn
              :variant="selectedComponent === 'checkbox' ? 'primary' : 'secondary'"
              size="sm"
              class="transition-all hover:scale-105"
              @click="selectedComponent = 'checkbox'"
            >
              Checkbox
            </TorqBtn>
            <TorqBtn
              :variant="selectedComponent === 'dialog' ? 'primary' : 'secondary'"
              size="sm"
              class="transition-all hover:scale-105"
              @click="selectedComponent = 'dialog'"
            >
              Dialog
            </TorqBtn>
            <TorqBtn
              :variant="selectedComponent === 'datefield' ? 'primary' : 'secondary'"
              size="sm"
              class="transition-all hover:scale-105"
              @click="selectedComponent = 'datefield'"
            >
              DateField
            </TorqBtn>
            <TorqBtn
              :variant="selectedComponent === 'moneyfield' ? 'primary' : 'secondary'"
              size="sm"
              class="transition-all hover:scale-105"
              @click="selectedComponent = 'moneyfield'"
            >
              MoneyField
            </TorqBtn>
            <TorqBtn
              :variant="selectedComponent === 'avatar' ? 'primary' : 'secondary'"
              size="sm"
              class="transition-all hover:scale-105"
              @click="selectedComponent = 'avatar'"
            >
              Avatar
            </TorqBtn>
            <TorqBtn
              :variant="selectedComponent === 'breadcrumb' ? 'primary' : 'secondary'"
              size="sm"
              class="transition-all hover:scale-105"
              @click="selectedComponent = 'breadcrumb'"
            >
              Breadcrumb
            </TorqBtn>
            <TorqBtn
              :variant="selectedComponent === 'datatable' ? 'primary' : 'secondary'"
              size="sm"
              class="transition-all hover:scale-105"
              @click="selectedComponent = 'datatable'"
            >
              DataTable
            </TorqBtn>
            <TorqBtn
              :variant="selectedComponent === 'treeview' ? 'primary' : 'secondary'"
              size="sm"
              class="transition-all hover:scale-105"
              @click="selectedComponent = 'treeview'"
            >
              TreeView
            </TorqBtn>
            <TorqBtn
              :variant="selectedComponent === 'chip' ? 'primary' : 'secondary'"
              size="sm"
              class="transition-all hover:scale-105"
              @click="selectedComponent = 'chip'"
            >
              Chip
            </TorqBtn>
            <TorqBtn
              :variant="selectedComponent === 'contextmenu' ? 'primary' : 'secondary'"
              size="sm"
              class="transition-all hover:scale-105"
              @click="selectedComponent = 'contextmenu'"
            >
              ContextMenu
            </TorqBtn>
            <TorqBtn
              :variant="selectedComponent === 'switch' ? 'primary' : 'secondary'"
              size="sm"
              class="transition-all hover:scale-105"
              @click="selectedComponent = 'switch'"
            >
              Switch
            </TorqBtn>
            <TorqBtn
              :variant="selectedComponent === 'slider' ? 'primary' : 'secondary'"
              size="sm"
              class="transition-all hover:scale-105"
              @click="selectedComponent = 'slider'"
            >
              Slider
            </TorqBtn>
            <TorqBtn
              :variant="selectedComponent === 'tabs' ? 'primary' : 'secondary'"
              size="sm"
              class="transition-all hover:scale-105"
              @click="selectedComponent = 'tabs'"
            >
              Tabs
            </TorqBtn>
            <TorqBtn
              :variant="selectedComponent === 'toolbar' ? 'primary' : 'secondary'"
              size="sm"
              class="transition-all hover:scale-105"
              @click="selectedComponent = 'toolbar'"
            >
              Toolbar
            </TorqBtn>
            <TorqBtn
              :variant="selectedComponent === 'icon' ? 'primary' : 'secondary'"
              size="sm"
              class="transition-all hover:scale-105"
              @click="selectedComponent = 'icon'"
            >
              Icon
            </TorqBtn>
          </div>
        </TorqCard>

        <!-- Button Detail -->
        <div v-if="selectedComponent === 'button'">
          <TorqCard
            title="Componente Botão"
            subtitle="Botão interativo com múltiplas variantes, tamanhos e estados"
            padding="lg"
            class="shadow-xl"
          >
            <div class="space-y-12">
              <!-- Variantes -->
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Variantes
                </h3>
                <div class="space-y-8">
                  <div class="rounded-2xl bg-primary-50 dark:bg-primary-900/20 p-8 shadow-inner">
                    <div class="flex flex-wrap gap-3 mb-4">
                      <TorqBtn variant="primary">Primary</TorqBtn>
                      <TorqBtn variant="primary" :loading="true">Loading</TorqBtn>
                      <TorqBtn variant="primary" :disabled="true">Disabled</TorqBtn>
                    </div>
                    <p class="text-sm font-semibold text-fg">
                      Para ações principais e chamadas de ação (CTAs)
                    </p>
                  </div>

                  <div class="rounded-2xl bg-gray-50 dark:bg-gray-800/30 p-8 shadow-inner">
                    <div class="flex flex-wrap gap-3 mb-4">
                      <TorqBtn variant="secondary">Secundário</TorqBtn>
                      <TorqBtn variant="secondary" :loading="true">Carregando</TorqBtn>
                      <TorqBtn variant="secondary" :disabled="true">Desabilitado</TorqBtn>
                    </div>
                    <p class="text-sm font-semibold text-fg">
                      Para ações secundárias e alternativas
                    </p>
                  </div>

                  <div class="rounded-2xl bg-brand-50 dark:bg-brand-900/20 p-8 shadow-inner">
                    <div class="flex flex-wrap gap-3 mb-4">
                      <TorqBtn variant="ghost">Ghost</TorqBtn>
                      <TorqBtn variant="ghost" :loading="true">Carregando</TorqBtn>
                      <TorqBtn variant="ghost" :disabled="true">Desabilitado</TorqBtn>
                    </div>
                    <p class="text-sm font-semibold text-fg">
                      Para ações sutis sem fundo destacado
                    </p>
                  </div>

                  <div class="rounded-2xl bg-success-50 dark:bg-success-900/20 p-8 shadow-inner">
                    <div class="grid grid-cols-2 gap-3 mb-4">
                      <TorqBtn variant="success">Sucesso</TorqBtn>
                      <TorqBtn variant="warning">Atenção</TorqBtn>
                      <TorqBtn variant="danger">Perigo</TorqBtn>
                      <TorqBtn variant="info">Info</TorqBtn>
                    </div>
                    <p class="text-sm font-semibold text-fg">
                      Para ações específicas de status e feedback
                    </p>
                  </div>
                </div>
              </div>

              <!-- Tamanhos -->
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Tamanhos
                </h3>
                <div class="space-y-6">
                  <div class="rounded-xl bg-gray-50 dark:bg-gray-800/30 p-6">
                    <div class="flex flex-wrap gap-3 items-center">
                      <TorqBtn size="sm">Pequeno</TorqBtn>
                      <TorqBtn size="md">Médio</TorqBtn>
                      <TorqBtn size="lg">Grande</TorqBtn>
                    </div>
                    <p class="text-xs text-fg-secondary mt-3">
                      Pequeno (sm): 44px | Médio (md): 48px | Grande (lg): 56px
                    </p>
                  </div>

                  <div class="rounded-xl bg-gray-50 dark:bg-gray-800/30 p-6">
                    <div class="flex flex-wrap gap-3 items-center">
                      <TorqBtn variant="primary" size="sm">Primary Small</TorqBtn>
                      <TorqBtn variant="primary" size="md">Primary Medium</TorqBtn>
                      <TorqBtn variant="primary" size="lg">Primary Large</TorqBtn>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Block -->
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Modo Block
                </h3>
                <div class="space-y-3">
                  <TorqBtn block>Botão Block</TorqBtn>
                  <TorqBtn variant="primary" block>Block Principal</TorqBtn>
                  <TorqBtn variant="secondary" block>Block Secundário</TorqBtn>
                </div>
                <p class="text-sm text-fg-secondary mt-3">
                  O botão ocupa 100% da largura disponível
                </p>
              </div>

              <!-- Com Ícones (Slots) -->
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Com Ícones
                </h3>
                <div class="space-y-6">
                  <div class="rounded-xl bg-gray-50 dark:bg-gray-800/30 p-6">
                    <div class="flex flex-wrap gap-3 items-center">
                      <TorqBtn variant="primary">
                        <template #prepend>
                          <TorqIcon icon="mdi:plus" :size="18" />
                        </template>
                        Adicionar
                      </TorqBtn>
                      <TorqBtn variant="secondary">
                        <template #prepend>
                          <TorqIcon icon="mdi:download" :size="18" />
                        </template>
                        Download
                      </TorqBtn>
                      <TorqBtn variant="success">
                        <template #prepend>
                          <TorqIcon icon="mdi:check-circle" :size="18" />
                        </template>
                        Confirmar
                      </TorqBtn>
                    </div>
                  </div>

                  <div class="rounded-xl bg-gray-50 dark:bg-gray-800/30 p-6">
                    <div class="flex flex-wrap gap-3 items-center">
                      <TorqBtn variant="primary">
                        Salvar
                        <template #append>
                          <TorqIcon icon="mdi:content-save" :size="18" />
                        </template>
                      </TorqBtn>
                      <TorqBtn variant="secondary">
                        Enviar
                        <template #append>
                          <TorqIcon icon="mdi:send" :size="18" />
                        </template>
                      </TorqBtn>
                      <TorqBtn variant="danger">
                        Deletar
                        <template #append>
                          <TorqIcon icon="mdi:delete" :size="18" />
                        </template>
                      </TorqBtn>
                    </div>
                  </div>

                  <div class="rounded-xl bg-gray-50 dark:bg-gray-800/30 p-6">
                    <div class="flex flex-wrap gap-3 items-center">
                      <TorqBtn variant="ghost">
                        <template #prepend>
                          <TorqIcon icon="mdi:magnify" :size="18" />
                        </template>
                        Buscar
                        <template #append>
                          <TorqIcon icon="mdi:filter" :size="18" />
                        </template>
                      </TorqBtn>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Tipos de Botão -->
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Tipos de Botão HTML
                </h3>
                <div class="space-y-3">
                  <div class="rounded-xl bg-gray-50 dark:bg-gray-800/30 p-6">
                    <div class="flex flex-wrap gap-3 items-center mb-3">
                      <TorqBtn type="button">Tipo Button</TorqBtn>
                      <TorqBtn type="submit" variant="primary">Tipo Submit</TorqBtn>
                      <TorqBtn type="reset" variant="secondary">Tipo Reset</TorqBtn>
                    </div>
                    <p class="text-sm text-fg-secondary">
                      Use
                      <code class="px-1.5 py-0.5 bg-gray-200 dark:bg-gray-700 rounded"
                        >type="submit"</code
                      >
                      em formulários e
                      <code class="px-1.5 py-0.5 bg-gray-200 dark:bg-gray-700 rounded"
                        >type="reset"</code
                      >
                      para limpar campos
                    </p>
                  </div>
                </div>
              </div>

              <!-- Estados Combinados -->
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Combinações e Estados
                </h3>
                <div class="space-y-6">
                  <div class="rounded-xl bg-gray-50 dark:bg-gray-800/30 p-6">
                    <div class="flex flex-wrap gap-3 items-center">
                      <TorqBtn variant="primary" size="lg">
                        <template #prepend>
                          <TorqIcon icon="mdi:plus" :size="20" />
                        </template>
                        Grande com Ícone
                      </TorqBtn>
                      <TorqBtn variant="primary" size="sm" :loading="true">
                        Pequeno Loading
                      </TorqBtn>
                      <TorqBtn variant="danger" block>
                        <template #prepend>
                          <TorqIcon icon="mdi:delete" :size="18" />
                        </template>
                        Deletar Item
                      </TorqBtn>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TorqCard>

          <TorqCard title="Código de Uso" padding="lg" class="shadow-xl">
            <div class="space-y-8">
              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Básico</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-primary-50 dark:bg-primary-900/20 p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary"
                    >&lt;TorqBtn&gt;Clique aqui&lt;/TorqBtn&gt;</code
                  >
                </div>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Com Variante</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-primary-50 dark:bg-primary-900/20 p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary"
                    >&lt;TorqBtn variant="primary"&gt;Ação Principal&lt;/TorqBtn&gt;</code
                  >
                </div>
                <p class="text-xs text-fg-secondary mt-2">
                  Variantes disponíveis: primary, secondary, ghost, success, warning, danger, info
                </p>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Com Tamanho</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-primary-50 dark:bg-primary-900/20 p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary"
                    >&lt;TorqBtn size="lg"&gt;Botão Grande&lt;/TorqBtn&gt;</code
                  >
                </div>
                <p class="text-xs text-fg-secondary mt-2">Tamanhos disponíveis: sm, md, lg</p>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Com Estado de Loading</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-primary-50 dark:bg-primary-900/20 p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary"
                    >&lt;TorqBtn :loading="true"&gt;Carregando...&lt;/TorqBtn&gt;</code
                  >
                </div>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Com Ícone (Prepend)</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-primary-50 dark:bg-primary-900/20 p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary whitespace-pre"
                    >&lt;TorqBtn variant="primary"&gt; &lt;template #prepend&gt; &lt;TorqIcon
                    icon="mdi:plus" :size="18" /&gt; &lt;/template&gt; Adicionar
                    &lt;/TorqBtn&gt;</code
                  >
                </div>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Com Ícone (Append)</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-primary-50 dark:bg-primary-900/20 p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary whitespace-pre"
                    >&lt;TorqBtn variant="primary"&gt; Salvar &lt;template #append&gt; &lt;TorqIcon
                    icon="mdi:content-save" :size="18" /&gt; &lt;/template&gt;
                    &lt;/TorqBtn&gt;</code
                  >
                </div>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Modo Block</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-primary-50 dark:bg-primary-900/20 p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary"
                    >&lt;TorqBtn block&gt;Botão de Largura Total&lt;/TorqBtn&gt;</code
                  >
                </div>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Tipo Submit</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-primary-50 dark:bg-primary-900/20 p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary"
                    >&lt;TorqBtn type="submit" variant="primary"&gt;Enviar&lt;/TorqBtn&gt;</code
                  >
                </div>
              </div>
            </div>
          </TorqCard>
        </div>

        <!-- Input Detail -->
        <div v-else-if="selectedComponent === 'input'">
          <TorqCard
            title="Componente Input"
            subtitle="Campo de entrada de texto básico com validação e estados"
            padding="lg"
            class="shadow-xl"
          >
            <div class="space-y-12">
              <!-- Tipos de Input -->
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Tipos de Input
                </h3>
                <div class="space-y-6">
                  <div class="rounded-xl bg-gray-50 dark:bg-gray-800/30 p-6">
                    <div class="space-y-4">
                      <TorqInput v-model="name" type="text" placeholder="Digite seu nome" />
                      <TorqInput v-model="email" type="email" placeholder="Digite seu email" />
                      <TorqInput type="password" placeholder="Digite sua senha" />
                      <TorqInput type="number" placeholder="Digite um número" />
                      <TorqInput type="tel" placeholder="Digite seu telefone" />
                      <TorqInput type="url" placeholder="Digite uma URL" />
                      <TorqInput type="search" placeholder="Buscar..." />
                    </div>
                  </div>
                </div>
              </div>

              <!-- Tamanhos -->
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Tamanhos
                </h3>
                <div class="space-y-6">
                  <div class="rounded-xl bg-gray-50 dark:bg-gray-800/30 p-6">
                    <div class="space-y-4">
                      <TorqInput size="sm" placeholder="Pequeno (sm)" />
                      <TorqInput size="md" placeholder="Médio (md)" />
                      <TorqInput size="lg" placeholder="Grande (lg)" />
                    </div>
                    <p class="text-xs text-fg-secondary mt-3">
                      Pequeno: 32px | Médio: 40px | Grande: 48px
                    </p>
                  </div>
                </div>
              </div>

              <!-- Variantes e Estados -->
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Variantes e Estados
                </h3>
                <div class="space-y-6">
                  <div class="rounded-xl bg-gray-50 dark:bg-gray-800/30 p-6">
                    <div class="space-y-4">
                      <TorqInput variant="default" placeholder="Estado padrão" />
                      <TorqInput variant="success" placeholder="Estado de sucesso" />
                      <TorqInput variant="warning" placeholder="Estado de aviso" />
                      <TorqInput variant="error" placeholder="Estado de erro" />
                    </div>
                  </div>

                  <div class="rounded-xl bg-gray-50 dark:bg-gray-800/30 p-6">
                    <div class="space-y-4">
                      <TorqInput placeholder="Campo habilitado" />
                      <TorqInput :disabled="true" placeholder="Campo desabilitado" />
                      <TorqInput :readonly="true" value="Campo somente leitura" />
                      <TorqInput :required="true" placeholder="Campo obrigatório *" />
                    </div>
                  </div>
                </div>
              </div>

              <!-- Com Validação -->
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Com Validação
                </h3>
                <div class="space-y-6">
                  <div class="rounded-xl bg-gray-50 dark:bg-gray-800/30 p-6">
                    <div class="space-y-4">
                      <TorqInput
                        type="email"
                        placeholder="email@exemplo.com"
                        :validate-on-blur="true"
                      />
                      <TorqInput
                        type="url"
                        placeholder="https://exemplo.com"
                        :validate-on-blur="true"
                      />
                      <TorqInput type="number" placeholder="Número" :min="0" :max="100" />
                    </div>
                    <p class="text-xs text-fg-secondary mt-3">
                      Validação ocorre ao perder o foco (blur) ou durante a digitação
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </TorqCard>

          <TorqCard title="Código de Uso" padding="lg" class="shadow-xl">
            <div class="space-y-8">
              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Básico</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-primary-50 dark:bg-primary-900/20 p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary"
                    >&lt;TorqInput v-model="valor" placeholder="Digite aqui" /&gt;</code
                  >
                </div>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Com Tipo</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-primary-50 dark:bg-primary-900/20 p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary"
                    >&lt;TorqInput type="email" v-model="email" placeholder="email@exemplo.com"
                    /&gt;</code
                  >
                </div>
                <p class="text-xs text-fg-secondary mt-2">
                  Tipos disponíveis: text, email, password, number, tel, url, search, etc.
                </p>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Com Tamanho</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-primary-50 dark:bg-primary-900/20 p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary"
                    >&lt;TorqInput size="lg" v-model="valor" placeholder="Grande" /&gt;</code
                  >
                </div>
                <p class="text-xs text-fg-secondary mt-2">Tamanhos disponíveis: sm, md, lg</p>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Com Variante</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-primary-50 dark:bg-primary-900/20 p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary"
                    >&lt;TorqInput variant="success" v-model="valor" placeholder="Sucesso"
                    /&gt;</code
                  >
                </div>
                <p class="text-xs text-fg-secondary mt-2">
                  Variantes disponíveis: default, success, warning, error
                </p>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Estados</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-primary-50 dark:bg-primary-900/20 p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary whitespace-pre"
                    >&lt;TorqInput :disabled="true" placeholder="Desabilitado" /&gt; &lt;TorqInput
                    :readonly="true" value="Somente leitura" /&gt; &lt;TorqInput :required="true"
                    placeholder="Obrigatório" /&gt;</code
                  >
                </div>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Com Validação</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-primary-50 dark:bg-primary-900/20 p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary whitespace-pre"
                    >&lt;TorqInput type="email" v-model="email" :validate-on-blur="true"
                    placeholder="email@exemplo.com" /&gt;</code
                  >
                </div>
              </div>
            </div>
          </TorqCard>
        </div>

        <!-- TextField Detail -->
        <div v-else-if="selectedComponent === 'textfield'">
          <TorqCard
            title="Componente TextField"
            subtitle="Campo de texto avançado com formatação e validação"
            padding="lg"
            class="shadow-xl"
          >
            <div class="space-y-12">
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Exemplos Básicos
                </h3>
                <div class="space-y-5">
                  <TorqTextField label="Nome" hint="Digite seu nome" :habilitado="true" />
                  <TorqTextField
                    label="CPF"
                    hint="Digite o CPF"
                    cpf
                    :habilitado="true"
                    :clearable="true"
                  />
                  <TorqTextField
                    label="Telefone"
                    hint="Digite o telefone"
                    :habilitado="true"
                    :clearable="true"
                  />
                </div>
              </div>

              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Estados
                </h3>
                <div class="space-y-5">
                  <TorqTextField label="Campo Normal" hint="Campo habilitado" :habilitado="true" />
                  <TorqTextField
                    label="Campo Desabilitado"
                    hint="Campo desabilitado"
                    :habilitado="false"
                  />
                  <TorqTextField
                    label="Campo Obrigatório"
                    hint="Campo obrigatório"
                    :obrigatorio="true"
                    :habilitado="true"
                  />
                </div>
              </div>

              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Com Clear
                </h3>
                <div class="space-y-5">
                  <TorqTextField
                    label="Campo com Limpar"
                    hint="Use o botão para limpar"
                    :habilitado="true"
                    :clearable="true"
                  />
                </div>
              </div>
            </div>
          </TorqCard>

          <TorqCard title="Código de Uso" padding="lg" class="shadow-xl">
            <div class="space-y-8">
              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Básico</h4>
                <div class="rounded-2xl border-2 border-primary-200 bg-primary-50 p-6 shadow-inner">
                  <code class="text-sm text-fg-secondary"
                    >&lt;TorqTextField label="Nome" :habilitado="true" /&gt;</code
                  >
                </div>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Com CPF</h4>
                <div class="rounded-2xl border-2 border-primary-200 bg-primary-50 p-6 shadow-inner">
                  <code class="text-sm text-fg-secondary"
                    >&lt;TorqTextField label="CPF" cpf :habilitado="true" :clearable="true"
                    /&gt;</code
                  >
                </div>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Com Validação</h4>
                <div class="rounded-2xl border-2 border-primary-200 bg-primary-50 p-6 shadow-inner">
                  <code class="text-sm text-fg-secondary"
                    >&lt;TorqTextField label="Email" type="email" :obrigatorio="true"
                    :habilitado="true" /&gt;</code
                  >
                </div>
              </div>
            </div>
          </TorqCard>
        </div>

        <!-- ComboField Detail -->
        <div v-else-if="selectedComponent === 'combofield'">
          <TorqCard
            title="Componente ComboField"
            subtitle="Combobox/Autocomplete com dados locais e remotos"
            padding="lg"
            class="shadow-xl"
          >
            <div class="space-y-12">
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Exemplos Básicos
                </h3>
                <div class="space-y-5">
                  <TorqComboField
                    v-model="selectedCity"
                    label="Cidade"
                    hint="Selecione uma cidade"
                    :itens="cities"
                    item-text="nome"
                    item-value="id"
                    :habilitado="true"
                    :clearable="true"
                  />
                </div>
              </div>

              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Estados
                </h3>
                <div class="space-y-5">
                  <TorqComboField
                    label="Cidade (Habilitado)"
                    hint="Campo habilitado"
                    :itens="cities"
                    item-text="nome"
                    :habilitado="true"
                  />
                  <TorqComboField
                    label="Cidade (Desabilitado)"
                    hint="Campo desabilitado"
                    :itens="cities"
                    item-text="nome"
                    :habilitado="false"
                  />
                  <TorqComboField
                    label="Cidade (Obrigatório)"
                    hint="Campo obrigatório"
                    :itens="cities"
                    item-text="nome"
                    :obrigatorio="true"
                    :habilitado="true"
                  />
                </div>
              </div>

              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Com Clear
                </h3>
                <div class="space-y-5">
                  <TorqComboField
                    label="Cidade com Limpar"
                    hint="Use o botão para limpar"
                    :itens="cities"
                    item-text="nome"
                    :habilitado="true"
                    :clearable="true"
                  />
                </div>
              </div>
            </div>
          </TorqCard>

          <TorqCard title="Código de Uso" padding="lg" class="shadow-xl">
            <div class="space-y-8">
              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Básico</h4>
                <div class="rounded-2xl border-2 border-primary-200 bg-primary-50 p-6 shadow-inner">
                  <code class="text-sm text-fg-secondary"
                    >&lt;TorqComboField label="Cidade" :itens="cities" itemText="nome"
                    :habilitado="true" /&gt;</code
                  >
                </div>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Com Clear</h4>
                <div class="rounded-2xl border-2 border-primary-200 bg-primary-50 p-6 shadow-inner">
                  <code class="text-sm text-fg-secondary"
                    >&lt;TorqComboField label="Cidade" :itens="cities" itemText="nome"
                    :habilitado="true" :clearable="true" /&gt;</code
                  >
                </div>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Com Dados Remotos</h4>
                <div class="rounded-2xl border-2 border-primary-200 bg-primary-50 p-6 shadow-inner">
                  <code class="text-sm text-fg-secondary"
                    >&lt;TorqComboField remoteUrl="https://api.example.com/cities" itemText="nome"
                    :habilitado="true" /&gt;</code
                  >
                </div>
              </div>
            </div>
          </TorqCard>
        </div>

        <!-- Checkbox Detail -->
        <div v-else-if="selectedComponent === 'checkbox'">
          <TorqCard
            title="Componente Checkbox"
            subtitle="Caixa de seleção com suporte a estados indeterminados"
            padding="lg"
            class="shadow-xl"
          >
            <div class="space-y-12">
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Estados
                </h3>
                <div class="space-y-6">
                  <TorqCheckbox label="Checkbox Normal" />
                  <TorqCheckbox v-model="checkboxValue" label="Checkbox Marcado" />
                  <TorqCheckbox label="Checkbox Desabilitado" :disabled="true" />
                  <TorqCheckbox label="Checkbox Indeterminado" :indeterminate="true" />
                  <TorqCheckbox label="Checkbox Obrigatório" :required="true" />
                </div>
              </div>
            </div>
          </TorqCard>
        </div>

        <!-- Dialog Detail -->
        <div v-else-if="selectedComponent === 'dialog'">
          <TorqCard
            title="Componente Dialog"
            subtitle="Modal/Dialog para confirmações e informações"
            padding="lg"
            class="shadow-xl"
          >
            <div class="space-y-6">
              <div>
                <h3 class="mb-4 text-xl font-bold text-fg">Dialog Simples</h3>
                <TorqBtn variant="primary" @click="showDialog = true">Abrir Dialog</TorqBtn>
                <TorqDialog
                  v-model="showDialog"
                  titulo="Confirmação"
                  texto-ok="Confirmar"
                  html="<p>Esta é uma mensagem de confirmação. Deseja continuar?</p>"
                />
              </div>
            </div>
          </TorqCard>
        </div>

        <!-- DateField Detail -->
        <div v-else-if="selectedComponent === 'datefield'">
          <TorqCard
            title="Componente DateField"
            subtitle="Campo de data com seletor visual"
            padding="lg"
            class="shadow-xl"
          >
            <div class="space-y-6">
              <TorqDateField
                v-model="dateValue"
                label="Data"
                :habilitado="true"
                :clearable="true"
              />
              <TorqDateField label="Data Obrigatória" :habilitado="true" :obrigatorio="true" />
              <TorqDateField label="Data Desabilitada" :habilitado="false" />
            </div>
          </TorqCard>
        </div>

        <!-- MoneyField Detail -->
        <div v-else-if="selectedComponent === 'moneyfield'">
          <TorqCard
            title="Componente MoneyField"
            subtitle="Campo de entrada para valores monetários"
            padding="lg"
            class="shadow-xl"
          >
            <div class="space-y-6">
              <TorqMoneyField
                v-model="moneyValue"
                label="Valor"
                :habilitado="true"
                :clearable="true"
              />
              <TorqMoneyField label="Valor Obrigatório" :habilitado="true" :obrigatorio="true" />
            </div>
          </TorqCard>
        </div>

        <!-- Avatar Detail -->
        <div v-else-if="selectedComponent === 'avatar'">
          <TorqCard
            title="Componente Avatar"
            subtitle="Representação visual de usuário"
            padding="lg"
            class="shadow-xl"
          >
            <div class="space-y-8">
              <div>
                <h3 class="mb-4 text-xl font-bold text-fg">Tamanhos</h3>
                <div class="flex gap-4 items-center">
                  <TorqAvatar initials="JS" size="sm" />
                  <TorqAvatar initials="MS" size="md" />
                  <TorqAvatar initials="PC" size="lg" />
                  <TorqAvatar initials="AS" size="xl" />
                </div>
              </div>
              <div>
                <h3 class="mb-4 text-xl font-bold text-fg">Com Imagem</h3>
                <div class="flex gap-4 items-center">
                  <TorqAvatar
                    src="https://i.pravatar.cc/150?img=12"
                    alt="Avatar com imagem"
                    size="lg"
                  />
                </div>
              </div>
            </div>
          </TorqCard>
        </div>

        <!-- Breadcrumb Detail -->
        <div v-else-if="selectedComponent === 'breadcrumb'">
          <TorqCard
            title="Componente Breadcrumb"
            subtitle="Navegação hierárquica"
            padding="lg"
            class="shadow-xl"
          >
            <div class="space-y-6">
              <TorqBreadcrumb
                :items="[
                  { label: 'Home', to: '/' },
                  { label: 'Componentes', to: '/components' },
                  { label: 'Breadcrumb', to: null },
                ]"
              />
            </div>
          </TorqCard>
        </div>

        <!-- DataTable Detail -->
        <div v-else-if="selectedComponent === 'datatable'">
          <TorqCard
            title="Componente DataTable"
            subtitle="Tabela de dados avançada com ordenação, busca, paginação e edição inline"
            padding="lg"
            class="shadow-xl"
          >
            <div class="space-y-12">
              <!-- Tabela Básica -->
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Tabela Básica
                </h3>
                <TorqDataTable
                  :data="tableData"
                  :columns="tableColumns"
                  :height="400"
                  :items-per-page="5"
                />
              </div>

              <!-- Tabela com Seleção -->
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Com Seleção de Linhas
                </h3>
                <div class="mb-4">
                  <TorqChip
                    v-if="selectedRows.length > 0"
                    :label="`${selectedRows.length} linha(s) selecionada(s)`"
                    variant="primary"
                  />
                </div>
                <TorqDataTable
                  :data="tableData"
                  :columns="tableColumns"
                  :height="300"
                  :selectable="true"
                  :items-per-page="5"
                  @select="handleTableSelect"
                />
              </div>

              <!-- Tabela com Edição Inline -->
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Edição Inline
                </h3>
                <p class="mb-4 text-sm text-fg-secondary">
                  Dê duplo clique em uma célula para editar (funcionalidade em desenvolvimento)
                </p>
                <TorqDataTable
                  :data="tableData.slice(0, 5)"
                  :columns="editableColumns"
                  :height="300"
                  :items-per-page="10"
                  @edit="handleTableEdit"
                />
              </div>

              <!-- Tabela com Loading -->
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Estado de Carregamento
                </h3>
                <div class="mb-4">
                  <TorqBtn variant="secondary" size="sm" @click="toggleTableLoading">
                    {{ isTableLoading ? "Parar" : "Simular" }} Carregamento
                  </TorqBtn>
                </div>
                <TorqDataTable
                  :data="tableData"
                  :columns="tableColumns"
                  :height="300"
                  :loading="isTableLoading"
                  :items-per-page="5"
                />
              </div>

              <!-- Tabela Sem Ferramentas -->
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Sem Barra de Ferramentas
                </h3>
                <TorqDataTable
                  :data="tableData.slice(0, 5)"
                  :columns="tableColumns"
                  :height="300"
                  :hide-toolbar="true"
                  :hide-footer="true"
                  :items-per-page="10"
                />
              </div>

              <!-- Recursos -->
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Recursos Disponíveis
                </h3>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <TorqCard class="bg-primary-50/50 dark:bg-primary-900/20">
                    <h4 class="font-semibold text-fg mb-2">Ordenação</h4>
                    <p class="text-sm text-fg-secondary">
                      Clique nos cabeçalhos das colunas para ordenar (ascendente/descendente)
                    </p>
                  </TorqCard>
                  <TorqCard class="bg-success-50/50 dark:bg-success-900/20">
                    <h4 class="font-semibold text-fg mb-2">Busca</h4>
                    <p class="text-sm text-fg-secondary">
                      Use a barra de busca para filtrar dados em tempo real
                    </p>
                  </TorqCard>
                  <TorqCard class="bg-warning-50/50 dark:bg-warning-900/20">
                    <h4 class="font-semibold text-fg mb-2">Paginação</h4>
                    <p class="text-sm text-fg-secondary">
                      Controle de itens por página e navegação entre páginas
                    </p>
                  </TorqCard>
                  <TorqCard class="bg-primary-50/50 dark:bg-primary-900/20">
                    <h4 class="font-semibold text-fg mb-2">Seleção</h4>
                    <p class="text-sm text-fg-secondary">
                      Seleção múltipla de linhas com checkbox individual e seleção total
                    </p>
                  </TorqCard>
                  <TorqCard class="bg-success-50/50 dark:bg-success-900/20">
                    <h4 class="font-semibold text-fg mb-2">Edição Inline</h4>
                    <p class="text-sm text-fg-secondary">
                      Edite células diretamente com duplo clique (quando habilitado)
                    </p>
                  </TorqCard>
                  <TorqCard class="bg-warning-50/50 dark:bg-warning-900/20">
                    <h4 class="font-semibold text-fg mb-2">Virtualização</h4>
                    <p class="text-sm text-fg-secondary">
                      Renderização otimizada para grandes volumes de dados
                    </p>
                  </TorqCard>
                </div>
              </div>
            </div>
          </TorqCard>
        </div>

        <!-- TreeView Detail -->
        <div v-else-if="selectedComponent === 'treeview'">
          <TorqCard
            title="Componente TreeView"
            subtitle="Árvore hierárquica expansível"
            padding="lg"
            class="shadow-xl"
          >
            <div class="space-y-6">
              <TorqTreeView
                :items="[
                  {
                    id: 1,
                    name: 'Documentos',
                    children: [
                      { id: 2, name: 'Arquivo1.pdf' },
                      { id: 3, name: 'Arquivo2.doc' },
                    ],
                  },
                  {
                    id: 4,
                    name: 'Imagens',
                    children: [
                      { id: 5, name: 'Foto1.jpg' },
                      { id: 6, name: 'Foto2.png' },
                    ],
                  },
                ]"
                item-key="id"
                item-text="name"
                item-children="children"
              />
            </div>
          </TorqCard>
        </div>

        <!-- Chip Detail -->
        <div v-else-if="selectedComponent === 'chip'">
          <TorqCard
            title="Componente Chip"
            subtitle="Chip interativo para tags, filtros e categorias"
            padding="lg"
            class="shadow-xl"
          >
            <div class="space-y-12">
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Variantes
                </h3>
                <div class="space-y-8">
                  <div class="rounded-2xl bg-gray-50 p-8 shadow-inner">
                    <div class="flex flex-wrap gap-3 mb-4">
                      <TorqChip label="Default" variant="default" />
                      <TorqChip label="Primary" variant="primary" />
                      <TorqChip label="Success" variant="success" />
                      <TorqChip label="Warning" variant="warning" />
                      <TorqChip label="Danger" variant="danger" />
                      <TorqChip label="Info" variant="info" />
                    </div>
                    <p class="text-sm font-semibold text-fg">Variantes de cores</p>
                  </div>

                  <div class="rounded-2xl bg-primary-50 p-8 shadow-inner">
                    <div class="flex flex-wrap gap-3 mb-4">
                      <TorqChip label="Ativo" variant="primary" :active="true" />
                      <TorqChip label="Normal" variant="success" :active="false" />
                    </div>
                    <p class="text-sm font-semibold text-fg">Estado ativo vs normal</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Tamanhos
                </h3>
                <div class="flex flex-wrap items-center gap-3">
                  <TorqChip label="Pequeno" size="sm" />
                  <TorqChip label="Médio" size="md" />
                  <TorqChip label="Grande" size="lg" />
                </div>
              </div>

              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Funcionalidades
                </h3>
                <div class="space-y-6">
                  <div class="rounded-2xl bg-success-50 p-8 shadow-inner">
                    <div class="flex flex-wrap gap-3 mb-4">
                      <TorqChip label="Closable" :closable="true" variant="primary" />
                      <TorqChip label="Clickable" :clickable="true" variant="success" />
                      <TorqChip label="Com Badge" variant="info" badge="5" />
                    </div>
                    <p class="text-sm font-semibold text-fg">Chips com funcionalidades especiais</p>
                  </div>

                  <div class="rounded-2xl bg-danger-50 p-8 shadow-inner">
                    <div class="flex flex-wrap gap-3 mb-4">
                      <TorqChip label="Desabilitado" variant="primary" :disabled="true" />
                      <TorqChip label="Não Clickable" :clickable="false" variant="default" />
                    </div>
                    <p class="text-sm font-semibold text-fg">Estados desabilitados</p>
                  </div>
                </div>
              </div>
            </div>
          </TorqCard>

          <TorqCard title="Código de Uso" padding="lg" class="shadow-xl">
            <div class="space-y-8">
              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Básico</h4>
                <div class="rounded-2xl border-2 border-primary-200 bg-primary-50 p-6 shadow-inner">
                  <code class="text-sm text-fg-secondary">&lt;TorqChip label="Tag" /&gt;</code>
                </div>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Com Variante</h4>
                <div class="rounded-2xl border-2 border-primary-200 bg-primary-50 p-6 shadow-inner">
                  <code class="text-sm text-fg-secondary"
                    >&lt;TorqChip label="Primary" variant="primary" /&gt;</code
                  >
                </div>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Com Funcionalidades</h4>
                <div class="rounded-2xl border-2 border-primary-200 bg-primary-50 p-6 shadow-inner">
                  <code class="text-sm text-fg-secondary"
                    >&lt;TorqChip label="Closable" :closable="true" variant="primary" /&gt;</code
                  >
                </div>
              </div>
            </div>
          </TorqCard>
        </div>

        <!-- ContextMenu Detail -->
        <div v-else-if="selectedComponent === 'contextmenu'">
          <TorqCard
            title="Componente ContextMenu"
            subtitle="Menu de contexto com navegação por teclado"
            padding="lg"
            class="shadow-xl"
          >
            <div class="space-y-12">
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Demonstração Interativa
                </h3>
                <div class="space-y-8">
                  <div class="rounded-2xl bg-gray-50 p-8 shadow-inner">
                    <div class="flex flex-wrap gap-4 mb-6">
                      <TorqBtn
                        variant="primary"
                        @click="
                          contextMenuVisible = true;
                          contextMenuX = 200;
                          contextMenuY = 100;
                        "
                      >
                        Clique para abrir menu
                      </TorqBtn>
                      <TorqBtn
                        variant="secondary"
                        @click="
                          contextMenuVisible = true;
                          contextMenuX = 300;
                          contextMenuY = 150;
                        "
                      >
                        Abrir em outra posição
                      </TorqBtn>
                    </div>
                    <div
                      class="rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600 bg-primary-50 dark:bg-primary-950 p-12 text-center cursor-context-menu transition-all hover:border-primary-400 dark:hover:border-primary-600"
                      @contextmenu="handleContextMenuClick"
                      @click="handleContextMenuClick"
                    >
                      <svg
                        class="mx-auto h-16 w-16 text-gray-400 dark:text-gray-600 mb-3"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="1.5"
                          d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
                        />
                      </svg>
                      <p class="text-base font-bold text-fg mb-2">
                        Clique com o botão direito aqui
                      </p>
                      <p class="text-sm text-fg-secondary">
                        Para abrir o menu de contexto na posição do clique
                      </p>
                    </div>
                  </div>

                  <div class="rounded-2xl bg-primary-50 p-8 shadow-inner">
                    <div class="space-y-4">
                      <h4 class="font-semibold text-fg mb-4">Características:</h4>
                      <ul class="space-y-2 text-sm text-fg-secondary">
                        <li class="flex items-start gap-2">
                          <span class="mt-1 text-primary-600">✓</span>
                          <span
                            >Navegação completa por teclado (Arrow Keys, Enter, Escape, Home,
                            End)</span
                          >
                        </li>
                        <li class="flex items-start gap-2">
                          <span class="mt-1 text-primary-600">✓</span>
                          <span
                            >Suporte a ícones, atalhos e estados (disabled, danger, divider)</span
                          >
                        </li>
                        <li class="flex items-start gap-2">
                          <span class="mt-1 text-primary-600">✓</span>
                          <span>Dark mode automático</span>
                        </li>
                        <li class="flex items-start gap-2">
                          <span class="mt-1 text-primary-600">✓</span>
                          <span>WCAG AA compliance</span>
                        </li>
                        <li class="flex items-start gap-2">
                          <span class="mt-1 text-primary-600">✓</span>
                          <span>Posicionamento inteligente (evita bordas da tela)</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Código de Exemplo
                </h3>
                <div class="rounded-lg bg-gray-900 p-6 font-mono text-sm text-gray-100">
                  <pre>
&lt;TorqContextMenu
  :model-value="menuVisible"
  :x="200"
  :y="100"
  :items="menuItems"
  @update:model-value="menuVisible = $event"
  @select="handleMenuSelect"
/&gt;</pre
                  >
                </div>
              </div>
            </div>
          </TorqCard>
        </div>

        <!-- Switch Detail -->
        <div v-else-if="selectedComponent === 'switch'">
          <TorqCard
            title="Componente Switch"
            subtitle="Interruptor para alternar estados binários"
            padding="lg"
            class="shadow-xl"
          >
            <div class="space-y-12">
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Demonstração Interativa
                </h3>
                <div class="space-y-8">
                  <div class="rounded-2xl bg-gray-50 p-8 shadow-inner">
                    <div class="flex flex-col gap-6">
                      <TorqSwitch v-model="switchValue" label="Switch Básico" />
                      <TorqSwitch
                        v-model="switchValue"
                        label-on="Ativado"
                        label-off="Desativado"
                        description-on="O sistema está operacional"
                        description-off="O sistema está inativo"
                      />
                      <TorqSwitch
                        v-model="switchValue"
                        label="Modo Escuro"
                        description="Alternar entre tema claro e escuro"
                        :required="true"
                      />
                    </div>
                  </div>

                  <div class="rounded-2xl bg-primary-50 p-8 shadow-inner">
                    <div class="space-y-6">
                      <h4 class="font-semibold text-fg mb-4">Estados e Variantes:</h4>
                      <div class="flex flex-col gap-4">
                        <TorqSwitch label="Normal" />
                        <TorqSwitch :loading="true" label="Carregando" />
                        <TorqSwitch :disabled="true" label="Desabilitado" />
                        <TorqSwitch size="sm" label="Tamanho Pequeno" />
                        <TorqSwitch size="md" label="Tamanho Médio" />
                        <TorqSwitch size="lg" label="Tamanho Grande" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Código de Exemplo
                </h3>
                <div class="rounded-lg bg-gray-900 p-6 font-mono text-sm text-gray-100">
                  <pre>
&lt;TorqSwitch
  v-model="switchValue"
  label="Switch Básico"
  description="Descrição do switch"
  :required="true"
/&gt;</pre
                  >
                </div>
              </div>
            </div>
          </TorqCard>
        </div>

        <!-- Slider Detail -->
        <div v-else-if="selectedComponent === 'slider'">
          <TorqCard
            title="Componente Slider"
            subtitle="Controle deslizante para seleção de valores numéricos"
            padding="lg"
            class="shadow-xl"
          >
            <div class="space-y-12">
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Demonstração Interativa
                </h3>
                <div class="space-y-8">
                  <div class="rounded-2xl bg-gray-50 p-8 shadow-inner">
                    <div class="flex flex-col gap-6 max-w-md">
                      <TorqSlider
                        v-model="sliderValue"
                        label="Volume"
                        description="Ajuste o volume do sistema"
                        :min="0"
                        :max="100"
                        :step="1"
                        :show-value="true"
                      />
                      <TorqSlider
                        label="Velocidade"
                        description="Escolha a velocidade"
                        :min="1"
                        :max="10"
                        :step="1"
                        :show-value="true"
                        :marks="[
                          { value: 1, label: '1x' },
                          { value: 5, label: '5x' },
                          { value: 10, label: '10x' },
                        ]"
                      />
                      <TorqSlider
                        label="Precisão"
                        :min="0"
                        :max="100"
                        :step="5"
                        :show-value="true"
                      />
                    </div>
                  </div>

                  <div class="rounded-2xl bg-primary-50 p-8 shadow-inner">
                    <div class="space-y-6">
                      <h4 class="font-semibold text-fg mb-4">Estados:</h4>
                      <div class="flex flex-col gap-4 max-w-md">
                        <TorqSlider label="Normal" :min="0" :max="100" />
                        <TorqSlider label="Desabilitado" :disabled="true" :min="0" :max="100" />
                        <TorqSlider
                          label="Com Marcações"
                          :min="0"
                          :max="100"
                          :step="10"
                          :marks="[
                            { value: 0, label: '0' },
                            { value: 25, label: '25' },
                            { value: 50, label: '50' },
                            { value: 75, label: '75' },
                            { value: 100, label: '100' },
                          ]"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Código de Exemplo
                </h3>
                <div class="rounded-lg bg-gray-900 p-6 font-mono text-sm text-gray-100">
                  <pre>
&lt;TorqSlider
  v-model="sliderValue"
  label="Volume"
  description="Ajuste o volume"
  :min="0"
  :max="100"
  :step="1"
  :show-value="true"
/&gt;</pre
                  >
                </div>
              </div>
            </div>
          </TorqCard>
        </div>

        <!-- Tabs Detail -->
        <div v-else-if="selectedComponent === 'tabs'">
          <TorqCard
            title="Componente Tabs"
            subtitle="Sistema de abas para gerenciar múltiplas entidades"
            padding="lg"
            class="shadow-xl"
          >
            <div class="space-y-12">
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Demonstração Interativa
                </h3>
                <div class="space-y-8">
                  <div class="rounded-2xl bg-gray-50 p-8 shadow-inner">
                    <TorqTabs
                      v-model="activeTab"
                      :tabs="tabsItems"
                      variant="tabs"
                      @tab-close="handleTabClose"
                    />
                  </div>

                  <div class="rounded-2xl bg-primary-50 p-8 shadow-inner">
                    <TorqTabs
                      :tabs="[
                        { id: '1', label: 'Overview', icon: 'home' },
                        { id: '2', label: 'Analytics', icon: 'chart-line' },
                        { id: '3', label: 'Reports', icon: 'file-document-outline' },
                      ]"
                      variant="pills"
                    />
                  </div>

                  <div class="rounded-2xl bg-success-50 p-8 shadow-inner">
                    <TorqTabs
                      :tabs="[
                        { id: 'a', label: 'Tab A', modified: true },
                        { id: 'b', label: 'Tab B', pinned: true },
                        { id: 'c', label: 'Tab C', badge: '3' },
                        { id: 'd', label: 'Tab D', disabled: true },
                      ]"
                      :show-scroll-buttons="false"
                    />
                  </div>
                </div>
              </div>

              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Código de Exemplo
                </h3>
                <div class="rounded-lg bg-gray-900 p-6 font-mono text-sm text-gray-100">
                  <pre>
&lt;TorqTabs
  v-model="activeTab"
  :tabs="tabs"
  variant="tabs"
  :closable="true"
  :addable="true"
  @tab-click="handleTabClick"
  @tab-close="handleTabClose"
/&gt;</pre
                  >
                </div>
              </div>
            </div>
          </TorqCard>
        </div>

        <!-- Toolbar Detail -->
        <div v-else-if="selectedComponent === 'toolbar'">
          <TorqCard
            title="Componente Toolbar"
            subtitle="Barra de ferramentas flexível com slots personalizáveis"
            padding="lg"
            class="shadow-xl"
          >
            <div class="space-y-12">
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Demonstração Interativa
                </h3>
                <div class="space-y-10">
                  <!-- Exemplo 1: Toolbar CRM/Dashboard Profissional -->
                  <div class="space-y-4">
                    <div class="flex items-center gap-3">
                      <div class="h-1 w-12 rounded-full bg-primary-600"></div>
                      <h4 class="text-lg font-semibold text-gray-900 dark:text-gray-100">
                        Exemplo 1: Dashboard CRM - Gestão de Clientes
                      </h4>
                    </div>
                    <div
                      class="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-6 shadow-lg"
                    >
                      <TorqToolbar
                        title="Gestão de Clientes"
                        variant="elevated"
                        :bordered="true"
                        :sticky="false"
                        :dense="crmToolbar.dense.value"
                      >
                        <template #left>
                          <div class="flex items-center gap-2">
                            <TorqChip
                              :label="
                                filterStatus === 'all'
                                  ? 'Todos'
                                  : filterStatus === 'active'
                                    ? 'Ativos'
                                    : 'Arquivados'
                              "
                              :variant="
                                filterStatus === 'all'
                                  ? 'primary'
                                  : filterStatus === 'active'
                                    ? 'success'
                                    : 'secondary'
                              "
                              class="cursor-pointer"
                              @click="
                                filterStatus =
                                  filterStatus === 'all'
                                    ? 'active'
                                    : filterStatus === 'active'
                                      ? 'archived'
                                      : 'all'
                              "
                            />
                            <span class="text-sm text-gray-500 dark:text-gray-400">
                              1.234 clientes
                            </span>
                          </div>
                        </template>

                        <template #search>
                          <div class="relative w-full max-w-md">
                            <TorqTextField
                              v-model="crmToolbar.searchQuery.value"
                              placeholder="Buscar por nome, email, telefone..."
                              class="w-full"
                            >
                              <template #prepend>
                                <TorqIcon icon="mdi:magnify" :size="20" class="text-gray-400" />
                              </template>
                            </TorqTextField>
                            <div
                              v-if="crmToolbar.hasSearch.value"
                              class="absolute right-3 top-1/2 -translate-y-1/2"
                            >
                              <TorqBtn variant="ghost" size="xs" @click="crmToolbar.clearSearch()">
                                <TorqIcon icon="mdi:close" :size="16" />
                              </TorqBtn>
                            </div>
                          </div>
                        </template>

                        <template #actions>
                          <TorqBtn
                            variant="ghost"
                            size="sm"
                            :class="
                              selectedView === 'grid'
                                ? 'bg-primary-50 text-primary-600 dark:bg-primary-900/30 dark:text-primary-400'
                                : ''
                            "
                            aria-label="Visualização em grade"
                            @click="selectedView = 'grid'"
                          >
                            <TorqIcon icon="mdi:view-grid" :size="18" />
                          </TorqBtn>
                          <TorqBtn
                            variant="ghost"
                            size="sm"
                            :class="
                              selectedView === 'list'
                                ? 'bg-primary-50 text-primary-600 dark:bg-primary-900/30 dark:text-primary-400'
                                : ''
                            "
                            aria-label="Visualização em lista"
                            @click="selectedView = 'list'"
                          >
                            <TorqIcon icon="mdi:view-list" :size="18" />
                          </TorqBtn>
                          <div class="h-6 w-px bg-gray-300 dark:bg-gray-600"></div>
                          <TorqBtn variant="primary" size="sm" @click="alert('Novo cliente')">
                            <TorqIcon icon="mdi:plus" :size="18" class="mr-1.5" />
                            Novo Cliente
                          </TorqBtn>
                          <TorqBtn
                            variant="secondary"
                            size="sm"
                            @click="crmActions.executeAction('export')"
                          >
                            <TorqIcon icon="mdi:download" :size="18" class="mr-1.5" />
                            Exportar
                          </TorqBtn>
                          <div class="relative">
                            <TorqBtn
                              variant="ghost"
                              size="sm"
                              @click="alert(`${notificationsCount} notificações`)"
                            >
                              <TorqIcon icon="mdi:bell" :size="18" />
                              <span
                                v-if="notificationsCount > 0"
                                class="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-danger-600 text-xs font-bold text-white"
                              >
                                {{ notificationsCount > 9 ? "9+" : notificationsCount }}
                              </span>
                            </TorqBtn>
                          </div>
                        </template>

                        <template #density>
                          <TorqBtn
                            variant="ghost"
                            size="sm"
                            aria-label="Alternar densidade"
                            @click="crmToolbar.toggleDensity()"
                          >
                            <TorqIcon
                              :icon="crmToolbar.dense.value ? 'mdi:chevron-up' : 'mdi:chevron-down'"
                              :size="18"
                            />
                          </TorqBtn>
                        </template>
                      </TorqToolbar>
                    </div>
                  </div>

                  <!-- Exemplo 2: Toolbar Editor de Documentos Profissional -->
                  <div class="space-y-4">
                    <div class="flex items-center gap-3">
                      <div class="h-1 w-12 rounded-full bg-info-600"></div>
                      <h4 class="text-lg font-semibold text-gray-900 dark:text-gray-100">
                        Exemplo 2: Editor de Documentos - Colaboração em Tempo Real
                      </h4>
                    </div>
                    <div
                      class="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-6 shadow-lg"
                    >
                      <TorqToolbar
                        variant="elevated"
                        :bordered="true"
                        :sticky="true"
                        :dense="editorToolbar.dense.value"
                      >
                        <template #title>
                          <div class="flex items-center gap-3">
                            <TorqIcon
                              icon="mdi:file-document"
                              :size="24"
                              class="text-primary-600 dark:text-primary-400"
                            />
                            <div class="flex flex-col">
                              <input
                                v-model="documentTitle"
                                class="text-xl font-semibold text-gray-900 dark:text-gray-100 bg-transparent border-none outline-none focus:ring-2 focus:ring-primary-500 rounded px-2 -mx-2"
                              />
                              <div class="flex items-center gap-2 mt-0.5">
                                <span class="text-xs text-gray-500 dark:text-gray-400"
                                  >Última edição: há 5 minutos</span
                                >
                                <span
                                  v-if="isCollaborating"
                                  class="flex items-center gap-1 text-xs text-success-600 dark:text-success-400"
                                >
                                  <TorqIcon icon="mdi:account-group" :size="12" />
                                  Colaborando
                                </span>
                              </div>
                            </div>
                          </div>
                        </template>

                        <template #center>
                          <div
                            class="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-lg p-1"
                          >
                            <TorqBtn
                              variant="ghost"
                              size="xs"
                              class="px-3"
                              :class="
                                editorToolbar.dense.value
                                  ? 'bg-white dark:bg-gray-700 shadow-sm'
                                  : ''
                              "
                            >
                              <TorqIcon icon="mdi:format-bold" :size="16" />
                            </TorqBtn>
                            <TorqBtn variant="ghost" size="xs" class="px-3">
                              <TorqIcon icon="mdi:format-italic" :size="16" />
                            </TorqBtn>
                            <TorqBtn variant="ghost" size="xs" class="px-3">
                              <TorqIcon icon="mdi:format-underline" :size="16" />
                            </TorqBtn>
                            <div class="h-4 w-px bg-gray-300 dark:bg-gray-600 mx-1"></div>
                            <TorqBtn variant="ghost" size="xs" class="px-3">
                              <TorqIcon icon="mdi:format-list-bulleted" :size="16" />
                            </TorqBtn>
                            <TorqBtn variant="ghost" size="xs" class="px-3">
                              <TorqIcon icon="mdi:format-list-numbered" :size="16" />
                            </TorqBtn>
                            <div class="h-4 w-px bg-gray-300 dark:bg-gray-600 mx-1"></div>
                            <TorqBtn variant="ghost" size="xs" class="px-3">
                              <TorqIcon icon="mdi:link" :size="16" />
                            </TorqBtn>
                            <TorqBtn variant="ghost" size="xs" class="px-3">
                              <TorqIcon icon="mdi:image" :size="16" />
                            </TorqBtn>
                          </div>
                        </template>

                        <template #actions>
                          <TorqBtn
                            variant="secondary"
                            size="sm"
                            @click="alert('Compartilhar documento')"
                          >
                            <TorqIcon icon="mdi:share-variant" :size="18" class="mr-1.5" />
                            Compartilhar
                          </TorqBtn>
                          <TorqBtn variant="primary" size="sm" @click="alert('Salvando...')">
                            <TorqIcon icon="mdi:content-save" :size="18" class="mr-1.5" />
                            Salvar
                          </TorqBtn>
                          <div class="relative">
                            <TorqBtn variant="ghost" size="sm" @click="alert('Comentários')">
                              <TorqIcon icon="mdi:comment-text" :size="18" />
                              <span
                                class="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-info-600 text-xs font-bold text-white"
                              >
                                3
                              </span>
                            </TorqBtn>
                          </div>
                          <TorqBtn variant="ghost" size="sm" @click="alert('Mais opções')">
                            <TorqIcon icon="mdi:dots-vertical" :size="18" />
                          </TorqBtn>
                        </template>

                        <template #density>
                          <TorqBtn
                            variant="ghost"
                            size="sm"
                            aria-label="Alternar densidade"
                            @click="editorToolbar.toggleDensity()"
                          >
                            <TorqIcon
                              :icon="
                                editorToolbar.dense.value ? 'mdi:chevron-up' : 'mdi:chevron-down'
                              "
                              :size="18"
                            />
                          </TorqBtn>
                        </template>
                      </TorqToolbar>

                      <!-- Área de busca do editor -->
                      <div
                        v-if="editorSearch.hasQuery.value || editorToolbar.dense.value"
                        class="mt-3 flex items-center gap-2"
                      >
                        <div class="flex-1">
                          <TorqTextField
                            v-model="editorSearch.query.value"
                            placeholder="Buscar no documento (mín. 2 caracteres)..."
                            size="sm"
                          >
                            <template #prepend>
                              <TorqIcon icon="mdi:magnify" :size="16" class="text-gray-400" />
                            </template>
                          </TorqTextField>
                        </div>
                        <TorqChip
                          v-if="editorSearch.canSearch.value"
                          label="Buscando..."
                          variant="info"
                          size="sm"
                        />
                        <TorqBtn
                          v-if="editorSearch.hasQuery.value"
                          variant="ghost"
                          size="sm"
                          @click="editorSearch.clear()"
                        >
                          <TorqIcon icon="mdi:close" :size="16" />
                        </TorqBtn>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Código de Exemplo
                </h3>
                <div class="rounded-lg bg-gray-900 p-6 font-mono text-sm text-gray-100">
                  <pre>
&lt;TorqToolbar
  title="Documentos"
  variant="flat"
  :bordered="true"
&gt;
  &lt;template #search&gt;
    &lt;TorqInput placeholder="Buscar..." /&gt;
  &lt;/template&gt;
  &lt;template #actions&gt;
    &lt;TorqBtn variant="primary"&gt;Novo&lt;/TorqBtn&gt;
    &lt;TorqBtn variant="secondary"&gt;Exportar&lt;/TorqBtn&gt;
  &lt;/template&gt;
&lt;/TorqToolbar&gt;</pre
                  >
                </div>
              </div>
            </div>
          </TorqCard>
        </div>

        <!-- Card Detail -->
        <div v-else-if="selectedComponent === 'card'">
          <TorqCard
            title="Componente Card"
            subtitle="Container flexível com padding configurável e estrutura semântica"
            padding="lg"
            class="shadow-xl"
          >
            <div class="space-y-12">
              <!-- Variantes -->
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Variantes
                </h3>
                <div class="space-y-6">
                  <div class="rounded-xl bg-gray-50 dark:bg-gray-800/30 p-6">
                    <TorqCard variant="default" title="Card Padrão">
                      <p class="text-fg-secondary">
                        Este é um card com variante padrão e sombra suave
                      </p>
                    </TorqCard>
                  </div>

                  <div class="rounded-xl bg-gray-50 dark:bg-gray-800/30 p-6">
                    <TorqCard variant="elevated" title="Card Elevado">
                      <p class="text-fg-secondary">
                        Card com sombra mais pronunciada e efeito hover
                      </p>
                    </TorqCard>
                  </div>

                  <div class="rounded-xl bg-gray-50 dark:bg-gray-800/30 p-6">
                    <TorqCard variant="outlined" title="Card com Borda">
                      <p class="text-fg-secondary">Card apenas com borda, sem sombra</p>
                    </TorqCard>
                  </div>
                </div>
              </div>

              <!-- Tamanhos de Padding -->
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Tamanhos de Padding
                </h3>
                <div class="space-y-6">
                  <div class="rounded-xl bg-gray-50 dark:bg-gray-800/30 p-6">
                    <TorqCard padding="none" title="Sem Padding">
                      <p class="text-fg-secondary">Card sem padding interno</p>
                    </TorqCard>
                  </div>

                  <div class="rounded-xl bg-gray-50 dark:bg-gray-800/30 p-6">
                    <TorqCard padding="sm" title="Padding Pequeno">
                      <p class="text-fg-secondary">Padding pequeno (16px)</p>
                    </TorqCard>
                  </div>

                  <div class="rounded-xl bg-gray-50 dark:bg-gray-800/30 p-6">
                    <TorqCard padding="md" title="Padding Médio">
                      <p class="text-fg-secondary">Padding médio (24px)</p>
                    </TorqCard>
                  </div>

                  <div class="rounded-xl bg-gray-50 dark:bg-gray-800/30 p-6">
                    <TorqCard padding="lg" title="Padding Grande">
                      <p class="text-fg-secondary">Padding grande (32px)</p>
                    </TorqCard>
                  </div>
                </div>
              </div>

              <!-- Com Título e Subtítulo -->
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Com Título e Subtítulo
                </h3>
                <div class="space-y-6">
                  <TorqCard
                    title="Card com Título"
                    subtitle="Este é um subtítulo descritivo do card"
                    padding="lg"
                  >
                    <p class="text-fg-secondary">Conteúdo do card com título e subtítulo</p>
                  </TorqCard>
                </div>
              </div>

              <!-- Card Clicável -->
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Card Clicável
                </h3>
                <div class="space-y-6">
                  <TorqCard
                    title="Card Clicável"
                    subtitle="Clique neste card para ver o efeito"
                    padding="lg"
                    :clickable="true"
                    class="cursor-pointer"
                    @click="alert('Card clicado!')"
                  >
                    <p class="text-fg-secondary">Este card tem efeito hover e é clicável</p>
                  </TorqCard>
                </div>
              </div>

              <!-- Com Slots -->
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Com Slots (Header e Footer)
                </h3>
                <div class="space-y-6">
                  <TorqCard padding="lg">
                    <template #header>
                      <div class="flex items-center justify-between mb-4">
                        <h3 class="text-xl font-bold text-fg">Header Customizado</h3>
                        <TorqChip label="Novo" variant="success" />
                      </div>
                    </template>
                    <p class="text-fg-secondary">Conteúdo principal do card</p>
                    <template #footer>
                      <div class="flex justify-end gap-2 mt-4">
                        <TorqBtn variant="secondary" size="sm">Cancelar</TorqBtn>
                        <TorqBtn variant="primary" size="sm">Confirmar</TorqBtn>
                      </div>
                    </template>
                  </TorqCard>
                </div>
              </div>
            </div>
          </TorqCard>

          <TorqCard title="Código de Uso" padding="lg" class="shadow-xl">
            <div class="space-y-8">
              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Básico</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-primary-50 dark:bg-primary-900/20 p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary"
                    >&lt;TorqCard&gt;Conteúdo do card&lt;/TorqCard&gt;</code
                  >
                </div>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Com Título e Subtítulo</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-primary-50 dark:bg-primary-900/20 p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary"
                    >&lt;TorqCard title="Título" subtitle="Subtítulo" padding="lg"&gt; Conteúdo do
                    card &lt;/TorqCard&gt;</code
                  >
                </div>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Com Variante</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-primary-50 dark:bg-primary-900/20 p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary"
                    >&lt;TorqCard variant="elevated"&gt; Conteúdo do card &lt;/TorqCard&gt;</code
                  >
                </div>
                <p class="text-xs text-fg-secondary mt-2">
                  Variantes disponíveis: default, elevated, outlined
                </p>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Com Padding</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-primary-50 dark:bg-primary-900/20 p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary"
                    >&lt;TorqCard padding="lg"&gt;Conteúdo&lt;/TorqCard&gt;</code
                  >
                </div>
                <p class="text-xs text-fg-secondary mt-2">Tamanhos disponíveis: none, sm, md, lg</p>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Card Clicável</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-primary-50 dark:bg-primary-900/20 p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary whitespace-pre"
                    >&lt;TorqCard :clickable="true" @click="handleClick" &gt; Conteúdo do card
                    &lt;/TorqCard&gt;</code
                  >
                </div>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Com Slots</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-primary-50 dark:bg-primary-900/20 p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary whitespace-pre"
                    >&lt;TorqCard padding="lg"&gt; &lt;template #header&gt; &lt;h3&gt;Header
                    Customizado&lt;/h3&gt; &lt;/template&gt; Conteúdo principal &lt;template
                    #footer&gt; &lt;TorqBtn&gt;Ação&lt;/TorqBtn&gt; &lt;/template&gt;
                    &lt;/TorqCard&gt;</code
                  >
                </div>
              </div>
            </div>
          </TorqCard>
        </div>

        <!-- Alert Detail -->
        <div v-else-if="selectedComponent === 'alert'">
          <TorqCard
            title="Componente Alert"
            subtitle="Mensagens de alerta com diferentes variantes e estados"
            padding="lg"
            class="shadow-xl"
          >
            <div class="space-y-12">
              <!-- Variantes -->
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Variantes
                </h3>
                <div class="space-y-6">
                  <div class="rounded-xl bg-gray-50 dark:bg-gray-800/30 p-6">
                    <TorqAlert variant="info">
                      <div class="flex items-center gap-2">
                        <TorqIcon icon="mdi:information" :size="20" />
                        <span>Esta é uma mensagem informativa para o usuário</span>
                      </div>
                    </TorqAlert>
                  </div>

                  <div class="rounded-xl bg-gray-50 dark:bg-gray-800/30 p-6">
                    <TorqAlert variant="success">
                      <div class="flex items-center gap-2">
                        <TorqIcon icon="mdi:check-circle" :size="20" />
                        <span>Operação realizada com sucesso!</span>
                      </div>
                    </TorqAlert>
                  </div>

                  <div class="rounded-xl bg-gray-50 dark:bg-gray-800/30 p-6">
                    <TorqAlert variant="warning">
                      <div class="flex items-center gap-2">
                        <TorqIcon icon="mdi:alert" :size="20" />
                        <span>Atenção: Esta ação requer confirmação</span>
                      </div>
                    </TorqAlert>
                  </div>

                  <div class="rounded-xl bg-gray-50 dark:bg-gray-800/30 p-6">
                    <TorqAlert variant="error">
                      <div class="flex items-center gap-2">
                        <TorqIcon icon="mdi:alert-circle" :size="20" />
                        <span>Erro: Ocorreu um problema ao processar sua solicitação</span>
                      </div>
                    </TorqAlert>
                  </div>
                </div>
              </div>

              <!-- Com Botão de Fechar -->
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Com Botão de Fechar
                </h3>
                <div class="space-y-6">
                  <div class="rounded-xl bg-gray-50 dark:bg-gray-800/30 p-6">
                    <TorqAlert variant="info" :closable="true" @close="alert('Alert fechado!')">
                      <span>Esta mensagem pode ser fechada pelo usuário</span>
                    </TorqAlert>
                  </div>

                  <div class="rounded-xl bg-gray-50 dark:bg-gray-800/30 p-6">
                    <TorqAlert
                      variant="success"
                      :closable="true"
                      @close="alert('Sucesso fechado!')"
                    >
                      <span>Mensagem de sucesso com botão de fechar</span>
                    </TorqAlert>
                  </div>
                </div>
              </div>

              <!-- Com Conteúdo Rico -->
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Com Conteúdo Rico
                </h3>
                <div class="space-y-6">
                  <TorqAlert variant="info" :closable="true">
                    <div class="space-y-2">
                      <div class="font-semibold text-fg">Atualização Disponível</div>
                      <p class="text-sm text-fg-secondary">
                        Uma nova versão do sistema está disponível. Recomendamos atualizar para
                        melhorar a segurança e performance.
                      </p>
                      <div class="flex gap-2 mt-3">
                        <TorqBtn variant="primary" size="sm">Atualizar Agora</TorqBtn>
                        <TorqBtn variant="ghost" size="sm">Depois</TorqBtn>
                      </div>
                    </div>
                  </TorqAlert>
                </div>
              </div>
            </div>
          </TorqCard>

          <TorqCard title="Código de Uso" padding="lg" class="shadow-xl">
            <div class="space-y-8">
              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Básico</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-primary-50 dark:bg-primary-900/20 p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary"
                    >&lt;TorqAlert variant="info"&gt; Mensagem de alerta &lt;/TorqAlert&gt;</code
                  >
                </div>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Com Variante</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-primary-50 dark:bg-primary-900/20 p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary"
                    >&lt;TorqAlert variant="success"&gt; Operação realizada com sucesso!
                    &lt;/TorqAlert&gt;</code
                  >
                </div>
                <p class="text-xs text-fg-secondary mt-2">
                  Variantes disponíveis: info, success, warning, error
                </p>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Com Botão de Fechar</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-primary-50 dark:bg-primary-900/20 p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary whitespace-pre"
                    >&lt;TorqAlert variant="info" :closable="true" @close="handleClose" &gt;
                    Mensagem que pode ser fechada &lt;/TorqAlert&gt;</code
                  >
                </div>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Com Ícone</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-primary-50 dark:bg-primary-900/20 p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary whitespace-pre"
                    >&lt;TorqAlert variant="success"&gt; &lt;div class="flex items-center gap-2"&gt;
                    &lt;TorqIcon icon="mdi:check-circle" :size="20" /&gt;
                    &lt;span&gt;Sucesso!&lt;/span&gt; &lt;/div&gt; &lt;/TorqAlert&gt;</code
                  >
                </div>
              </div>
            </div>
          </TorqCard>
        </div>

        <!-- Icon Detail -->
        <div v-else-if="selectedComponent === 'icon'">
          <TorqCard
            title="Componente Icon"
            subtitle="Ícones SVG com suporte a Material Design Icons"
            padding="lg"
            class="shadow-xl"
          >
            <div class="space-y-12">
              <!-- Tamanhos -->
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Tamanhos
                </h3>
                <div class="space-y-6">
                  <div class="rounded-xl bg-gray-50 dark:bg-gray-800/30 p-6">
                    <div class="flex items-center gap-4">
                      <TorqIcon icon="mdi:star" :size="16" />
                      <TorqIcon icon="mdi:star" :size="20" />
                      <TorqIcon icon="mdi:star" :size="24" />
                      <TorqIcon icon="mdi:star" :size="32" />
                      <TorqIcon icon="mdi:star" :size="40" />
                      <TorqIcon icon="mdi:star" :size="48" />
                    </div>
                    <p class="text-xs text-fg-secondary mt-3">
                      16px | 20px | 24px (padrão) | 32px | 40px | 48px
                    </p>
                  </div>
                </div>
              </div>

              <!-- Ícones Populares -->
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Ícones Populares
                </h3>
                <div class="space-y-6">
                  <div class="rounded-xl bg-gray-50 dark:bg-gray-800/30 p-6">
                    <div class="grid grid-cols-4 gap-4 md:grid-cols-8">
                      <div class="flex flex-col items-center gap-2">
                        <TorqIcon icon="mdi:home" :size="24" class="text-primary-600" />
                        <span class="text-xs text-fg-secondary">home</span>
                      </div>
                      <div class="flex flex-col items-center gap-2">
                        <TorqIcon icon="mdi:account" :size="24" class="text-primary-600" />
                        <span class="text-xs text-fg-secondary">user</span>
                      </div>
                      <div class="flex flex-col items-center gap-2">
                        <TorqIcon icon="mdi:cog" :size="24" class="text-primary-600" />
                        <span class="text-xs text-fg-secondary">settings</span>
                      </div>
                      <div class="flex flex-col items-center gap-2">
                        <TorqIcon icon="mdi:magnify" :size="24" class="text-primary-600" />
                        <span class="text-xs text-fg-secondary">search</span>
                      </div>
                      <div class="flex flex-col items-center gap-2">
                        <TorqIcon icon="mdi:plus" :size="24" class="text-primary-600" />
                        <span class="text-xs text-fg-secondary">plus</span>
                      </div>
                      <div class="flex flex-col items-center gap-2">
                        <TorqIcon icon="mdi:delete" :size="24" class="text-primary-600" />
                        <span class="text-xs text-fg-secondary">delete</span>
                      </div>
                      <div class="flex flex-col items-center gap-2">
                        <TorqIcon icon="mdi:pencil" :size="24" class="text-primary-600" />
                        <span class="text-xs text-fg-secondary">edit</span>
                      </div>
                      <div class="flex flex-col items-center gap-2">
                        <TorqIcon icon="mdi:check-circle" :size="24" class="text-success-600" />
                        <span class="text-xs text-fg-secondary">check-circle</span>
                      </div>
                      <div class="flex flex-col items-center gap-2">
                        <TorqIcon icon="mdi:alert-circle" :size="24" class="text-danger-600" />
                        <span class="text-xs text-fg-secondary">alert-circle</span>
                      </div>
                      <div class="flex flex-col items-center gap-2">
                        <TorqIcon icon="mdi:download" :size="24" class="text-primary-600" />
                        <span class="text-xs text-fg-secondary">download</span>
                      </div>
                      <div class="flex flex-col items-center gap-2">
                        <TorqIcon icon="mdi:upload" :size="24" class="text-primary-600" />
                        <span class="text-xs text-fg-secondary">upload</span>
                      </div>
                      <div class="flex flex-col items-center gap-2">
                        <TorqIcon icon="mdi:arrow-left" :size="24" class="text-primary-600" />
                        <span class="text-xs text-fg-secondary">arrow-left</span>
                      </div>
                      <div class="flex flex-col items-center gap-2">
                        <TorqIcon icon="mdi:arrow-right" :size="24" class="text-primary-600" />
                        <span class="text-xs text-fg-secondary">arrow-right</span>
                      </div>
                      <div class="flex flex-col items-center gap-2">
                        <TorqIcon icon="mdi:menu" :size="24" class="text-primary-600" />
                        <span class="text-xs text-fg-secondary">menu</span>
                      </div>
                      <div class="flex flex-col items-center gap-2">
                        <TorqIcon icon="mdi:close" :size="24" class="text-primary-600" />
                        <span class="text-xs text-fg-secondary">close</span>
                      </div>
                      <div class="flex flex-col items-center gap-2">
                        <TorqIcon icon="mdi:bell" :size="24" class="text-primary-600" />
                        <span class="text-xs text-fg-secondary">bell</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Cores -->
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Cores
                </h3>
                <div class="space-y-6">
                  <div class="rounded-xl bg-gray-50 dark:bg-gray-800/30 p-6">
                    <div class="flex flex-wrap items-center gap-6">
                      <div class="flex flex-col items-center gap-2">
                        <TorqIcon icon="mdi:heart" :size="32" class="text-primary-600" />
                        <span class="text-xs text-fg-secondary">Primary</span>
                      </div>
                      <div class="flex flex-col items-center gap-2">
                        <TorqIcon icon="mdi:heart" :size="32" class="text-success-600" />
                        <span class="text-xs text-fg-secondary">Success</span>
                      </div>
                      <div class="flex flex-col items-center gap-2">
                        <TorqIcon icon="mdi:heart" :size="32" class="text-warning-600" />
                        <span class="text-xs text-fg-secondary">Warning</span>
                      </div>
                      <div class="flex flex-col items-center gap-2">
                        <TorqIcon icon="mdi:heart" :size="32" class="text-danger-600" />
                        <span class="text-xs text-fg-secondary">Danger</span>
                      </div>
                      <div class="flex flex-col items-center gap-2">
                        <TorqIcon icon="mdi:heart" :size="32" class="text-info-600" />
                        <span class="text-xs text-fg-secondary">Info</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Transformações -->
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Transformações
                </h3>
                <div class="space-y-6">
                  <div class="rounded-xl bg-gray-50 dark:bg-gray-800/30 p-6">
                    <div class="flex flex-wrap items-center gap-6">
                      <div class="flex flex-col items-center gap-2">
                        <TorqIcon icon="mdi:arrow-right" :size="32" />
                        <span class="text-xs text-fg-secondary">Normal</span>
                      </div>
                      <div class="flex flex-col items-center gap-2">
                        <TorqIcon icon="mdi:arrow-right" :size="32" :rotate="90" />
                        <span class="text-xs text-fg-secondary">Rotate 90°</span>
                      </div>
                      <div class="flex flex-col items-center gap-2">
                        <TorqIcon icon="mdi:arrow-right" :size="32" :rotate="180" />
                        <span class="text-xs text-fg-secondary">Rotate 180°</span>
                      </div>
                      <div class="flex flex-col items-center gap-2">
                        <TorqIcon icon="mdi:arrow-right" :size="32" :flip-h="true" />
                        <span class="text-xs text-fg-secondary">Flip Horizontal</span>
                      </div>
                      <div class="flex flex-col items-center gap-2">
                        <TorqIcon icon="mdi:arrow-right" :size="32" :flip-v="true" />
                        <span class="text-xs text-fg-secondary">Flip Vertical</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Uso em Botões -->
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-16 rounded-full bg-primary-600"></div>
                  Uso em Botões
                </h3>
                <div class="space-y-6">
                  <div class="rounded-xl bg-gray-50 dark:bg-gray-800/30 p-6">
                    <div class="flex flex-wrap gap-3">
                      <TorqBtn variant="primary">
                        <template #prepend>
                          <TorqIcon icon="mdi:plus" :size="18" />
                        </template>
                        Adicionar
                      </TorqBtn>
                      <TorqBtn variant="secondary">
                        Salvar
                        <template #append>
                          <TorqIcon icon="mdi:content-save" :size="18" />
                        </template>
                      </TorqBtn>
                      <TorqBtn variant="danger">
                        <template #prepend>
                          <TorqIcon icon="mdi:delete" :size="18" />
                        </template>
                        Deletar
                      </TorqBtn>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TorqCard>

          <TorqCard title="Código de Uso" padding="lg" class="shadow-xl">
            <div class="space-y-8">
              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Básico</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-primary-50 dark:bg-primary-900/20 p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary">&lt;TorqIcon icon="mdi:home" /&gt;</code>
                </div>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Com Tamanho</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-primary-50 dark:bg-primary-900/20 p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary"
                    >&lt;TorqIcon icon="mdi:star" :size="32" /&gt;</code
                  >
                </div>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Com Cor</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-primary-50 dark:bg-primary-900/20 p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary"
                    >&lt;TorqIcon icon="mdi:heart" :size="24" class="text-primary-600" /&gt;</code
                  >
                </div>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Com Rotação</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-primary-50 dark:bg-primary-900/20 p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary"
                    >&lt;TorqIcon icon="mdi:arrow-right" :size="24" :rotate="90" /&gt;</code
                  >
                </div>
                <p class="text-xs text-fg-secondary mt-2">
                  Rotação disponível: 0, 45, 90, 135, 180, 225, 270, 315
                </p>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Com Flip</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-primary-50 dark:bg-primary-900/20 p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary whitespace-pre"
                    >&lt;TorqIcon icon="mdi:arrow-right" :size="24" :flip-h="true" /&gt;
                    &lt;TorqIcon icon="mdi:arrow-right" :size="24" :flip-v="true" /&gt;</code
                  >
                </div>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Com Acessibilidade</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-primary-50 dark:bg-primary-900/20 p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary whitespace-pre"
                    >&lt;TorqIcon icon="mdi:home" :size="24" aria-label="Ícone de casa" /&gt;</code
                  >
                </div>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Com Path Direto</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-primary-50 dark:bg-primary-900/20 p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary whitespace-pre"
                    >&lt;TorqIcon path="M12 2L2 7l10 5 10-5-10-5z" :size="24" /&gt;</code
                  >
                </div>
              </div>
            </div>
          </TorqCard>
        </div>
      </div>

      <!-- Examples -->
      <div v-else-if="currentComponent === 'examples'">
        <div class="space-y-12">
          <TorqCard class="border-2 border-primary-100 bg-primary-50">
            <div class="flex gap-3">
              <TorqBtn
                variant="secondary"
                size="sm"
                class="transition-all hover:scale-105"
                @click="currentComponent = 'overview'"
              >
                ← Voltar
              </TorqBtn>
            </div>
          </TorqCard>

          <TorqCard
            title="Exemplo Prático: Formulário de Contato"
            subtitle="Demonstração de uso em situações reais"
            padding="lg"
            class="shadow-xl"
          >
            <div class="grid gap-12 md:grid-cols-2">
              <div class="space-y-6">
                <h3 class="inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-12 rounded-full bg-primary-600"></div>
                  Formulário
                </h3>

                <TorqInput
                  v-model="name"
                  label="Nome"
                  placeholder="Digite seu nome completo"
                  :required="true"
                  :show-dirty="true"
                />

                <TorqInput
                  v-model="email"
                  label="Email"
                  type="email"
                  placeholder="seu@email.com"
                  :required="true"
                  :show-dirty="true"
                />

                <TorqTextField
                  v-model="cpf"
                  label="CPF"
                  hint="Digite o CPF"
                  cpf
                  :habilitado="true"
                  :clearable="true"
                  show-dirty
                />

                <TorqTextField
                  v-model="phone"
                  label="Telefone"
                  hint="Digite o telefone com DDD"
                  :habilitado="true"
                  :clearable="true"
                  show-dirty
                />

                <TorqComboField
                  v-model="selectedCity"
                  label="Cidade"
                  hint="Selecione sua cidade"
                  :itens="cities"
                  item-text="nome"
                  item-value="id"
                  :habilitado="true"
                  :clearable="true"
                />

                <div class="flex gap-4 pt-2">
                  <TorqBtn
                    variant="primary"
                    block
                    class="shadow-lg transition-all hover:scale-[1.02]"
                    @click="handleSubmit"
                  >
                    Enviar Formulário
                  </TorqBtn>
                  <TorqBtn
                    variant="secondary"
                    class="shadow-lg transition-all hover:scale-[1.02]"
                    @click="handleClear"
                  >
                    Limpar
                  </TorqBtn>
                </div>
              </div>

              <div class="space-y-6">
                <h3 class="inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div class="h-1.5 w-12 rounded-full bg-primary-600"></div>
                  Preview
                </h3>
                <div
                  class="rounded-3xl border-2 border-primary-200/50 bg-primary-50 p-8 shadow-inner"
                >
                  <div class="space-y-5">
                    <div class="rounded-2xl border border-primary-100 bg-white p-5 shadow-sm">
                      <div class="mb-2 text-xs font-bold uppercase tracking-wider text-fg-tertiary">
                        Nome:
                      </div>
                      <div class="text-lg font-bold text-fg">{{ name || "Não fornecido" }}</div>
                    </div>
                    <div class="rounded-2xl border border-primary-100 bg-white p-5 shadow-sm">
                      <div class="mb-2 text-xs font-bold uppercase tracking-wider text-fg-tertiary">
                        Email:
                      </div>
                      <div class="text-lg font-bold text-fg">{{ email || "Não fornecido" }}</div>
                    </div>
                    <div class="rounded-2xl border border-primary-100 bg-white p-5 shadow-sm">
                      <div class="mb-2 text-xs font-bold uppercase tracking-wider text-fg-tertiary">
                        CPF:
                      </div>
                      <div class="text-lg font-bold text-fg">{{ cpf || "Não fornecido" }}</div>
                    </div>
                    <div class="rounded-2xl border border-primary-100 bg-white p-5 shadow-sm">
                      <div class="mb-2 text-xs font-bold uppercase tracking-wider text-fg-tertiary">
                        Telefone:
                      </div>
                      <div class="text-lg font-bold text-fg">{{ phone || "Não fornecido" }}</div>
                    </div>
                    <div class="rounded-2xl border border-primary-100 bg-white p-5 shadow-sm">
                      <div class="mb-2 text-xs font-bold uppercase tracking-wider text-fg-tertiary">
                        Cidade:
                      </div>
                      <div class="text-lg font-bold text-fg">
                        {{ selectedCity?.nome || "Não selecionada" }}
                      </div>
                    </div>
                    <div
                      class="rounded-2xl border-2 border-dashed border-primary-300 bg-primary-50 p-6"
                    >
                      <div class="flex items-center justify-center">
                        <TorqChip
                          :label="
                            name && email && selectedCity
                              ? '✓ Formulário Completo'
                              : '○ Formulário Incompleto'
                          "
                          :variant="name && email && selectedCity ? 'success' : 'default'"
                          class="text-base font-bold"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="mt-12 space-y-4">
              <TorqAlert
                v-if="showSuccess"
                variant="success"
                :closable="true"
                class="shadow-xl"
                @close="showSuccess = false"
              >
                <div class="flex items-center gap-3">
                  <span class="text-3xl">✓</span>
                  <span class="text-lg font-bold">Formulário enviado com sucesso!</span>
                </div>
              </TorqAlert>

              <TorqAlert
                v-if="showError"
                variant="error"
                :closable="true"
                class="shadow-xl"
                @close="showError = false"
              >
                <div class="flex items-center gap-3">
                  <span class="text-3xl">⚠</span>
                  <span class="text-lg font-bold"
                    >Por favor, preencha todos os campos obrigatórios.</span
                  >
                </div>
              </TorqAlert>
            </div>
          </TorqCard>
        </div>
      </div>

      <!-- Validation Page -->
      <div v-else-if="currentComponent === 'validation'" class="mb-16 space-y-12">
        <TorqCard class="border-2 border-primary-100 bg-primary-50">
          <div class="flex gap-3">
            <TorqBtn
              variant="secondary"
              size="sm"
              class="transition-all hover:scale-105"
              @click="currentComponent = 'overview'"
            >
              ← Voltar
            </TorqBtn>
            <TorqChip
              :label="`Tema: ${isDark ? 'Escuro' : 'Claro'}`"
              :variant="isDark ? 'info' : 'success'"
              class="ml-auto"
            />
          </div>
        </TorqCard>

        <!-- Validação de Tokens CSS -->

        <div class="space-y-12">
          <!-- Nova Paleta de Cores Moderna -->
          <div>
            <h3 class="mb-6 text-2xl font-bold text-fg">
              🎨 Paleta de Cores Moderna e Profissional
            </h3>
            <p class="mb-6 text-base leading-relaxed text-fg-secondary">
              Paleta de 5 cores usada em SaaS e design systems de alto padrão, compatível com WCAG
              2.1 AA.
            </p>
            <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
              <!-- Azul Real - Primária -->
              <div
                class="rounded-xl border-2 border-border bg-bg p-6 shadow-lg transition-all hover:scale-105 hover:shadow-xl"
              >
                <div class="mb-4 h-24 w-full rounded-lg bg-primary-600 shadow-md"></div>
                <h4 class="mb-2 text-lg font-bold text-fg">Azul Real</h4>
                <code class="mb-2 block text-sm font-mono text-primary-600">#2563EB</code>
                <code class="mb-2 block text-xs font-mono text-fg-tertiary">brand-600</code>
                <p class="text-xs leading-relaxed text-fg-secondary">
                  Tecnologia, confiança e estabilidade. Cor primária.
                </p>
              </div>

              <!-- Cinza Carvão - Neutro Escuro -->
              <div
                class="rounded-xl border-2 border-border bg-bg p-6 shadow-lg transition-all hover:scale-105 hover:shadow-xl"
              >
                <div class="mb-4 h-24 w-full rounded-lg bg-gray-900 shadow-md"></div>
                <h4 class="mb-2 text-lg font-bold text-fg">Cinza Carvão</h4>
                <code class="mb-2 block text-sm font-mono text-gray-600">#1E1E1E</code>
                <code class="mb-2 block text-xs font-mono text-fg-tertiary">gray-900</code>
                <p class="text-xs leading-relaxed text-fg-secondary">
                  Fundo escuro neutro para dark mode.
                </p>
              </div>

              <!-- Branco Gelo - Neutro Claro -->
              <div
                class="rounded-xl border-2 border-border bg-bg p-6 shadow-lg transition-all hover:scale-105 hover:shadow-xl"
              >
                <div
                  class="mb-4 h-24 w-full rounded-lg bg-gray-50 border-2 border-gray-200 shadow-md"
                ></div>
                <h4 class="mb-2 text-lg font-bold text-fg">Branco Gelo</h4>
                <code class="mb-2 block text-sm font-mono text-gray-600">#F9FAFB</code>
                <code class="mb-2 block text-xs font-mono text-fg-tertiary">gray-50</code>
                <p class="text-xs leading-relaxed text-fg-secondary">
                  Clareza visual e contraste suave.
                </p>
              </div>

              <!-- Verde Esmeralda - Sucesso -->
              <div
                class="rounded-xl border-2 border-border bg-bg p-6 shadow-lg transition-all hover:scale-105 hover:shadow-xl"
              >
                <div class="mb-4 h-24 w-full rounded-lg bg-success-600 shadow-md"></div>
                <h4 class="mb-2 text-lg font-bold text-fg">Verde Esmeralda</h4>
                <code class="mb-2 block text-sm font-mono text-success-600">#10B981</code>
                <code class="mb-2 block text-xs font-mono text-fg-tertiary">success-600</code>
                <p class="text-xs leading-relaxed text-fg-secondary">
                  Eficiência e sustentabilidade.
                </p>
              </div>

              <!-- Âmbar Quente - Aviso -->
              <div
                class="rounded-xl border-2 border-border bg-bg p-6 shadow-lg transition-all hover:scale-105 hover:shadow-xl"
              >
                <div class="mb-4 h-24 w-full rounded-lg bg-warning-600 shadow-md"></div>
                <h4 class="mb-2 text-lg font-bold text-fg">Âmbar Quente</h4>
                <code class="mb-2 block text-sm font-mono text-warning-600">#F59E0B</code>
                <code class="mb-2 block text-xs font-mono text-fg-tertiary">warning-600</code>
                <p class="text-xs leading-relaxed text-fg-secondary">Avisos sem agressividade.</p>
              </div>
            </div>
          </div>

          <!-- Cores Semânticas -->
          <div>
            <h3 class="mb-6 text-2xl font-bold text-fg">Cores Semânticas (via CSS Variables)</h3>
            <p class="mb-6 text-base leading-relaxed text-fg-secondary">
              Tokens semânticos que mapeiam intenção para valores primitivos, adaptando-se
              automaticamente ao tema claro/escuro.
            </p>

            <!-- Backgrounds -->
            <div class="mb-8">
              <h4 class="mb-4 text-lg font-semibold text-fg">Backgrounds</h4>
              <div class="grid gap-4 md:grid-cols-3">
                <div class="rounded-lg border border-border p-4">
                  <div class="mb-2 h-16 w-full rounded border border-border bg-bg"></div>
                  <code class="text-xs text-fg-secondary">bg-bg</code>
                  <div class="mt-1 text-xs font-mono text-fg-tertiary">var(--color-bg)</div>
                  <p class="mt-1 text-xs text-fg-tertiary">
                    Branco Gelo (light) / Cinza Carvão (dark)
                  </p>
                </div>
                <div class="rounded-lg border border-border p-4">
                  <div class="mb-2 h-16 w-full rounded bg-bg-secondary"></div>
                  <code class="text-xs text-fg-secondary">bg-bg-secondary</code>
                  <div class="mt-1 text-xs font-mono text-fg-tertiary">
                    var(--color-bg-secondary)
                  </div>
                </div>
                <div class="rounded-lg border border-border p-4">
                  <div class="mb-2 h-16 w-full rounded bg-bg-tertiary"></div>
                  <code class="text-xs text-fg-secondary">bg-bg-tertiary</code>
                  <div class="mt-1 text-xs font-mono text-fg-tertiary">
                    var(--color-bg-tertiary)
                  </div>
                </div>
              </div>
            </div>

            <!-- Textos -->
            <div class="mb-8">
              <h4 class="mb-4 text-lg font-semibold text-fg">Textos</h4>
              <div class="grid gap-4 md:grid-cols-3">
                <div class="rounded-lg border border-border p-4">
                  <div
                    class="mb-2 h-16 w-full rounded text-fg flex items-center justify-center font-medium"
                  >
                    Texto Principal
                  </div>
                  <code class="text-xs text-fg-secondary">text-fg</code>
                  <div class="mt-1 text-xs font-mono text-fg-tertiary">var(--color-fg)</div>
                </div>
                <div class="rounded-lg border border-border p-4">
                  <div
                    class="mb-2 h-16 w-full rounded text-fg-secondary flex items-center justify-center font-medium"
                  >
                    Texto Secundário
                  </div>
                  <code class="text-xs text-fg-secondary">text-fg-secondary</code>
                  <div class="mt-1 text-xs font-mono text-fg-tertiary">
                    var(--color-fg-secondary)
                  </div>
                </div>
                <div class="rounded-lg border border-border p-4">
                  <div
                    class="mb-2 h-16 w-full rounded text-fg-tertiary flex items-center justify-center font-medium"
                  >
                    Texto Terciário
                  </div>
                  <code class="text-xs text-fg-secondary">text-fg-tertiary</code>
                  <div class="mt-1 text-xs font-mono text-fg-tertiary">
                    var(--color-fg-tertiary)
                  </div>
                </div>
              </div>
            </div>

            <!-- Bordas e Estados -->
            <div class="mb-8">
              <h4 class="mb-4 text-lg font-semibold text-fg">Bordas e Estados</h4>
              <div class="grid gap-4 md:grid-cols-3">
                <div class="rounded-lg border border-border p-4">
                  <div class="mb-2 h-16 w-full rounded border-2 border-border"></div>
                  <code class="text-xs text-fg-secondary">border-border</code>
                  <div class="mt-1 text-xs font-mono text-fg-tertiary">var(--color-border)</div>
                </div>
                <div class="rounded-lg border border-border p-4">
                  <div class="mb-2 h-16 w-full rounded bg-muted"></div>
                  <code class="text-xs text-fg-secondary">bg-muted</code>
                  <div class="mt-1 text-xs font-mono text-fg-tertiary">var(--color-muted)</div>
                </div>
                <div class="rounded-lg border border-border p-4">
                  <div class="mb-2 h-16 w-full rounded border-2 border-border-secondary"></div>
                  <code class="text-xs text-fg-secondary">border-border-secondary</code>
                  <div class="mt-1 text-xs font-mono text-fg-tertiary">
                    var(--color-border-secondary)
                  </div>
                </div>
              </div>
            </div>

            <!-- Ações e Estados -->
            <div>
              <h4 class="mb-4 text-lg font-semibold text-fg">Ações e Estados</h4>
              <div class="grid gap-4 md:grid-cols-3 lg:grid-cols-5">
                <div class="rounded-lg border border-border p-4">
                  <div
                    class="mb-2 h-16 w-full rounded bg-primary flex items-center justify-center text-white font-medium"
                  >
                    Primary
                  </div>
                  <code class="text-xs text-fg-secondary">bg-primary</code>
                  <div class="mt-1 text-xs font-mono text-fg-tertiary">var(--color-primary)</div>
                  <p class="mt-1 text-xs text-fg-tertiary">Azul Real (#2563EB)</p>
                </div>
                <div class="rounded-lg border border-border p-4">
                  <div
                    class="mb-2 h-16 w-full rounded bg-success flex items-center justify-center text-white font-medium"
                  >
                    Success
                  </div>
                  <code class="text-xs text-fg-secondary">bg-success</code>
                  <div class="mt-1 text-xs font-mono text-fg-tertiary">var(--color-success)</div>
                  <p class="mt-1 text-xs text-fg-tertiary">Verde Esmeralda (#10B981)</p>
                </div>
                <div class="rounded-lg border border-border p-4">
                  <div
                    class="mb-2 h-16 w-full rounded bg-warning flex items-center justify-center text-white font-medium"
                  >
                    Warning
                  </div>
                  <code class="text-xs text-fg-secondary">bg-warning</code>
                  <div class="mt-1 text-xs font-mono text-fg-tertiary">var(--color-warning)</div>
                  <p class="mt-1 text-xs text-fg-tertiary">Âmbar Quente (#F59E0B)</p>
                </div>
                <div class="rounded-lg border border-border p-4">
                  <div
                    class="mb-2 h-16 w-full rounded bg-error flex items-center justify-center text-white font-medium"
                  >
                    Error
                  </div>
                  <code class="text-xs text-fg-secondary">bg-error</code>
                  <div class="mt-1 text-xs font-mono text-fg-tertiary">var(--color-error)</div>
                </div>
                <div class="rounded-lg border border-border p-4">
                  <div
                    class="mb-2 h-16 w-full rounded bg-info flex items-center justify-center text-white font-medium"
                  >
                    Info
                  </div>
                  <code class="text-xs text-fg-secondary">bg-info</code>
                  <div class="mt-1 text-xs font-mono text-fg-tertiary">var(--color-info)</div>
                  <p class="mt-1 text-xs text-fg-tertiary">Azul Real</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Cores de Estado -->
          <div>
            <h3 class="mb-6 text-2xl font-bold text-fg">Cores de Estado (Tailwind Classes)</h3>
            <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <div class="rounded-lg border border-border p-4">
                <div class="mb-2 flex gap-2">
                  <div class="h-12 flex-1 rounded bg-primary-600" title="#2563EB - Azul Real"></div>
                  <div class="h-12 flex-1 rounded bg-primary-500"></div>
                  <div class="h-12 flex-1 rounded bg-primary-400"></div>
                </div>
                <code class="text-xs text-fg-secondary">primary-*</code>
                <div class="mt-1 text-xs font-mono text-fg-tertiary">Azul Real (#2563EB)</div>
              </div>
              <div class="rounded-lg border border-border p-4">
                <div class="mb-2 flex gap-2">
                  <div
                    class="h-12 flex-1 rounded bg-success-600"
                    title="#10B981 - Verde Esmeralda"
                  ></div>
                  <div class="h-12 flex-1 rounded bg-success-500"></div>
                  <div class="h-12 flex-1 rounded bg-success-400"></div>
                </div>
                <code class="text-xs text-fg-secondary">success-*</code>
                <div class="mt-1 text-xs font-mono text-fg-tertiary">Verde Esmeralda (#10B981)</div>
              </div>
              <div class="rounded-lg border border-border p-4">
                <div class="mb-2 flex gap-2">
                  <div
                    class="h-12 flex-1 rounded bg-warning-600"
                    title="#F59E0B - Âmbar Quente"
                  ></div>
                  <div class="h-12 flex-1 rounded bg-warning-500"></div>
                  <div class="h-12 flex-1 rounded bg-warning-400"></div>
                </div>
                <code class="text-xs text-fg-secondary">warning-*</code>
                <div class="mt-1 text-xs font-mono text-fg-tertiary">Âmbar Quente (#F59E0B)</div>
              </div>
              <div class="rounded-lg border border-border p-4">
                <div class="mb-2 flex gap-2">
                  <div class="h-12 flex-1 rounded bg-danger-600"></div>
                  <div class="h-12 flex-1 rounded bg-danger-500"></div>
                  <div class="h-12 flex-1 rounded bg-danger-400"></div>
                </div>
                <code class="text-xs text-fg-secondary">danger-*</code>
                <div class="mt-1 text-sm font-mono text-fg-tertiary">var(--color-danger-*)</div>
              </div>
            </div>
          </div>

          <!-- Tipografia -->
          <div>
            <h3 class="mb-6 text-2xl font-bold text-fg">Tipografia (Classes DS)</h3>
            <div class="space-y-4 rounded-lg border border-border p-6">
              <div>
                <p class="ds-text-h1 text-fg">Heading 1 - ds-text-h1</p>
                <code class="text-xs text-fg-secondary">var(--ds-text-h1)</code>
              </div>
              <div>
                <p class="ds-text-h2 text-fg">Heading 2 - ds-text-h2</p>
                <code class="text-xs text-fg-secondary">var(--ds-text-h2)</code>
              </div>
              <div>
                <p class="ds-text-h3 text-fg">Heading 3 - ds-text-h3</p>
                <code class="text-xs text-fg-secondary">var(--ds-text-h3)</code>
              </div>
              <div>
                <p class="ds-text-body text-fg">Body - ds-text-body</p>
                <code class="text-xs text-fg-secondary">var(--ds-text-body)</code>
              </div>
              <div>
                <p class="ds-text-body-sm text-fg">Body Small - ds-text-body-sm</p>
                <code class="text-xs text-fg-secondary">var(--ds-text-body-sm)</code>
              </div>
              <div>
                <p class="ds-text-caption text-fg">Caption - ds-text-caption</p>
                <code class="text-xs text-fg-secondary">var(--ds-text-caption)</code>
              </div>
            </div>
          </div>

          <!-- Espaçamentos -->
          <div>
            <h3 class="mb-6 text-2xl font-bold text-fg">Espaçamentos (Tailwind)</h3>
            <div class="space-y-4 rounded-lg border border-border p-6">
              <div class="flex items-center gap-4">
                <div class="bg-primary-200 rounded" style="padding: var(--spacing-1)"></div>
                <code class="text-sm text-fg-secondary">p-1 (4px / var(--spacing-1))</code>
              </div>
              <div class="flex items-center gap-4">
                <div class="bg-primary-300 rounded" style="padding: var(--spacing-2)"></div>
                <code class="text-sm text-fg-secondary">p-2 (8px / var(--spacing-2))</code>
              </div>
              <div class="flex items-center gap-4">
                <div class="bg-primary-400 rounded" style="padding: var(--spacing-4)"></div>
                <code class="text-sm text-fg-secondary">p-4 (16px / var(--spacing-4))</code>
              </div>
              <div class="flex items-center gap-4">
                <div class="bg-primary-500 rounded" style="padding: var(--spacing-6)"></div>
                <code class="text-sm text-fg-secondary">p-6 (24px / var(--spacing-6))</code>
              </div>
              <div class="flex items-center gap-4">
                <div class="bg-primary-600 rounded" style="padding: var(--spacing-8)"></div>
                <code class="text-sm text-fg-secondary">p-8 (32px / var(--spacing-8))</code>
              </div>
            </div>
            <p class="mt-4 text-sm text-fg-secondary">
              💡 Todos os espaçamentos vêm de tokens CSS primitivos (--spacing-*)
            </p>
          </div>
        </div>

        <!-- Validação de Dark Mode -->

        <div class="space-y-8">
          <div class="rounded-lg border-2 border-primary-200 bg-primary-50 p-6">
            <div class="mb-4 flex items-center justify-between">
              <div>
                <h4 class="text-lg font-bold text-fg">Alternar Tema</h4>
                <p class="text-sm text-fg-secondary">
                  Use o botão no header ou clique abaixo para alternar entre tema claro e escuro
                </p>
              </div>
              <TorqBtn variant="primary" @click="toggle">
                {{ isDark ? "☀️ Modo Claro" : "🌙 Modo Escuro" }}
              </TorqBtn>
            </div>
            <div class="mt-4 rounded border border-border bg-bg p-4">
              <div class="font-mono text-xs text-fg-secondary">
                data-theme:
                <strong class="text-fg">{{ isDark ? '"dark"' : "não definido (light)" }}</strong>
              </div>
            </div>
          </div>

          <div class="grid gap-6 md:grid-cols-2">
            <div class="rounded-lg border border-border bg-bg p-6">
              <h5 class="mb-2 font-bold text-fg">Background Principal</h5>
              <div class="mb-2 h-12 w-full rounded bg-bg"></div>
              <code class="text-xs text-fg-secondary">bg-bg</code>
              <p class="mt-2 text-xs text-fg-tertiary">
                Branco Gelo (#F9FAFB) → Cinza Carvão (#1E1E1E)
              </p>
            </div>
            <div class="rounded-lg border border-border bg-bg-secondary p-6">
              <h5 class="mb-2 font-bold text-fg">Background Secundário</h5>
              <div class="mb-2 h-12 w-full rounded bg-bg-secondary"></div>
              <code class="text-xs text-fg-secondary">bg-bg-secondary</code>
              <p class="mt-2 text-xs text-fg-tertiary">Cinza claro → Cinza médio (dark)</p>
            </div>
            <div class="rounded-lg border border-border p-6">
              <h5 class="mb-2 font-bold text-fg">Texto Principal</h5>
              <p class="text-fg">Este é um texto usando text-fg</p>
              <code class="text-xs text-fg-secondary">text-fg</code>
              <p class="mt-2 text-xs text-fg-tertiary">
                Cinza escuro (light) → Branco/cinza claro (dark)
              </p>
            </div>
            <div class="rounded-lg border border-border p-6">
              <h5 class="mb-2 font-bold text-fg">Texto Secundário</h5>
              <p class="text-fg-secondary">Este é um texto usando text-fg-secondary</p>
              <code class="text-xs text-fg-secondary">text-fg-secondary</code>
              <p class="mt-2 text-xs text-fg-tertiary">
                Deve mudar de cinza médio (light) para cinza médio claro (dark)
              </p>
            </div>
          </div>

          <div class="rounded-lg border-2 border-success-200 bg-success-50 p-6">
            <h5 class="mb-4 font-bold text-fg">✅ Checklist Dark Mode</h5>
            <ul class="space-y-2 text-sm text-fg-secondary">
              <li class="flex items-center gap-2">
                <span>✓</span>
                <span>Variáveis CSS mudam quando data-theme="dark" é aplicado</span>
              </li>
              <li class="flex items-center gap-2">
                <span>✓</span>
                <span>Componentes adaptam cores automaticamente</span>
              </li>
              <li class="flex items-center gap-2">
                <span>✓</span>
                <span>Estado persiste no localStorage</span>
              </li>
              <li class="flex items-center gap-2">
                <span>✓</span>
                <span>Transição suave entre temas</span>
              </li>
            </ul>
          </div>
        </div>

        <!-- Validação de Componentes -->

        <div class="space-y-12">
          <!-- Botões -->
          <div>
            <h3 class="mb-6 text-2xl font-bold text-fg">TorqBtn - Botões</h3>
            <div class="space-y-6 rounded-lg border border-border p-6">
              <div>
                <h4 class="mb-3 font-semibold text-fg">Variantes</h4>
                <div class="flex flex-wrap gap-3">
                  <TorqBtn variant="primary">Primary</TorqBtn>
                  <TorqBtn variant="secondary">Secondary</TorqBtn>
                  <TorqBtn variant="ghost">Ghost</TorqBtn>
                  <TorqBtn variant="success">Success</TorqBtn>
                  <TorqBtn variant="warning">Warning</TorqBtn>
                  <TorqBtn variant="danger">Danger</TorqBtn>
                  <TorqBtn variant="info">Info</TorqBtn>
                </div>
              </div>
              <div>
                <h4 class="mb-3 font-semibold text-fg">Estados</h4>
                <div class="flex flex-wrap gap-3">
                  <TorqBtn variant="primary">Normal</TorqBtn>
                  <TorqBtn variant="primary" :loading="true">Carregando</TorqBtn>
                  <TorqBtn variant="primary" :disabled="true">Desabilitado</TorqBtn>
                </div>
              </div>
              <div>
                <h4 class="mb-3 font-semibold text-fg">Tamanhos</h4>
                <div class="flex flex-wrap items-center gap-3">
                  <TorqBtn size="sm">Pequeno</TorqBtn>
                  <TorqBtn size="md">Médio</TorqBtn>
                  <TorqBtn size="lg">Grande</TorqBtn>
                </div>
              </div>
            </div>
          </div>

          <!-- Inputs -->
          <div>
            <h3 class="mb-6 text-2xl font-bold text-fg">TorqInput - Campos de Entrada</h3>
            <div class="space-y-6 rounded-lg border border-border p-6">
              <TorqInput label="Nome" placeholder="Digite seu nome" />
              <TorqInput label="Email" type="email" placeholder="seu@email.com" :required="true" />
              <TorqInput label="Campo Desabilitado" placeholder="Não editável" :disabled="true" />
            </div>
          </div>

          <!-- TextField -->
          <div>
            <h3 class="mb-6 text-2xl font-bold text-fg">
              TorqTextField - Campos de Texto Formatados
            </h3>
            <div class="space-y-6 rounded-lg border border-border p-6">
              <TorqTextField
                label="CPF"
                hint="Com formatação automática"
                cpf
                :habilitado="true"
                :clearable="true"
              />
              <TorqTextField
                label="Telefone"
                hint="Com máscara de telefone"
                :habilitado="true"
                :clearable="true"
              />
              <TorqTextField label="Campo Obrigatório" :obrigatorio="true" :habilitado="true" />
            </div>
          </div>

          <!-- ComboField -->
          <div>
            <h3 class="mb-6 text-2xl font-bold text-fg">TorqComboField - Seleção</h3>
            <div class="space-y-6 rounded-lg border border-border p-6">
              <TorqComboField
                label="Cidade"
                hint="Selecione uma cidade"
                :itens="cities"
                item-text="nome"
                item-value="id"
                :habilitado="true"
                :clearable="true"
              />
            </div>
          </div>

          <!-- Cards -->
          <div>
            <h3 class="mb-6 text-2xl font-bold text-fg">TorqCard - Cards</h3>
            <div class="grid gap-6 md:grid-cols-2">
              <TorqCard title="Card Básico">
                <p class="text-fg-secondary">
                  Este é um card básico com título e padding padrão (sm)
                </p>
              </TorqCard>
              <TorqCard title="Card com Subtítulo" subtitle="Subtítulo do card" padding="lg">
                <template #media>
                  <div
                    class="h-32 bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center"
                  >
                    <TorqIcon icon="mdi:image" :size="48" class="text-white opacity-75" />
                  </div>
                </template>
                <p class="text-fg-secondary">
                  Card com título, subtítulo, padding grande e slot media
                </p>
              </TorqCard>
            </div>
          </div>

          <!-- Alerts -->
          <div>
            <h3 class="mb-6 text-2xl font-bold text-fg">TorqAlert - Alertas</h3>
            <div class="space-y-4 rounded-lg border border-border p-6">
              <TorqAlert variant="success">Mensagem de sucesso</TorqAlert>
              <TorqAlert variant="error">Mensagem de erro</TorqAlert>
              <TorqAlert variant="warning">Mensagem de aviso</TorqAlert>
              <TorqAlert variant="info">Mensagem informativa</TorqAlert>
            </div>
          </div>

          <!-- Chips (ex-badges) -->
          <div>
            <h3 class="mb-6 text-2xl font-bold text-fg">TorqChip - Chips</h3>
            <div class="space-y-4 rounded-lg border border-border p-6">
              <div class="flex flex-wrap gap-3">
                <TorqChip label="Primary" variant="primary" />
                <TorqChip label="Success" variant="success" />
                <TorqChip label="Warning" variant="warning" />
                <TorqChip label="Danger" variant="danger" />
                <TorqChip label="Info" variant="info" />
                <TorqChip label="Default" variant="default" />
              </div>
            </div>
          </div>

          <!-- Resumo -->
          <div class="rounded-lg border-2 border-success-200 bg-success-50 p-6">
            <h5 class="mb-4 font-bold text-fg">✅ Checklist Componentes</h5>
            <ul class="grid gap-2 text-sm text-fg-secondary md:grid-cols-2">
              <li class="flex items-center gap-2">
                <span>✓</span>
                <span>TorqBtn renderiza todas as variantes corretamente</span>
              </li>
              <li class="flex items-center gap-2">
                <span>✓</span>
                <span>TorqInput funciona e valida</span>
              </li>
              <li class="flex items-center gap-2">
                <span>✓</span>
                <span>TorqTextField formata corretamente</span>
              </li>
              <li class="flex items-center gap-2">
                <span>✓</span>
                <span>TorqComboField permite seleção</span>
              </li>
              <li class="flex items-center gap-2">
                <span>✓</span>
                <span>TorqCard exibe conteúdo corretamente</span>
              </li>
              <li class="flex items-center gap-2">
                <span>✓</span>
                <span>TorqAlert mostra mensagens adequadas</span>
              </li>
              <li class="flex items-center gap-2">
                <span>✓</span>
                <span>TorqChip exibe variantes</span>
              </li>
              <li class="flex items-center gap-2">
                <span>✓</span>
                <span>Todos os componentes usam tokens CSS corretamente</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Toolbar Page -->
      <div v-else-if="currentComponent === 'toolbar-page'" class="mb-16">
        <!-- Navigation Bar -->
        <TorqCard class="mb-6 border-2 border-primary-100 bg-primary-50">
          <div class="flex items-center justify-between gap-4">
            <TorqBtn
              variant="secondary"
              size="sm"
              class="transition-all hover:scale-105"
              @click="currentComponent = 'overview'"
            >
              ← Voltar para Home
            </TorqBtn>
            <TorqChip
              :label="`${toolbarPageItemsCount} itens • Modo: ${toolbarPageViewMode}`"
              variant="info"
            />
          </div>
        </TorqCard>

        <!-- Main Toolbar -->
        <TorqToolbar
          title="Gestão de Projetos"
          variant="elevated"
          :bordered="true"
          :sticky="true"
          :dense="toolbarPageToolbar.dense.value"
          class="mb-6"
        >
          <template #left>
            <div class="flex items-center gap-3">
              <TorqIcon
                icon="mdi:folder-multiple"
                :size="24"
                class="text-primary-600 dark:text-primary-400"
              />
              <div class="flex flex-col">
                <span class="text-sm font-semibold text-gray-900 dark:text-gray-100"
                  >Gestão de Projetos</span
                >
                <span class="text-xs text-gray-500 dark:text-gray-400"
                  >{{ toolbarPageItemsCount }} projetos disponíveis</span
                >
              </div>
            </div>
            <div class="flex items-center gap-2 ml-4">
              <TorqChip
                :label="
                  toolbarPageSelectedStatus === 'all'
                    ? 'Todos'
                    : toolbarPageSelectedStatus === 'active'
                      ? 'Ativos'
                      : toolbarPageSelectedStatus === 'archived'
                        ? 'Arquivados'
                        : 'Rascunhos'
                "
                :variant="
                  toolbarPageSelectedStatus === 'all'
                    ? 'primary'
                    : toolbarPageSelectedStatus === 'active'
                      ? 'success'
                      : toolbarPageSelectedStatus === 'archived'
                        ? 'secondary'
                        : 'warning'
                "
                class="cursor-pointer transition-all hover:scale-105"
                @click="
                  toolbarPageSelectedStatus =
                    toolbarPageSelectedStatus === 'all'
                      ? 'active'
                      : toolbarPageSelectedStatus === 'active'
                        ? 'archived'
                        : toolbarPageSelectedStatus === 'archived'
                          ? 'draft'
                          : 'all'
                "
              />
            </div>
          </template>

          <template #search>
            <div class="relative w-full max-w-md">
              <TorqTextField
                v-model="toolbarPageToolbar.searchQuery.value"
                placeholder="Buscar projetos, clientes, tags..."
                class="w-full"
                size="sm"
              >
                <template #prepend>
                  <TorqIcon icon="mdi:magnify" :size="18" class="text-gray-400" />
                </template>
              </TorqTextField>
              <div
                v-if="toolbarPageToolbar.hasSearch.value"
                class="absolute right-3 top-1/2 -translate-y-1/2"
              >
                <TorqBtn
                  variant="ghost"
                  size="xs"
                  aria-label="Limpar busca"
                  @click="toolbarPageToolbar.clearSearch()"
                >
                  <TorqIcon icon="mdi:close" :size="14" />
                </TorqBtn>
              </div>
            </div>
          </template>

          <template #actions>
            <!-- View Mode Buttons -->
            <div class="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
              <TorqBtn
                variant="ghost"
                size="sm"
                :class="
                  toolbarPageViewMode === 'grid'
                    ? 'bg-white dark:bg-gray-700 text-primary-600 dark:text-primary-400 shadow-sm'
                    : ''
                "
                aria-label="Visualização em grade"
                @click="toolbarPageViewMode = 'grid'"
              >
                <TorqIcon icon="mdi:view-grid" :size="18" />
              </TorqBtn>
              <TorqBtn
                variant="ghost"
                size="sm"
                :class="
                  toolbarPageViewMode === 'list'
                    ? 'bg-white dark:bg-gray-700 text-primary-600 dark:text-primary-400 shadow-sm'
                    : ''
                "
                aria-label="Visualização em lista"
                @click="toolbarPageViewMode = 'list'"
              >
                <TorqIcon icon="mdi:view-list" :size="18" />
              </TorqBtn>
              <TorqBtn
                variant="ghost"
                size="sm"
                :class="
                  toolbarPageViewMode === 'kanban'
                    ? 'bg-white dark:bg-gray-700 text-primary-600 dark:text-primary-400 shadow-sm'
                    : ''
                "
                aria-label="Visualização Kanban"
                @click="toolbarPageViewMode = 'kanban'"
              >
                <TorqIcon icon="mdi:view-kanban" :size="18" />
              </TorqBtn>
            </div>

            <div class="h-6 w-px bg-gray-300 dark:bg-gray-600"></div>

            <!-- Action Buttons -->
            <TorqBtn
              variant="ghost"
              size="sm"
              aria-label="Filtrar"
              @click="toolbarPageActions.executeAction('filter')"
            >
              <TorqIcon icon="mdi:filter" :size="18" class="mr-1.5" />
              Filtrar
            </TorqBtn>
            <TorqBtn
              variant="ghost"
              size="sm"
              aria-label="Ordenar"
              @click="toolbarPageActions.executeAction('sort')"
            >
              <TorqIcon icon="mdi:sort" :size="18" class="mr-1.5" />
              Ordenar
            </TorqBtn>
            <div class="h-6 w-px bg-gray-300 dark:bg-gray-600"></div>
            <TorqBtn
              variant="primary"
              size="sm"
              @click="toolbarPageActions.executeAction('new-item')"
            >
              <TorqIcon icon="mdi:plus" :size="18" class="mr-1.5" />
              Novo Projeto
            </TorqBtn>
            <TorqBtn
              variant="secondary"
              size="sm"
              @click="toolbarPageActions.executeAction('export')"
            >
              <TorqIcon icon="mdi:download" :size="18" class="mr-1.5" />
              Exportar
            </TorqBtn>

            <!-- Notifications -->
            <div class="relative ml-2">
              <TorqBtn
                variant="ghost"
                size="sm"
                aria-label="Notificações"
                @click="alert(`${toolbarPageNotifications} notificações novas`)"
              >
                <TorqIcon icon="mdi:bell" :size="18" />
                <span
                  v-if="toolbarPageNotifications > 0"
                  class="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-danger-600 text-xs font-bold text-white"
                >
                  {{ toolbarPageNotifications > 9 ? "9+" : toolbarPageNotifications }}
                </span>
              </TorqBtn>
            </div>

            <!-- More Actions Menu -->
            <TorqBtn
              variant="ghost"
              size="sm"
              aria-label="Mais opções"
              @click="alert('Mais opções')"
            >
              <TorqIcon icon="mdi:dots-vertical" :size="18" />
            </TorqBtn>
          </template>

          <template #density>
            <TorqBtn
              variant="ghost"
              size="sm"
              aria-label="Alternar densidade"
              @click="toolbarPageToolbar.toggleDensity()"
            >
              <TorqIcon
                :icon="toolbarPageToolbar.dense.value ? 'mdi:chevron-up' : 'mdi:chevron-down'"
                :size="18"
              />
            </TorqBtn>
          </template>
        </TorqToolbar>

        <!-- Page Content -->
        <div class="space-y-6">
          <!-- Stats Cards -->
          <div class="grid gap-6 md:grid-cols-4">
            <TorqCard class="border-l-4 border-l-primary-600">
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-sm font-medium text-gray-500 dark:text-gray-400">
                    Total de Projetos
                  </p>
                  <p class="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    {{ toolbarPageItemsCount }}
                  </p>
                </div>
                <div class="rounded-lg bg-primary-100 dark:bg-primary-900 p-3">
                  <TorqIcon
                    icon="mdi:folder-multiple"
                    :size="24"
                    class="text-primary-600 dark:text-primary-400"
                  />
                </div>
              </div>
            </TorqCard>

            <TorqCard class="border-l-4 border-l-success-600">
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-sm font-medium text-gray-500 dark:text-gray-400">
                    Projetos Ativos
                  </p>
                  <p class="text-2xl font-bold text-gray-900 dark:text-gray-100">892</p>
                </div>
                <div class="rounded-lg bg-success-100 dark:bg-success-900 p-3">
                  <TorqIcon
                    icon="mdi:check-circle"
                    :size="24"
                    class="text-success-600 dark:text-success-400"
                  />
                </div>
              </div>
            </TorqCard>

            <TorqCard class="border-l-4 border-l-warning-600">
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-sm font-medium text-gray-500 dark:text-gray-400">Em Progresso</p>
                  <p class="text-2xl font-bold text-gray-900 dark:text-gray-100">234</p>
                </div>
                <div class="rounded-lg bg-warning-100 dark:bg-warning-900 p-3">
                  <TorqIcon
                    icon="mdi:clock-outline"
                    :size="24"
                    class="text-warning-600 dark:text-warning-400"
                  />
                </div>
              </div>
            </TorqCard>

            <TorqCard class="border-l-4 border-l-info-600">
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-sm font-medium text-gray-500 dark:text-gray-400">Pendentes</p>
                  <p class="text-2xl font-bold text-gray-900 dark:text-gray-100">121</p>
                </div>
                <div class="rounded-lg bg-info-100 dark:bg-info-900 p-3">
                  <TorqIcon
                    icon="mdi:alert-circle"
                    :size="24"
                    class="text-info-600 dark:text-info-400"
                  />
                </div>
              </div>
            </TorqCard>
          </div>

          <!-- Main Content Area -->
          <TorqCard padding="lg" class="shadow-lg">
            <div class="space-y-6">
              <div class="flex items-center justify-between">
                <h2 class="text-xl font-bold text-gray-900 dark:text-gray-100">
                  Projetos
                  <span class="ml-2 text-sm font-normal text-gray-500 dark:text-gray-400">
                    ({{
                      toolbarPageViewMode === "grid"
                        ? "Grade"
                        : toolbarPageViewMode === "list"
                          ? "Lista"
                          : "Kanban"
                    }})
                  </span>
                </h2>
                <TorqChip
                  :label="
                    toolbarPageToolbar.hasSearch.value
                      ? `Busca: '${toolbarPageToolbar.searchQuery.value}'`
                      : 'Sem filtros aplicados'
                  "
                  :variant="toolbarPageToolbar.hasSearch.value ? 'info' : 'default'"
                  size="sm"
                />
              </div>

              <!-- Content based on view mode -->
              <div
                v-if="toolbarPageViewMode === 'grid'"
                class="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
              >
                <TorqCard v-for="i in 6" :key="i">
                  <div class="space-y-3">
                    <div class="flex items-center gap-2">
                      <div
                        class="h-10 w-10 rounded-lg bg-primary-100 dark:bg-primary-900 flex items-center justify-center"
                      >
                        <TorqIcon
                          icon="mdi:folder"
                          :size="20"
                          class="text-primary-600 dark:text-primary-400"
                        />
                      </div>
                      <div>
                        <h3 class="font-semibold text-gray-900 dark:text-gray-100">
                          Projeto {{ i }}
                        </h3>
                        <p class="text-xs text-gray-500 dark:text-gray-400">Cliente {{ i }}</p>
                      </div>
                    </div>
                    <TorqChip label="Ativo" variant="success" size="sm" />
                    <p class="text-sm text-gray-600 dark:text-gray-400">
                      Descrição do projeto com algumas informações relevantes...
                    </p>
                    <div class="flex items-center gap-2 pt-2">
                      <TorqAvatar size="sm" label="A" />
                      <TorqAvatar size="sm" label="B" />
                      <TorqAvatar size="sm" label="C" />
                      <span class="ml-auto text-xs text-gray-500 dark:text-gray-400"
                        >3 membros</span
                      >
                    </div>
                  </div>
                </TorqCard>
              </div>

              <div v-else-if="toolbarPageViewMode === 'list'" class="space-y-2">
                <TorqCard
                  v-for="i in 8"
                  :key="i"
                  class="transition-all hover:shadow-md cursor-pointer"
                >
                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-4 flex-1">
                      <h3 class="font-semibold text-gray-900 dark:text-gray-100">
                        Projeto {{ i }}
                      </h3>
                      <p class="text-sm text-gray-500 dark:text-gray-400">
                        Cliente {{ i }} • Última atualização: há {{ i }} dias
                      </p>
                    </div>
                    <div class="flex items-center gap-3">
                      <TorqChip label="Ativo" variant="success" size="sm" />
                      <TorqBtn variant="ghost" size="sm">
                        <TorqIcon icon="mdi:chevron-right" :size="18" />
                      </TorqBtn>
                    </div>
                  </div>
                </TorqCard>
              </div>

              <div v-else class="grid grid-cols-3 gap-4">
                <div class="space-y-3">
                  <h3
                    class="font-semibold text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2"
                  >
                    <TorqChip label="A Fazer" variant="secondary" size="sm" />
                  </h3>
                  <TorqCard
                    v-for="i in 3"
                    :key="`todo-${i}`"
                    padding="sm"
                    class="cursor-pointer hover:shadow-md"
                  >
                    <p class="text-sm font-medium text-gray-900 dark:text-gray-100">
                      Tarefa {{ i }}
                    </p>
                  </TorqCard>
                </div>
                <div class="space-y-3">
                  <h3
                    class="font-semibold text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2"
                  >
                    <TorqChip label="Em Progresso" variant="warning" size="sm" />
                  </h3>
                  <TorqCard
                    v-for="i in 2"
                    :key="`progress-${i}`"
                    padding="sm"
                    class="cursor-pointer hover:shadow-md"
                  >
                    <p class="text-sm font-medium text-gray-900 dark:text-gray-100">
                      Tarefa {{ i }}
                    </p>
                  </TorqCard>
                </div>
                <div class="space-y-3">
                  <h3
                    class="font-semibold text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2"
                  >
                    <TorqChip label="Concluído" variant="success" size="sm" />
                  </h3>
                  <TorqCard
                    v-for="i in 4"
                    :key="`done-${i}`"
                    padding="sm"
                    class="cursor-pointer hover:shadow-md opacity-75"
                  >
                    <p class="text-sm font-medium text-gray-900 dark:text-gray-100 line-through">
                      Tarefa {{ i }}
                    </p>
                  </TorqCard>
                </div>
              </div>
            </div>
          </TorqCard>

          <!-- Info Card -->
          <TorqCard class="border-2 border-primary-200 bg-primary-50 dark:bg-primary-900/20">
            <div class="flex items-start gap-4">
              <TorqIcon
                icon="mdi:information"
                :size="24"
                class="text-primary-600 dark:text-primary-400 flex-shrink-0 mt-0.5"
              />
              <div class="flex-1">
                <h3 class="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  Página de Demonstração do Toolbar
                </h3>
                <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  Esta página demonstra o uso completo do componente
                  <code class="font-mono text-xs bg-white dark:bg-gray-800 px-1.5 py-0.5 rounded"
                    >TorqToolbar</code
                  >
                  em um contexto real de aplicação. O toolbar inclui: busca com debounce, ações
                  personalizadas, controle de visualização, notificações, filtros e muito mais.
                  Experimente interagir com os controles para ver todas as funcionalidades em ação.
                </p>
              </div>
            </div>
          </TorqCard>
        </div>
      </div>

      <!-- DataTable Page -->
      <div v-else-if="currentComponent === 'datatable-page'" class="mb-8 sm:mb-16">
        <!-- Navigation Bar -->
        <TorqCard class="mb-4 sm:mb-6 border-2 border-primary-100 bg-primary-50">
          <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
            <TorqBtn
              variant="secondary"
              size="sm"
              class="transition-all hover:scale-105 w-full sm:w-auto"
              @click="currentComponent = 'overview'"
            >
              ← Voltar para Home
            </TorqBtn>
            <div class="flex flex-wrap items-center gap-2 sm:gap-3 justify-end">
              <TorqChip :label="`${datatablePageData.length} registros`" variant="info" size="sm" />
              <TorqChip
                v-if="datatablePageSelectedRows.length > 0"
                :label="`${datatablePageSelectedRows.length} selecionados`"
                variant="primary"
                size="sm"
              />
            </div>
          </div>
        </TorqCard>

        <!-- Page Header -->
        <div class="mb-4 sm:mb-6 space-y-3 sm:space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
            <div
              class="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-primary-100 dark:bg-primary-900 flex-shrink-0"
            >
              <TorqIcon
                icon="mdi:table"
                :size="20"
                class="sm:w-6 sm:h-6 text-primary-600 dark:text-primary-400"
              />
            </div>
            <div class="min-w-0 flex-1">
              <h1 class="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100 truncate">
                DataTable Completo
              </h1>
              <p class="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1">
                Demonstração de todos os recursos do componente TorqDataTable
              </p>
            </div>
          </div>
        </div>

        <!-- Main DataTable -->
        <TorqCard padding="none" class="mb-4 sm:mb-6 shadow-lg overflow-hidden">
          <div
            class="p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800"
          >
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div class="min-w-0 flex-1">
                <h2 class="text-lg sm:text-xl font-semibold text-gray-900 dark:text-gray-100">
                  Funcionários
                </h2>
                <p class="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Tabela completa com busca, ordenação, seleção, paginação e edição inline
                </p>
              </div>
              <div class="flex flex-wrap items-center gap-2 sm:gap-3">
                <TorqBtn
                  variant="ghost"
                  size="sm"
                  class="flex-1 sm:flex-initial"
                  @click="toggleDatatableLoading"
                >
                  <TorqIcon
                    icon="mdi:refresh"
                    :size="16"
                    class="sm:w-[18px] sm:h-[18px] mr-1 sm:mr-1.5"
                  />
                  <span class="hidden sm:inline"
                    >{{ datatablePageLoading ? "Parar" : "Simular" }} Loading</span
                  >
                  <span class="sm:hidden">{{ datatablePageLoading ? "Parar" : "Loading" }}</span>
                </TorqBtn>
                <TorqBtn
                  v-if="datatablePageSelectedRows.length > 0"
                  variant="primary"
                  size="sm"
                  class="flex-1 sm:flex-initial"
                  @click="alert(`Exportando ${datatablePageSelectedRows.length} registros...`)"
                >
                  <TorqIcon
                    icon="mdi:download"
                    :size="16"
                    class="sm:w-[18px] sm:h-[18px] mr-1 sm:mr-1.5"
                  />
                  <span class="hidden sm:inline">Exportar Selecionados</span>
                  <span class="sm:hidden">Exportar</span>
                </TorqBtn>
                <TorqBtn
                  variant="primary"
                  size="sm"
                  class="flex-1 sm:flex-initial"
                  @click="alert('Adicionar novo funcionário')"
                >
                  <TorqIcon
                    icon="mdi:plus"
                    :size="16"
                    class="sm:w-[18px] sm:h-[18px] mr-1 sm:mr-1.5"
                  />
                  <span class="hidden sm:inline">Novo Funcionário</span>
                  <span class="sm:hidden">Novo</span>
                </TorqBtn>
              </div>
            </div>
          </div>

          <TorqDataTable
            :data="datatablePageData"
            :columns="datatablePageColumns"
            :height="400"
            :selectable="true"
            :loading="datatablePageLoading"
            :items-per-page="datatablePageItemsPerPage"
            :page="datatablePageCurrentPage"
            @select="handleDatatableSelect"
            @sort="handleDatatableSort"
            @edit="handleDatatableEdit"
            @paginate="handleDatatablePaginate"
          >
            <template #toolbar-left>
              <TorqChip label="Sistema de Gestão" variant="success" size="sm" class="ml-2" />
            </template>
            <template #toolbar-right>
              <TorqBtn variant="ghost" size="sm" @click="alert('Exportar dados')">
                <TorqIcon icon="mdi:file-export" :size="18" class="mr-1.5" />
                Exportar
              </TorqBtn>
            </template>
            <template #cell-ativo="{ value }">
              <TorqChip
                :label="value ? 'Ativo' : 'Inativo'"
                :variant="value ? 'success' : 'default'"
                size="sm"
              />
            </template>
          </TorqDataTable>
        </TorqCard>

        <!-- Feature Cards -->
        <div class="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mb-4 sm:mb-6">
          <TorqCard class="border-l-4 border-l-primary-600">
            <div class="flex items-start gap-2 sm:gap-3">
              <div class="rounded-lg bg-primary-100 dark:bg-primary-900 p-1.5 sm:p-2 flex-shrink-0">
                <TorqIcon
                  icon="mdi:magnify"
                  :size="18"
                  class="sm:w-5 sm:h-5 text-primary-600 dark:text-primary-400"
                />
              </div>
              <div class="min-w-0 flex-1">
                <h3
                  class="text-sm sm:text-base font-semibold text-gray-900 dark:text-gray-100 mb-0.5 sm:mb-1"
                >
                  Busca Inteligente
                </h3>
                <p class="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                  Busca em tempo real em todas as colunas da tabela
                </p>
              </div>
            </div>
          </TorqCard>

          <TorqCard class="border-l-4 border-l-success-600">
            <div class="flex items-start gap-2 sm:gap-3">
              <div class="rounded-lg bg-success-100 dark:bg-success-900 p-1.5 sm:p-2 flex-shrink-0">
                <TorqIcon
                  icon="mdi:sort"
                  :size="18"
                  class="sm:w-5 sm:h-5 text-success-600 dark:text-success-400"
                />
              </div>
              <div class="min-w-0 flex-1">
                <h3
                  class="text-sm sm:text-base font-semibold text-gray-900 dark:text-gray-100 mb-0.5 sm:mb-1"
                >
                  Ordenação
                </h3>
                <p class="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                  Clique nos cabeçalhos para ordenar ascendente/descendente
                </p>
              </div>
            </div>
          </TorqCard>

          <TorqCard class="border-l-4 border-l-info-600 sm:col-span-2 lg:col-span-1">
            <div class="flex items-start gap-2 sm:gap-3">
              <div class="rounded-lg bg-info-100 dark:bg-info-900 p-1.5 sm:p-2 flex-shrink-0">
                <TorqIcon
                  icon="mdi:table-edit"
                  :size="18"
                  class="sm:w-5 sm:h-5 text-info-600 dark:text-info-400"
                />
              </div>
              <div class="min-w-0 flex-1">
                <h3
                  class="text-sm sm:text-base font-semibold text-gray-900 dark:text-gray-100 mb-0.5 sm:mb-1"
                >
                  Edição Inline
                </h3>
                <p class="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                  Duplo clique em células editáveis para modificar valores
                </p>
              </div>
            </div>
          </TorqCard>
        </div>

        <!-- Examples Section -->
        <div class="space-y-4 sm:space-y-6">
          <!-- Editable Table -->
          <TorqCard
            title="Tabela com Edição Inline"
            subtitle="Duplo clique nas células para editar os valores"
            padding="md"
            class="shadow-lg"
          >
            <template #actions>
              <TorqBtn variant="ghost" size="sm" @click="alert('Exportar tabela')">
                <TorqIcon icon="mdi:download" :size="18" />
              </TorqBtn>
              <TorqBtn variant="ghost" size="sm" @click="alert('Configurações')">
                <TorqIcon icon="mdi:cog" :size="18" />
              </TorqBtn>
            </template>
            <div class="mb-3 sm:mb-4">
              <TorqAlert variant="info" :closable="false" class="mb-0 sm:mb-4">
                <div class="flex items-start sm:items-center gap-2">
                  <TorqIcon
                    icon="mdi:information"
                    :size="16"
                    class="sm:w-[18px] sm:h-[18px] flex-shrink-0 mt-0.5 sm:mt-0"
                  />
                  <span class="text-xs sm:text-sm"
                    >Dê duplo clique em qualquer célula da tabela abaixo para editar o valor</span
                  >
                </div>
              </TorqAlert>
            </div>
            <TorqDataTable
              :data="datatablePageData.slice(0, 8)"
              :columns="datatablePageEditableColumns"
              :height="300"
              :items-per-page="10"
              @edit="handleDatatableEdit"
            />
          </TorqCard>

          <!-- Compact Table -->
          <TorqCard
            title="Tabela Compacta (Sem Toolbar)"
            subtitle="Versão minimalista para uso em dashboards"
            padding="md"
            class="shadow-lg"
          >
            <TorqDataTable
              :data="datatablePageData.slice(0, 6)"
              :columns="datatablePageColumns.slice(0, 6)"
              :height="250"
              :hide-toolbar="true"
              :hide-footer="true"
              :items-per-page="10"
            />
          </TorqCard>

          <!-- Minimal Table -->
          <TorqCard
            title="Tabela Minimalista"
            subtitle="Apenas os dados essenciais, sem ferramentas"
            padding="md"
            class="shadow-lg"
          >
            <TorqDataTable
              :data="datatablePageData.slice(0, 5)"
              :columns="datatablePageMinimalColumns"
              :height="220"
              :hide-toolbar="true"
              :hide-search="true"
              :hide-column-selector="true"
              :hide-pagination="true"
              :items-per-page="10"
            />
          </TorqCard>
        </div>

        <!-- Info Card -->
        <TorqCard
          class="mt-4 sm:mt-6 border-2 border-primary-200 bg-primary-50 dark:bg-primary-900/20"
        >
          <div class="flex items-start gap-3 sm:gap-4">
            <TorqIcon
              icon="mdi:information"
              :size="20"
              class="sm:w-6 sm:h-6 text-primary-600 dark:text-primary-400 flex-shrink-0 mt-0.5"
            />
            <div class="flex-1 min-w-0">
              <h3 class="text-sm sm:text-base font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Recursos do TorqDataTable
              </h3>
              <div
                class="grid sm:grid-cols-2 gap-2 sm:gap-3 text-xs sm:text-sm text-gray-600 dark:text-gray-400"
              >
                <div class="flex items-center gap-2">
                  <TorqIcon
                    icon="mdi:check-circle"
                    :size="16"
                    class="text-success-600 dark:text-success-400"
                  />
                  <span>Busca em tempo real</span>
                </div>
                <div class="flex items-center gap-2">
                  <TorqIcon
                    icon="mdi:check-circle"
                    :size="16"
                    class="text-success-600 dark:text-success-400"
                  />
                  <span>Ordenação por colunas</span>
                </div>
                <div class="flex items-center gap-2">
                  <TorqIcon
                    icon="mdi:check-circle"
                    :size="16"
                    class="text-success-600 dark:text-success-400"
                  />
                  <span>Seleção múltipla de linhas</span>
                </div>
                <div class="flex items-center gap-2">
                  <TorqIcon
                    icon="mdi:check-circle"
                    :size="16"
                    class="text-success-600 dark:text-success-400"
                  />
                  <span>Edição inline (duplo clique)</span>
                </div>
                <div class="flex items-center gap-2">
                  <TorqIcon
                    icon="mdi:check-circle"
                    :size="16"
                    class="text-success-600 dark:text-success-400"
                  />
                  <span>Paginação configurável</span>
                </div>
                <div class="flex items-center gap-2">
                  <TorqIcon
                    icon="mdi:check-circle"
                    :size="16"
                    class="text-success-600 dark:text-success-400"
                  />
                  <span>Seletor de colunas visíveis</span>
                </div>
                <div class="flex items-center gap-2">
                  <TorqIcon
                    icon="mdi:check-circle"
                    :size="16"
                    class="text-success-600 dark:text-success-400"
                  />
                  <span>Estado de carregamento</span>
                </div>
                <div class="flex items-center gap-2">
                  <TorqIcon
                    icon="mdi:check-circle"
                    :size="16"
                    class="text-success-600 dark:text-success-400"
                  />
                  <span>Slots personalizáveis</span>
                </div>
              </div>
            </div>
          </div>
        </TorqCard>
      </div>

      <!-- TreeView Page -->
      <div v-else-if="currentComponent === 'treeview-page'" class="mb-8 sm:mb-16">
        <!-- Navigation Bar -->
        <TorqCard class="mb-4 sm:mb-6 border-2 border-primary-100 bg-primary-50">
          <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
            <TorqBtn
              variant="secondary"
              size="sm"
              class="transition-all hover:scale-105 w-full sm:w-auto"
              @click="currentComponent = 'overview'"
            >
              ← Voltar para Home
            </TorqBtn>
            <div class="flex flex-wrap items-center gap-2 sm:gap-3 justify-end">
              <TorqChip :label="`${treeViewPageTreeData.length} raízes`" variant="info" size="sm" />
              <TorqSwitch v-model="treeViewPageVirtual" label="Virtualização" size="sm" />
              <TorqSwitch v-model="treeViewPageDraggable" label="Drag & Drop" size="sm" />
            </div>
          </div>
        </TorqCard>

        <!-- Page Header -->
        <div class="mb-4 sm:mb-6 space-y-3 sm:space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
            <div
              class="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-primary-100 dark:bg-primary-900 flex-shrink-0"
            >
              <TorqIcon
                icon="mdi:file-tree"
                :size="20"
                class="sm:w-6 sm:h-6 text-primary-600 dark:text-primary-400"
              />
            </div>
            <div class="min-w-0 flex-1">
              <h1 class="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100 truncate">
                TreeView Completo
              </h1>
              <p class="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1">
                Demonstração de todos os recursos do componente TorqTreeView com Context Menu para
                edição
              </p>
            </div>
          </div>
        </div>

        <!-- Main TreeView Example -->
        <TorqCard padding="md" class="mb-4 sm:mb-6 shadow-lg">
          <div class="mb-4 sm:mb-6">
            <h2 class="text-lg sm:text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
              Árvore de Arquivos (Clique direito para editar)
            </h2>
            <p class="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-4">
              Use o botão direito do mouse em qualquer nó para ver o menu de contexto com opções de
              edição
            </p>
            <div class="mb-4">
              <TorqTextField
                v-model="treeViewPageSearchQuery"
                placeholder="Buscar na árvore..."
                size="sm"
              >
                <template #prepend>
                  <TorqIcon icon="mdi:magnify" :size="18" />
                </template>
              </TorqTextField>
            </div>
            <TorqAlert variant="info" :closable="false" class="mb-4">
              <div class="flex items-start gap-2">
                <TorqIcon icon="mdi:information" :size="16" class="flex-shrink-0 mt-0.5" />
                <span class="text-xs sm:text-sm">
                  <strong>Dica:</strong> Clique com o botão direito em qualquer item da árvore para
                  acessar o menu de contexto e editar, duplicar, adicionar filhos ou excluir nós.
                </span>
              </div>
            </TorqAlert>
            <div
              class="border border-gray-200 dark:border-gray-700 rounded-lg p-4 bg-gray-50 dark:bg-gray-900/50"
            >
              <TorqTreeView
                :items="treeViewPageTreeData"
                :open="treeViewPageOpenItems"
                :active="treeViewPageActiveItems"
                :search="treeViewPageSearchQuery"
                :virtual="treeViewPageVirtual"
                :draggable="treeViewPageDraggable"
                :container-height="400"
                item-key="id"
                item-text="name"
                item-children="children"
                @update:open="treeViewPageOpenItems = $event"
                @update:active="treeViewPageActiveItems = $event"
                @contextmenu="handleTreeViewContextMenu"
              />
            </div>
          </div>
        </TorqCard>

        <!-- Menu Navigation Example -->
        <TorqCard padding="md" class="mb-4 sm:mb-6 shadow-lg">
          <h2 class="text-lg sm:text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Menu de Navegação
          </h2>
          <div
            class="border border-gray-200 dark:border-gray-700 rounded-lg p-4 bg-gray-50 dark:bg-gray-900/50"
          >
            <TorqTreeView
              :items="treeViewPageMenuData"
              item-key="id"
              item-text="name"
              item-children="children"
              color="blue"
            />
          </div>
        </TorqCard>

        <!-- Feature Cards -->
        <div class="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mb-4 sm:mb-6">
          <TorqCard class="border-l-4 border-l-primary-600">
            <div class="flex items-start gap-2 sm:gap-3">
              <div class="rounded-lg bg-primary-100 dark:bg-primary-900 p-1.5 sm:p-2 flex-shrink-0">
                <TorqIcon
                  icon="mdi:cursor-pointer"
                  :size="18"
                  class="sm:w-5 sm:h-5 text-primary-600 dark:text-primary-400"
                />
              </div>
              <div class="min-w-0 flex-1">
                <h3
                  class="text-sm sm:text-base font-semibold text-gray-900 dark:text-gray-100 mb-0.5 sm:mb-1"
                >
                  Context Menu
                </h3>
                <p class="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                  Clique direito para editar, duplicar, adicionar ou excluir nós
                </p>
              </div>
            </div>
          </TorqCard>

          <TorqCard class="border-l-4 border-l-success-600">
            <div class="flex items-start gap-2 sm:gap-3">
              <div class="rounded-lg bg-success-100 dark:bg-success-900 p-1.5 sm:p-2 flex-shrink-0">
                <TorqIcon
                  icon="mdi:magnify"
                  :size="18"
                  class="sm:w-5 sm:h-5 text-success-600 dark:text-success-400"
                />
              </div>
              <div class="min-w-0 flex-1">
                <h3
                  class="text-sm sm:text-base font-semibold text-gray-900 dark:text-gray-100 mb-0.5 sm:mb-1"
                >
                  Busca Inteligente
                </h3>
                <p class="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                  Busca em tempo real com filtro automático na árvore
                </p>
              </div>
            </div>
          </TorqCard>

          <TorqCard class="border-l-4 border-l-info-600 sm:col-span-2 lg:col-span-1">
            <div class="flex items-start gap-2 sm:gap-3">
              <div class="rounded-lg bg-info-100 dark:bg-info-900 p-1.5 sm:p-2 flex-shrink-0">
                <TorqIcon
                  icon="mdi:drag"
                  :size="18"
                  class="sm:w-5 sm:h-5 text-info-600 dark:text-info-400"
                />
              </div>
              <div class="min-w-0 flex-1">
                <h3
                  class="text-sm sm:text-base font-semibold text-gray-900 dark:text-gray-100 mb-0.5 sm:mb-1"
                >
                  Drag & Drop
                </h3>
                <p class="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                  Arraste e solte nós para reorganizar a estrutura
                </p>
              </div>
            </div>
          </TorqCard>
        </div>

        <!-- Info Card -->
        <TorqCard
          class="mt-4 sm:mt-6 border-2 border-primary-200 bg-primary-50 dark:bg-primary-900/20"
        >
          <div class="flex items-start gap-3 sm:gap-4">
            <TorqIcon
              icon="mdi:information"
              :size="20"
              class="sm:w-6 sm:h-6 text-primary-600 dark:text-primary-400 flex-shrink-0 mt-0.5"
            />
            <div class="flex-1 min-w-0">
              <h3 class="text-sm sm:text-base font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Recursos do TorqTreeView
              </h3>
              <div
                class="grid sm:grid-cols-2 gap-2 sm:gap-3 text-xs sm:text-sm text-gray-600 dark:text-gray-400"
              >
                <div class="flex items-center gap-2">
                  <TorqIcon
                    icon="mdi:check-circle"
                    :size="16"
                    class="text-success-600 dark:text-success-400"
                  />
                  <span>Menu de contexto integrado</span>
                </div>
                <div class="flex items-center gap-2">
                  <TorqIcon
                    icon="mdi:check-circle"
                    :size="16"
                    class="text-success-600 dark:text-success-400"
                  />
                  <span>Busca em tempo real</span>
                </div>
                <div class="flex items-center gap-2">
                  <TorqIcon
                    icon="mdi:check-circle"
                    :size="16"
                    class="text-success-600 dark:text-success-400"
                  />
                  <span>Virtualização para listas grandes</span>
                </div>
                <div class="flex items-center gap-2">
                  <TorqIcon
                    icon="mdi:check-circle"
                    :size="16"
                    class="text-success-600 dark:text-success-400"
                  />
                  <span>Drag & drop para reorganizar</span>
                </div>
                <div class="flex items-center gap-2">
                  <TorqIcon
                    icon="mdi:check-circle"
                    :size="16"
                    class="text-success-600 dark:text-success-400"
                  />
                  <span>Seleção e ativação de nós</span>
                </div>
                <div class="flex items-center gap-2">
                  <TorqIcon
                    icon="mdi:check-circle"
                    :size="16"
                    class="text-success-600 dark:text-success-400"
                  />
                  <span>Navegação por teclado</span>
                </div>
                <div class="flex items-center gap-2">
                  <TorqIcon
                    icon="mdi:check-circle"
                    :size="16"
                    class="text-success-600 dark:text-success-400"
                  />
                  <span>Carregamento assíncrono</span>
                </div>
                <div class="flex items-center gap-2">
                  <TorqIcon
                    icon="mdi:check-circle"
                    :size="16"
                    class="text-success-600 dark:text-success-400"
                  />
                  <span>Slots personalizáveis</span>
                </div>
              </div>
            </div>
          </div>
        </TorqCard>
      </div>
    </main>

    <!-- ContextMenu Component -->
    <TorqContextMenu
      v-model="contextMenuVisible"
      :x="contextMenuX"
      :y="contextMenuY"
      :items="contextMenuItems"
      @update:model-value="contextMenuVisible = $event"
      @select="handleMenuSelect"
    />

    <!-- TreeView Context Menu -->
    <TorqContextMenu
      v-model="treeViewPageContextMenuVisible"
      :x="treeViewPageContextMenuX"
      :y="treeViewPageContextMenuY"
      :items="treeViewPageContextMenuItems"
      @update:model-value="treeViewPageContextMenuVisible = $event"
      @select="(item: { action?: () => void }) => item.action?.()"
    />

    <!-- Edit Node Dialog -->
    <TorqDialog
      v-model="treeViewPageEditDialogVisible"
      titulo="Editar Nome do Nó"
      width="400px"
      :show-actions="false"
    >
      <div class="space-y-4">
        <TorqTextField
          v-model="treeViewPageEditNodeName"
          label="Nome"
          placeholder="Digite o novo nome..."
          @keydown.enter="handleTreeViewEditSave"
        />
      </div>
      <template #footer>
        <div class="flex gap-2 justify-end">
          <TorqBtn variant="secondary" @click="handleTreeViewEditCancel">Cancelar</TorqBtn>
          <TorqBtn variant="primary" @click="handleTreeViewEditSave">Salvar</TorqBtn>
        </div>
      </template>
    </TorqDialog>
  </div>
</template>

<style>
/* Grid pattern animado para background */
@keyframes grid {
  0%,
  100% {
    opacity: 0.1;
  }
  50% {
    opacity: 0.05;
  }
}

.bg-grid-white\/10 {
  background-image:
    linear-gradient(to right, rgba(255, 255, 255, 0.1) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.1) 1px, transparent 1px);
  background-size: 40px 40px;
  animation: grid 15s ease-in-out infinite;
}
</style>
