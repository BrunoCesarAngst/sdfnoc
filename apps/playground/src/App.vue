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
  useTorqDarkMode,
} from "@torq/ds";
import { ref } from "vue";

const { toggle, isDark } = useTorqDarkMode();
const currentComponent = ref<"overview" | "components" | "tokens" | "examples" | "validation">("overview");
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

// ContextMenu state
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

// Tabs state
const tabsItems = ref([
  { id: "tab1", label: "Dashboard", icon: "home", modified: false, pinned: false },
  { id: "tab2", label: "Perfil", icon: "account", modified: true, pinned: false },
  { id: "tab3", label: "Configurações", icon: "settings", modified: false, pinned: false },
  { id: "tab4", label: "Documentação", icon: "file-document", modified: false, pinned: true },
]);

function handleTabClose(tab: unknown, index: number) {
  tabsItems.value.splice(index, 1);
}

function handleMenuSelect() {
  // Menu item selected
}

function handleContextMenuClick(event: MouseEvent) {
  event.preventDefault();
  event.stopPropagation();
  contextMenuVisible.value = true;
  contextMenuX.value = event.clientX;
  contextMenuY.value = event.clientY;
}

// Dados para TorqDataTable
const tableData = ref([
  { id: 1, nome: "João Silva", email: "joao@example.com", idade: 28, cargo: "Desenvolvedor", salario: 8500, ativo: true },
  { id: 2, nome: "Maria Santos", email: "maria@example.com", idade: 32, cargo: "Designer", salario: 7200, ativo: true },
  { id: 3, nome: "Pedro Costa", email: "pedro@example.com", idade: 25, cargo: "Analista", salario: 6500, ativo: false },
  { id: 4, nome: "Ana Oliveira", email: "ana@example.com", idade: 29, cargo: "Gerente", salario: 12000, ativo: true },
  { id: 5, nome: "Carlos Souza", email: "carlos@example.com", idade: 35, cargo: "Desenvolvedor", salario: 9500, ativo: true },
  { id: 6, nome: "Julia Pereira", email: "julia@example.com", idade: 27, cargo: "Designer", salario: 6800, ativo: true },
  { id: 7, nome: "Lucas Ferreira", email: "lucas@example.com", idade: 31, cargo: "Analista", salario: 7800, ativo: false },
  { id: 8, nome: "Fernanda Lima", email: "fernanda@example.com", idade: 26, cargo: "Desenvolvedor", salario: 8200, ativo: true },
  { id: 9, nome: "Ricardo Alves", email: "ricardo@example.com", idade: 33, cargo: "Gerente", salario: 13500, ativo: true },
  { id: 10, nome: "Beatriz Rocha", email: "beatriz@example.com", idade: 30, cargo: "Designer", salario: 7500, ativo: true },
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

// Dados para TorqComboField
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
          <div class="flex items-center gap-3">
            <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-600 to-primary-700 shadow-lg">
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
                <path d="M617.805 610.974L280.641 717.584V475.139H351.463V620.914L546.986 559.089V371.202H617.805V610.974ZM351.463 176.927V356.626H280.641V247.746H176.633V176.927H351.463ZM872.478 247.746H617.805V247.797H546.986V176.927H801.655V71.5986H96.79V176.927H96.8408V247.746H25.9707V0.779297H872.478V247.746Z" fill="currentColor" />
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
                >Docs</a>
              <a
                href="#"
                class="px-4 py-2 text-sm font-medium text-fg-secondary transition-colors hover:text-fg"
                >Componentes</a>
              <a
                href="#"
                class="px-4 py-2 text-sm font-medium text-fg-secondary transition-colors hover:text-fg"
                @click.prevent="currentComponent = 'examples'"
                >Exemplos</a>
              <a
                href="#"
                class="px-4 py-2 text-sm font-medium text-fg-secondary transition-colors hover:text-fg"
                @click.prevent="currentComponent = 'validation'"
                >Validação</a>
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
          class="relative overflow-hidden rounded-3xl border-2 border-primary-200/50 dark:border-primary-700/50 bg-gradient-to-br from-primary-100 via-success-50 to-primary-200 dark:from-primary-900 dark:via-success-900 dark:to-primary-800 shadow-2xl transition-all duration-500"
        >
          <div
            class="absolute inset-0 bg-grid-primary-200/20 dark:bg-grid-primary-700/20 [mask-image:linear-gradient(0deg,transparent,white)]"
          ></div>
          <!-- Pattern decorativo -->
          <div class="absolute top-0 right-0 h-96 w-96 rounded-full bg-primary-300/30 dark:bg-primary-700/30 blur-3xl transition-all duration-500"></div>
          <div class="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-success-200/40 dark:bg-success-800/40 blur-3xl transition-all duration-500"></div>

          <div class="relative px-10 py-24 text-center">
            <div
              class="mb-6 inline-flex items-center gap-2.5 rounded-full border border-primary-300/50 dark:border-primary-600/50 bg-primary-50/80 dark:bg-primary-900/80 px-5 py-2.5 backdrop-blur-md transition-all duration-300"
            >
              <TorqChip label="Novo" variant="success" class="!bg-success-400 dark:!bg-success-500 !text-white" />
              <span class="text-sm font-semibold text-primary-700 dark:text-primary-200 transition-colors">Design System v1.0</span>
            </div>
            <h1 class="mb-6 text-6xl font-extrabold leading-tight text-primary-900 dark:text-primary-50 drop-shadow-lg transition-colors duration-300">
              Design System
              <span class="block pt-2 text-5xl font-black text-primary-600 dark:text-success-400 transition-colors duration-300">Torq</span>
            </h1>
            <p class="mx-auto mb-12 max-w-2xl text-xl leading-relaxed text-primary-700 dark:text-primary-200 transition-colors duration-300">
              Um sistema de design completo com componentes prontos para produção, construído com
              <span class="font-bold text-primary-900 dark:text-primary-100">Vue 3</span> e padrões web modernos.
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
            padding="xl"
            class="group transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary-100"
          >
            <div
              class="mb-6 inline-flex rounded-2xl bg-gradient-to-br from-primary-100 to-primary-50 p-4 text-primary-700 shadow-md"
            >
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
            padding="xl"
            class="group transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand-100"
          >
            <div
              class="mb-6 inline-flex rounded-2xl bg-gradient-to-br from-brand-100 to-brand-50 p-4 text-brand-700 shadow-md"
            >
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
            padding="xl"
            class="group transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-success-100"
          >
            <div
              class="mb-6 inline-flex rounded-2xl bg-gradient-to-br from-success-100 to-success-50 p-4 text-success-700 shadow-md"
            >
              <svg class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                />
              </svg>
            </div>
            <h3 class="mb-3 text-xl font-bold text-fg">Type Safe</h3>
            <p class="text-base leading-relaxed text-fg-secondary">
              Suporte completo a TypeScript com definições de tipos abrangentes e IntelliSense
              completo.
            </p>
          </TorqCard>
        </div>

        <!-- Quick Stats com animações -->
        <TorqCard
          padding="xl"
          class="border-2 border-primary-200/50 bg-gradient-to-br from-bg via-primary-50/30 to-bg shadow-xl"
        >
          <div class="grid grid-cols-2 gap-12 text-center md:grid-cols-4">
            <div class="group transition-all duration-300 hover:scale-110">
              <div
                class="mb-3 text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-primary-600 via-brand-600 to-primary-700"
              >
                7+
              </div>
              <div class="text-sm font-bold uppercase tracking-widest text-fg-secondary">
                Componentes
              </div>
            </div>
            <div class="group transition-all duration-300 hover:scale-110">
              <div
                class="mb-3 text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-success-600 via-success-500 to-success-400"
              >
                100%
              </div>
              <div class="text-sm font-bold uppercase tracking-widest text-fg-secondary">
                Acessível
              </div>
            </div>
            <div class="group transition-all duration-300 hover:scale-110">
              <div
                class="mb-3 text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-brand-600 via-primary-600 to-brand-600"
              >
                WCAG
              </div>
              <div class="text-sm font-bold uppercase tracking-widest text-fg-secondary">AA</div>
            </div>
            <div class="group transition-all duration-300 hover:scale-110">
              <div
                class="mb-3 text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-info-600 via-brand-600 to-info-500"
              >
                Vue 3
              </div>
              <div class="text-sm font-bold uppercase tracking-widest text-fg-secondary">
                Moderno
              </div>
            </div>
          </div>
        </TorqCard>

        <!-- Component Showcase com visual aprimorado -->
        <div class="space-y-12">
          <div class="flex items-center gap-6">
            <div
              class="h-0.5 flex-1 bg-gradient-to-r from-transparent via-primary-400 to-transparent"
            ></div>
            <h2 class="text-4xl font-bold text-fg">Biblioteca de Componentes</h2>
            <div
              class="h-0.5 flex-1 bg-gradient-to-r from-transparent via-primary-400 to-transparent"
            ></div>
          </div>

          <div class="grid gap-8 md:grid-cols-2">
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
                    class="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 shadow-lg"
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
                    class="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-600 shadow-lg"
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
                    class="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-success-500 to-success-600 shadow-lg"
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
                class="rounded-2xl border-2 border-dashed border-primary-300 bg-gradient-to-br from-primary-50/50 via-bg to-transparent p-6 shadow-inner"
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
                    class="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-info-500 to-info-600 shadow-lg"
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
          </div>
        </div>
      </div>

      <!-- Components Detail -->
      <div v-else-if="currentComponent === 'components'" class="mb-16 space-y-12">
        <!-- Navigation -->
        <TorqCard
          padding="md"
          class="border-2 border-primary-100 bg-gradient-to-r from-primary-50/50 via-white to-transparent"
        >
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
          </div>
        </TorqCard>

        <!-- Button Detail -->
        <div v-if="selectedComponent === 'button'">
          <TorqCard
            title="Componente Botão"
            subtitle="Botão interativo com múltiplas variantes"
            padding="lg"
            class="shadow-xl"
          >
            <div class="space-y-12">
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div
                    class="h-1.5 w-16 rounded-full bg-gradient-to-r from-primary-600 to-brand-600"
                  ></div>
                  Variantes
                </h3>
                <div class="space-y-8">
                  <div
                    class="rounded-2xl bg-gradient-to-br from-primary-50 via-bg to-transparent p-8 shadow-inner"
                  >
                    <div class="flex flex-wrap gap-3 mb-4">
                      <TorqBtn variant="primary">Primary</TorqBtn>
                      <TorqBtn variant="primary" :loading="true">Loading</TorqBtn>
                      <TorqBtn variant="primary" :disabled="true">Disabled</TorqBtn>
                    </div>
                    <p class="text-sm font-semibold text-fg">Para ações principais</p>
                  </div>

                  <div
                    class="rounded-2xl bg-gradient-to-br from-gray-50 via-bg to-transparent p-8 shadow-inner"
                  >
                    <div class="flex flex-wrap gap-3 mb-4">
                      <TorqBtn variant="secondary">Secundário</TorqBtn>
                      <TorqBtn variant="secondary" :loading="true">Carregando</TorqBtn>
                      <TorqBtn variant="secondary" :disabled="true">Desabilitado</TorqBtn>
                    </div>
                    <p class="text-sm font-semibold text-fg">Para ações secundárias</p>
                  </div>

                  <div
                    class="rounded-2xl bg-gradient-to-br from-brand-50 via-bg to-transparent p-8 shadow-inner"
                  >
                    <div class="flex flex-wrap gap-3 mb-4">
                      <TorqBtn variant="ghost">Ghost</TorqBtn>
                      <TorqBtn variant="ghost" :loading="true">Carregando</TorqBtn>
                      <TorqBtn variant="ghost" :disabled="true">Desabilitado</TorqBtn>
                    </div>
                    <p class="text-sm font-semibold text-fg">Para ações sutis</p>
                  </div>

                  <div
                    class="rounded-2xl bg-gradient-to-br from-success-50 via-bg to-transparent p-8 shadow-inner"
                  >
                    <div class="grid grid-cols-2 gap-3 mb-4">
                      <TorqBtn variant="success" block>Sucesso</TorqBtn>
                      <TorqBtn variant="warning" block>Atenção</TorqBtn>
                      <TorqBtn variant="danger" block>Perigo</TorqBtn>
                      <TorqBtn variant="info" block>Info</TorqBtn>
                    </div>
                    <p class="text-sm font-semibold text-fg">Para ações específicas de status</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div
                    class="h-1.5 w-16 rounded-full bg-gradient-to-r from-primary-600 to-brand-600"
                  ></div>
                  Tamanhos
                </h3>
                <div class="flex flex-wrap gap-3 items-center">
                  <TorqBtn size="sm">Pequeno</TorqBtn>
                  <TorqBtn size="md">Médio</TorqBtn>
                  <TorqBtn size="lg">Grande</TorqBtn>
                </div>
              </div>

              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div
                    class="h-1.5 w-16 rounded-full bg-gradient-to-r from-primary-600 to-brand-600"
                  ></div>
                  Block
                </h3>
                <div class="space-y-3">
                  <TorqBtn block>Botão Block</TorqBtn>
                  <TorqBtn variant="primary" block>Block Principal</TorqBtn>
                </div>
              </div>
            </div>
          </TorqCard>

          <TorqCard title="Código de Uso" padding="lg" class="shadow-xl">
            <div class="space-y-8">
              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Basic</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-gradient-to-br from-primary-50/50 to-bg p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary">&lt;TorqBtn&gt;Click me&lt;/TorqBtn&gt;</code>
                </div>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">With Variant</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-gradient-to-br from-primary-50/50 to-bg p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary">&lt;TorqBtn variant="primary"&gt;Primary&lt;/TorqBtn&gt;</code>
                </div>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">With State</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-gradient-to-br from-primary-50/50 to-bg p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary">&lt;TorqBtn :loading="true"&gt;Loading&lt;/TorqBtn&gt;</code>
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
                  <div
                    class="h-1.5 w-16 rounded-full bg-gradient-to-r from-primary-600 to-brand-600"
                  ></div>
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
                  <div
                    class="h-1.5 w-16 rounded-full bg-gradient-to-r from-primary-600 to-brand-600"
                  ></div>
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
                  <div
                    class="h-1.5 w-16 rounded-full bg-gradient-to-r from-primary-600 to-brand-600"
                  ></div>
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
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-gradient-to-br from-primary-50/50 to-bg p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary">&lt;TorqTextField label="Nome" :habilitado="true" /&gt;</code>
                </div>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Com CPF</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-gradient-to-br from-primary-50/50 to-bg p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary">&lt;TorqTextField label="CPF" cpf :habilitado="true" :clearable="true"
                    /&gt;</code>
                </div>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Com Validação</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-gradient-to-br from-primary-50/50 to-bg p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary">&lt;TorqTextField label="Email" type="email" :obrigatorio="true"
                    :habilitado="true" /&gt;</code>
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
                  <div
                    class="h-1.5 w-16 rounded-full bg-gradient-to-r from-primary-600 to-brand-600"
                  ></div>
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
                  <div
                    class="h-1.5 w-16 rounded-full bg-gradient-to-r from-primary-600 to-brand-600"
                  ></div>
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
                  <div
                    class="h-1.5 w-16 rounded-full bg-gradient-to-r from-primary-600 to-brand-600"
                  ></div>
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
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-gradient-to-br from-primary-50/50 to-bg p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary">&lt;TorqComboField label="Cidade" :itens="cities" itemText="nome"
                    :habilitado="true" /&gt;</code>
                </div>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Com Clear</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-gradient-to-br from-primary-50/50 to-bg p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary">&lt;TorqComboField label="Cidade" :itens="cities" itemText="nome"
                    :habilitado="true" :clearable="true" /&gt;</code>
                </div>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Com Dados Remotos</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-gradient-to-br from-primary-50/50 to-bg p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary">&lt;TorqComboField remoteUrl="https://api.example.com/cities" itemText="nome"
                    :habilitado="true" /&gt;</code>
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
                  <div
                    class="h-1.5 w-16 rounded-full bg-gradient-to-r from-primary-600 to-success-600"
                  ></div>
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
              <TorqDateField v-model="dateValue" label="Data" :habilitado="true" :clearable="true" />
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
              <TorqMoneyField v-model="moneyValue" label="Valor" :habilitado="true" :clearable="true" />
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
                  <div
                    class="h-1.5 w-16 rounded-full bg-gradient-to-r from-primary-600 to-success-600"
                  ></div>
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
                  <div
                    class="h-1.5 w-16 rounded-full bg-gradient-to-r from-primary-600 to-success-600"
                  ></div>
                  Com Seleção de Linhas
                </h3>
                <div class="mb-4">
                  <TorqChip v-if="selectedRows.length > 0" :label="`${selectedRows.length} linha(s) selecionada(s)`" variant="primary" />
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
                  <div
                    class="h-1.5 w-16 rounded-full bg-gradient-to-r from-primary-600 to-success-600"
                  ></div>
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
                  <div
                    class="h-1.5 w-16 rounded-full bg-gradient-to-r from-primary-600 to-success-600"
                  ></div>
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
                  <div
                    class="h-1.5 w-16 rounded-full bg-gradient-to-r from-primary-600 to-success-600"
                  ></div>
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
                  <div
                    class="h-1.5 w-16 rounded-full bg-gradient-to-r from-primary-600 to-success-600"
                  ></div>
                  Recursos Disponíveis
                </h3>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <TorqCard padding="md" class="bg-primary-50/50 dark:bg-primary-900/20">
                    <h4 class="font-semibold text-fg mb-2">Ordenação</h4>
                    <p class="text-sm text-fg-secondary">
                      Clique nos cabeçalhos das colunas para ordenar (ascendente/descendente)
                    </p>
                  </TorqCard>
                  <TorqCard padding="md" class="bg-success-50/50 dark:bg-success-900/20">
                    <h4 class="font-semibold text-fg mb-2">Busca</h4>
                    <p class="text-sm text-fg-secondary">
                      Use a barra de busca para filtrar dados em tempo real
                    </p>
                  </TorqCard>
                  <TorqCard padding="md" class="bg-warning-50/50 dark:bg-warning-900/20">
                    <h4 class="font-semibold text-fg mb-2">Paginação</h4>
                    <p class="text-sm text-fg-secondary">
                      Controle de itens por página e navegação entre páginas
                    </p>
                  </TorqCard>
                  <TorqCard padding="md" class="bg-primary-50/50 dark:bg-primary-900/20">
                    <h4 class="font-semibold text-fg mb-2">Seleção</h4>
                    <p class="text-sm text-fg-secondary">
                      Seleção múltipla de linhas com checkbox individual e seleção total
                    </p>
                  </TorqCard>
                  <TorqCard padding="md" class="bg-success-50/50 dark:bg-success-900/20">
                    <h4 class="font-semibold text-fg mb-2">Edição Inline</h4>
                    <p class="text-sm text-fg-secondary">
                      Edite células diretamente com duplo clique (quando habilitado)
                    </p>
                  </TorqCard>
                  <TorqCard padding="md" class="bg-warning-50/50 dark:bg-warning-900/20">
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
                    children: [{ id: 5, name: 'Foto1.jpg' }, { id: 6, name: 'Foto2.png' }],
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
                  <div
                    class="h-1.5 w-16 rounded-full bg-gradient-to-r from-primary-600 to-success-600"
                  ></div>
                  Variantes
                </h3>
                <div class="space-y-8">
                  <div
                    class="rounded-2xl bg-gradient-to-br from-gray-50 via-bg to-transparent p-8 shadow-inner"
                  >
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

                  <div
                    class="rounded-2xl bg-gradient-to-br from-primary-50 via-bg to-transparent p-8 shadow-inner"
                  >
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
                  <div
                    class="h-1.5 w-16 rounded-full bg-gradient-to-r from-primary-600 to-success-600"
                  ></div>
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
                  <div
                    class="h-1.5 w-16 rounded-full bg-gradient-to-r from-primary-600 to-success-600"
                  ></div>
                  Funcionalidades
                </h3>
                <div class="space-y-6">
                  <div
                    class="rounded-2xl bg-gradient-to-br from-success-50 via-bg to-transparent p-8 shadow-inner"
                  >
                    <div class="flex flex-wrap gap-3 mb-4">
                      <TorqChip label="Closable" :closable="true" variant="primary" />
                      <TorqChip label="Clickable" :clickable="true" variant="success" />
                      <TorqChip label="Com Badge" variant="info" badge="5" />
                    </div>
                    <p class="text-sm font-semibold text-fg">Chips com funcionalidades especiais</p>
                  </div>

                  <div
                    class="rounded-2xl bg-gradient-to-br from-danger-50 via-bg to-transparent p-8 shadow-inner"
                  >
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
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-gradient-to-br from-primary-50/50 to-bg p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary">&lt;TorqChip label="Tag" /&gt;</code>
                </div>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Com Variante</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-gradient-to-br from-primary-50/50 to-bg p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary">&lt;TorqChip label="Primary" variant="primary" /&gt;</code>
                </div>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Com Funcionalidades</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-gradient-to-br from-primary-50/50 to-bg p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary">&lt;TorqChip label="Closable" :closable="true" variant="primary" /&gt;</code>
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
                  <div
                    class="h-1.5 w-16 rounded-full bg-gradient-to-r from-primary-600 to-success-600"
                  ></div>
                  Demonstração Interativa
                </h3>
                <div class="space-y-8">
                  <div
                    class="rounded-2xl bg-gradient-to-br from-gray-50 via-bg to-transparent p-8 shadow-inner"
                  >
                    <div class="flex flex-wrap gap-4 mb-6">
                      <TorqBtn
                        variant="primary"
                        @click="contextMenuVisible = true; contextMenuX = 200; contextMenuY = 100"
                      >
                        Clique para abrir menu
                      </TorqBtn>
                      <TorqBtn
                        variant="secondary"
                        @click="contextMenuVisible = true; contextMenuX = 300; contextMenuY = 150"
                      >
                        Abrir em outra posição
                      </TorqBtn>
                    </div>
                    <div
                      class="rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600 bg-gradient-to-br from-primary-50/30 to-success-50/30 dark:from-primary-950/30 dark:to-success-950/30 p-12 text-center cursor-context-menu transition-all hover:border-primary-400 dark:hover:border-primary-600"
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
                      <p class="text-base font-bold text-fg mb-2">Clique com o botão direito aqui</p>
                      <p class="text-sm text-fg-secondary">Para abrir o menu de contexto na posição do clique</p>
                    </div>
                  </div>

                  <div
                    class="rounded-2xl bg-gradient-to-br from-primary-50 via-bg to-transparent p-8 shadow-inner"
                  >
                    <div class="space-y-4">
                      <h4 class="font-semibold text-fg mb-4">Características:</h4>
                      <ul class="space-y-2 text-sm text-fg-secondary">
                        <li class="flex items-start gap-2">
                          <span class="mt-1 text-primary-600">✓</span>
                          <span>Navegação completa por teclado (Arrow Keys, Enter, Escape, Home, End)</span>
                        </li>
                        <li class="flex items-start gap-2">
                          <span class="mt-1 text-primary-600">✓</span>
                          <span>Suporte a ícones, atalhos e estados (disabled, danger, divider)</span>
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
                  <div
                    class="h-1.5 w-16 rounded-full bg-gradient-to-r from-primary-600 to-success-600"
                  ></div>
                  Código de Exemplo
                </h3>
                <div class="rounded-lg bg-gray-900 p-6 font-mono text-sm text-gray-100">
                  <pre>&lt;TorqContextMenu
  :model-value="menuVisible"
  :x="200"
  :y="100"
  :items="menuItems"
  @update:model-value="menuVisible = $event"
  @select="handleMenuSelect"
/&gt;</pre>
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
                  <div
                    class="h-1.5 w-16 rounded-full bg-gradient-to-r from-primary-600 to-success-600"
                  ></div>
                  Demonstração Interativa
                </h3>
                <div class="space-y-8">
                  <div
                    class="rounded-2xl bg-gradient-to-br from-gray-50 via-bg to-transparent p-8 shadow-inner"
                  >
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

                  <div
                    class="rounded-2xl bg-gradient-to-br from-primary-50 via-bg to-transparent p-8 shadow-inner"
                  >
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
                  <div
                    class="h-1.5 w-16 rounded-full bg-gradient-to-r from-primary-600 to-success-600"
                  ></div>
                  Código de Exemplo
                </h3>
                <div class="rounded-lg bg-gray-900 p-6 font-mono text-sm text-gray-100">
                  <pre>&lt;TorqSwitch
  v-model="switchValue"
  label="Switch Básico"
  description="Descrição do switch"
  :required="true"
/&gt;</pre>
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
                  <div
                    class="h-1.5 w-16 rounded-full bg-gradient-to-r from-primary-600 to-success-600"
                  ></div>
                  Demonstração Interativa
                </h3>
                <div class="space-y-8">
                  <div
                    class="rounded-2xl bg-gradient-to-br from-gray-50 via-bg to-transparent p-8 shadow-inner"
                  >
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

                  <div
                    class="rounded-2xl bg-gradient-to-br from-primary-50 via-bg to-transparent p-8 shadow-inner"
                  >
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
                  <div
                    class="h-1.5 w-16 rounded-full bg-gradient-to-r from-primary-600 to-success-600"
                  ></div>
                  Código de Exemplo
                </h3>
                <div class="rounded-lg bg-gray-900 p-6 font-mono text-sm text-gray-100">
                  <pre>&lt;TorqSlider
  v-model="sliderValue"
  label="Volume"
  description="Ajuste o volume"
  :min="0"
  :max="100"
  :step="1"
  :show-value="true"
/&gt;</pre>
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
                  <div
                    class="h-1.5 w-16 rounded-full bg-gradient-to-r from-primary-600 to-success-600"
                  ></div>
                  Demonstração Interativa
                </h3>
                <div class="space-y-8">
                  <div
                    class="rounded-2xl bg-gradient-to-br from-gray-50 via-bg to-transparent p-8 shadow-inner"
                  >
                    <TorqTabs
                      v-model="activeTab"
                      :tabs="tabsItems"
                      variant="tabs"
                      @tab-close="handleTabClose"
                    />
                  </div>

                  <div
                    class="rounded-2xl bg-gradient-to-br from-primary-50 via-bg to-transparent p-8 shadow-inner"
                  >
                    <TorqTabs
                      :tabs="[
                        { id: '1', label: 'Overview', icon: 'home' },
                        { id: '2', label: 'Analytics', icon: 'chart-line' },
                        { id: '3', label: 'Reports', icon: 'file-document-outline' },
                      ]"
                      variant="pills"
                    />
                  </div>

                  <div
                    class="rounded-2xl bg-gradient-to-br from-success-50 via-bg to-transparent p-8 shadow-inner"
                  >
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
                  <div
                    class="h-1.5 w-16 rounded-full bg-gradient-to-r from-primary-600 to-success-600"
                  ></div>
                  Código de Exemplo
                </h3>
                <div class="rounded-lg bg-gray-900 p-6 font-mono text-sm text-gray-100">
                  <pre>&lt;TorqTabs
  v-model="activeTab"
  :tabs="tabs"
  variant="tabs"
  :closable="true"
  :addable="true"
  @tab-click="handleTabClick"
  @tab-close="handleTabClose"
/&gt;</pre>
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
                  <div
                    class="h-1.5 w-16 rounded-full bg-gradient-to-r from-primary-600 to-success-600"
                  ></div>
                  Demonstração Interativa
                </h3>
                <div class="space-y-8">
                  <div
                    class="rounded-2xl bg-gradient-to-br from-gray-50 via-bg to-transparent p-8 shadow-inner"
                  >
                    <TorqToolbar title="Documentos" variant="flat" :bordered="true">
                      <template #search>
                        <TorqInput placeholder="Buscar..." class="w-80" />
                      </template>
                      <template #actions>
                        <TorqBtn variant="primary" size="sm">
                          <template #icon>
                            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                            </svg>
                          </template>
                          Novo
                        </TorqBtn>
                        <TorqBtn variant="secondary" size="sm">Exportar</TorqBtn>
                      </template>
                    </TorqToolbar>
                  </div>

                  <div
                    class="rounded-2xl bg-gradient-to-br from-primary-50 via-bg to-transparent p-8 shadow-inner"
                  >
                    <TorqToolbar title="Configurações" variant="elevated" :dense="true">
                      <template #actions>
                        <TorqBtn variant="secondary" size="sm">Salvar</TorqBtn>
                      </template>
                      <template #density>
                        <TorqBtn variant="ghost" size="sm" aria-label="Alternar densidade">
                          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                          </svg>
                        </TorqBtn>
                      </template>
                    </TorqToolbar>
                  </div>

                  <div
                    class="rounded-2xl bg-gradient-to-br from-success-50 via-bg to-transparent p-8 shadow-inner"
                  >
                    <TorqToolbar title="Análises" variant="flat" :sticky="true">
                      <template #search>
                        <TorqTextField placeholder="Filtrar relatórios..." class="w-80" />
                      </template>
                      <template #actions>
                        <TorqChip label="Hoje" variant="primary" />
                        <TorqChip label="Semanal" variant="secondary" />
                        <TorqBtn variant="primary" size="sm">Gerar</TorqBtn>
                      </template>
                    </TorqToolbar>
                  </div>
                </div>
              </div>

              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div
                    class="h-1.5 w-16 rounded-full bg-gradient-to-r from-primary-600 to-success-600"
                  ></div>
                  Código de Exemplo
                </h3>
                <div class="rounded-lg bg-gray-900 p-6 font-mono text-sm text-gray-100">
                  <pre>&lt;TorqToolbar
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
&lt;/TorqToolbar&gt;</pre>
                </div>
              </div>
            </div>
          </TorqCard>
        </div>
      </div>

      <!-- Examples -->
      <div v-else-if="currentComponent === 'examples'">
        <div class="space-y-12">
          <TorqCard
            padding="md"
            class="border-2 border-primary-100 bg-gradient-to-r from-primary-50/50 via-white to-transparent"
          >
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
            padding="xl"
            class="shadow-xl"
          >
            <div class="grid gap-12 md:grid-cols-2">
              <div class="space-y-6">
                <h3 class="inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div
                    class="h-1.5 w-12 rounded-full bg-gradient-to-r from-primary-600 to-brand-600"
                  ></div>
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
                  <div
                    class="h-1.5 w-12 rounded-full bg-gradient-to-r from-primary-600 to-brand-600"
                  ></div>
                  Preview
                </h3>
                <div
                  class="rounded-3xl border-2 border-primary-200/50 bg-gradient-to-br from-primary-50/30 via-white to-success-50/30 p-8 shadow-inner"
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
                      class="rounded-2xl border-2 border-dashed border-primary-300 bg-gradient-to-r from-transparent via-primary-50/50 to-transparent p-6"
                    >
                      <div class="flex items-center justify-center">
                        <TorqChip
                          :label="name && email && selectedCity ? '✓ Formulário Completo' : '○ Formulário Incompleto'"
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
                  <span class="text-lg font-bold">Por favor, preencha todos os campos obrigatórios.</span>
                </div>
              </TorqAlert>
            </div>
          </TorqCard>
        </div>
      </div>

      <!-- Validation Page -->
      <div v-else-if="currentComponent === 'validation'" class="mb-16 space-y-12">
        <TorqCard
          padding="md"
          class="border-2 border-primary-100 bg-gradient-to-r from-primary-50/50 via-white to-transparent"
        >
          <div class="flex gap-3">
            <TorqBtn
              variant="secondary"
              size="sm"
              class="transition-all hover:scale-105"
              @click="currentComponent = 'overview'"
            >
              ← Voltar
            </TorqBtn>
            <TorqChip :label="`Tema: ${isDark ? 'Escuro' : 'Claro'}`" :variant="isDark ? 'info' : 'success'" class="ml-auto" />
          </div>
        </TorqCard>

        <!-- Validação de Tokens CSS -->
        <TorqCard title="✅ Validação de Tokens CSS" padding="xl" class="shadow-xl">
          <div class="space-y-12">
            <!-- Nova Paleta de Cores Moderna -->
            <div>
              <h3 class="mb-6 text-2xl font-bold text-fg">🎨 Paleta de Cores Moderna e Profissional</h3>
              <p class="mb-6 text-base leading-relaxed text-fg-secondary">
                Paleta de 5 cores usada em SaaS e design systems de alto padrão, compatível com WCAG 2.1 AA.
              </p>
              <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
                <!-- Azul Real - Primária -->
                <div class="rounded-xl border-2 border-border bg-bg p-6 shadow-lg transition-all hover:scale-105 hover:shadow-xl">
                  <div class="mb-4 h-24 w-full rounded-lg bg-primary-600 shadow-md"></div>
                  <h4 class="mb-2 text-lg font-bold text-fg">Azul Real</h4>
                  <code class="mb-2 block text-sm font-mono text-primary-600">#2563EB</code>
                  <code class="mb-2 block text-xs font-mono text-fg-tertiary">brand-600</code>
                  <p class="text-xs leading-relaxed text-fg-secondary">
                    Tecnologia, confiança e estabilidade. Cor primária.
                  </p>
                </div>

                <!-- Cinza Carvão - Neutro Escuro -->
                <div class="rounded-xl border-2 border-border bg-bg p-6 shadow-lg transition-all hover:scale-105 hover:shadow-xl">
                  <div class="mb-4 h-24 w-full rounded-lg bg-gray-900 shadow-md"></div>
                  <h4 class="mb-2 text-lg font-bold text-fg">Cinza Carvão</h4>
                  <code class="mb-2 block text-sm font-mono text-gray-600">#1E1E1E</code>
                  <code class="mb-2 block text-xs font-mono text-fg-tertiary">gray-900</code>
                  <p class="text-xs leading-relaxed text-fg-secondary">
                    Fundo escuro neutro para dark mode.
                  </p>
                </div>

                <!-- Branco Gelo - Neutro Claro -->
                <div class="rounded-xl border-2 border-border bg-bg p-6 shadow-lg transition-all hover:scale-105 hover:shadow-xl">
                  <div class="mb-4 h-24 w-full rounded-lg bg-gray-50 border-2 border-gray-200 shadow-md"></div>
                  <h4 class="mb-2 text-lg font-bold text-fg">Branco Gelo</h4>
                  <code class="mb-2 block text-sm font-mono text-gray-600">#F9FAFB</code>
                  <code class="mb-2 block text-xs font-mono text-fg-tertiary">gray-50</code>
                  <p class="text-xs leading-relaxed text-fg-secondary">
                    Clareza visual e contraste suave.
                  </p>
                </div>

                <!-- Verde Esmeralda - Sucesso -->
                <div class="rounded-xl border-2 border-border bg-bg p-6 shadow-lg transition-all hover:scale-105 hover:shadow-xl">
                  <div class="mb-4 h-24 w-full rounded-lg bg-success-600 shadow-md"></div>
                  <h4 class="mb-2 text-lg font-bold text-fg">Verde Esmeralda</h4>
                  <code class="mb-2 block text-sm font-mono text-success-600">#10B981</code>
                  <code class="mb-2 block text-xs font-mono text-fg-tertiary">success-600</code>
                  <p class="text-xs leading-relaxed text-fg-secondary">
                    Eficiência e sustentabilidade.
                  </p>
                </div>

                <!-- Âmbar Quente - Aviso -->
                <div class="rounded-xl border-2 border-border bg-bg p-6 shadow-lg transition-all hover:scale-105 hover:shadow-xl">
                  <div class="mb-4 h-24 w-full rounded-lg bg-warning-600 shadow-md"></div>
                  <h4 class="mb-2 text-lg font-bold text-fg">Âmbar Quente</h4>
                  <code class="mb-2 block text-sm font-mono text-warning-600">#F59E0B</code>
                  <code class="mb-2 block text-xs font-mono text-fg-tertiary">warning-600</code>
                  <p class="text-xs leading-relaxed text-fg-secondary">
                    Avisos sem agressividade.
                  </p>
                </div>
              </div>
            </div>

            <!-- Cores Semânticas -->
            <div>
              <h3 class="mb-6 text-2xl font-bold text-fg">Cores Semânticas (via CSS Variables)</h3>
              <p class="mb-6 text-base leading-relaxed text-fg-secondary">
                Tokens semânticos que mapeiam intenção para valores primitivos, adaptando-se automaticamente ao tema claro/escuro.
              </p>

              <!-- Backgrounds -->
              <div class="mb-8">
                <h4 class="mb-4 text-lg font-semibold text-fg">Backgrounds</h4>
                <div class="grid gap-4 md:grid-cols-3">
                  <div class="rounded-lg border border-border p-4">
                    <div class="mb-2 h-16 w-full rounded border border-border bg-bg"></div>
                    <code class="text-xs text-fg-secondary">bg-bg</code>
                    <div class="mt-1 text-xs font-mono text-fg-tertiary">
                      var(--color-bg)
                    </div>
                    <p class="mt-1 text-xs text-fg-tertiary">Branco Gelo (light) / Cinza Carvão (dark)</p>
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
                    <div class="mb-2 h-16 w-full rounded text-fg flex items-center justify-center font-medium">
                      Texto Principal
                    </div>
                    <code class="text-xs text-fg-secondary">text-fg</code>
                    <div class="mt-1 text-xs font-mono text-fg-tertiary">
                      var(--color-fg)
                    </div>
                  </div>
                  <div class="rounded-lg border border-border p-4">
                    <div class="mb-2 h-16 w-full rounded text-fg-secondary flex items-center justify-center font-medium">
                      Texto Secundário
                    </div>
                    <code class="text-xs text-fg-secondary">text-fg-secondary</code>
                    <div class="mt-1 text-xs font-mono text-fg-tertiary">
                      var(--color-fg-secondary)
                    </div>
                  </div>
                  <div class="rounded-lg border border-border p-4">
                    <div class="mb-2 h-16 w-full rounded text-fg-tertiary flex items-center justify-center font-medium">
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
                    <div class="mt-1 text-xs font-mono text-fg-tertiary">
                      var(--color-border)
                    </div>
                  </div>
                  <div class="rounded-lg border border-border p-4">
                    <div class="mb-2 h-16 w-full rounded bg-muted"></div>
                    <code class="text-xs text-fg-secondary">bg-muted</code>
                    <div class="mt-1 text-xs font-mono text-fg-tertiary">
                      var(--color-muted)
                    </div>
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
                    <div class="mb-2 h-16 w-full rounded bg-primary flex items-center justify-center text-white font-medium">
                      Primary
                    </div>
                    <code class="text-xs text-fg-secondary">bg-primary</code>
                    <div class="mt-1 text-xs font-mono text-fg-tertiary">
                      var(--color-primary)
                    </div>
                    <p class="mt-1 text-xs text-fg-tertiary">Azul Real (#2563EB)</p>
                  </div>
                  <div class="rounded-lg border border-border p-4">
                    <div class="mb-2 h-16 w-full rounded bg-success flex items-center justify-center text-white font-medium">
                      Success
                    </div>
                    <code class="text-xs text-fg-secondary">bg-success</code>
                    <div class="mt-1 text-xs font-mono text-fg-tertiary">
                      var(--color-success)
                    </div>
                    <p class="mt-1 text-xs text-fg-tertiary">Verde Esmeralda (#10B981)</p>
                  </div>
                  <div class="rounded-lg border border-border p-4">
                    <div class="mb-2 h-16 w-full rounded bg-warning flex items-center justify-center text-white font-medium">
                      Warning
                    </div>
                    <code class="text-xs text-fg-secondary">bg-warning</code>
                    <div class="mt-1 text-xs font-mono text-fg-tertiary">
                      var(--color-warning)
                    </div>
                    <p class="mt-1 text-xs text-fg-tertiary">Âmbar Quente (#F59E0B)</p>
                  </div>
                  <div class="rounded-lg border border-border p-4">
                    <div class="mb-2 h-16 w-full rounded bg-error flex items-center justify-center text-white font-medium">
                      Error
                    </div>
                    <code class="text-xs text-fg-secondary">bg-error</code>
                    <div class="mt-1 text-xs font-mono text-fg-tertiary">
                      var(--color-error)
                    </div>
                  </div>
                  <div class="rounded-lg border border-border p-4">
                    <div class="mb-2 h-16 w-full rounded bg-info flex items-center justify-center text-white font-medium">
                      Info
                    </div>
                    <code class="text-xs text-fg-secondary">bg-info</code>
                    <div class="mt-1 text-xs font-mono text-fg-tertiary">
                      var(--color-info)
                    </div>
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
                  <div class="mt-1 text-xs font-mono text-fg-tertiary">
                    Azul Real (#2563EB)
                  </div>
                </div>
                <div class="rounded-lg border border-border p-4">
                  <div class="mb-2 flex gap-2">
                    <div class="h-12 flex-1 rounded bg-success-600" title="#10B981 - Verde Esmeralda"></div>
                    <div class="h-12 flex-1 rounded bg-success-500"></div>
                    <div class="h-12 flex-1 rounded bg-success-400"></div>
                  </div>
                  <code class="text-xs text-fg-secondary">success-*</code>
                  <div class="mt-1 text-xs font-mono text-fg-tertiary">
                    Verde Esmeralda (#10B981)
                  </div>
                </div>
                <div class="rounded-lg border border-border p-4">
                  <div class="mb-2 flex gap-2">
                    <div class="h-12 flex-1 rounded bg-warning-600" title="#F59E0B - Âmbar Quente"></div>
                    <div class="h-12 flex-1 rounded bg-warning-500"></div>
                    <div class="h-12 flex-1 rounded bg-warning-400"></div>
                  </div>
                  <code class="text-xs text-fg-secondary">warning-*</code>
                  <div class="mt-1 text-xs font-mono text-fg-tertiary">
                    Âmbar Quente (#F59E0B)
                  </div>
                </div>
                <div class="rounded-lg border border-border p-4">
                  <div class="mb-2 flex gap-2">
                    <div class="h-12 flex-1 rounded bg-danger-600"></div>
                    <div class="h-12 flex-1 rounded bg-danger-500"></div>
                    <div class="h-12 flex-1 rounded bg-danger-400"></div>
                  </div>
                  <code class="text-xs text-fg-secondary">danger-*</code>
                  <div class="mt-1 text-sm font-mono text-fg-tertiary">
                    var(--color-danger-*)
                  </div>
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
                  <div class="bg-primary-200 rounded" style="padding: var(--spacing-1);"></div>
                  <code class="text-sm text-fg-secondary">p-1 (4px / var(--spacing-1))</code>
                </div>
                <div class="flex items-center gap-4">
                  <div class="bg-primary-300 rounded" style="padding: var(--spacing-2);"></div>
                  <code class="text-sm text-fg-secondary">p-2 (8px / var(--spacing-2))</code>
                </div>
                <div class="flex items-center gap-4">
                  <div class="bg-primary-400 rounded" style="padding: var(--spacing-4);"></div>
                  <code class="text-sm text-fg-secondary">p-4 (16px / var(--spacing-4))</code>
                </div>
                <div class="flex items-center gap-4">
                  <div class="bg-primary-500 rounded" style="padding: var(--spacing-6);"></div>
                  <code class="text-sm text-fg-secondary">p-6 (24px / var(--spacing-6))</code>
                </div>
                <div class="flex items-center gap-4">
                  <div class="bg-primary-600 rounded" style="padding: var(--spacing-8);"></div>
                  <code class="text-sm text-fg-secondary">p-8 (32px / var(--spacing-8))</code>
                </div>
              </div>
              <p class="mt-4 text-sm text-fg-secondary">
                💡 Todos os espaçamentos vêm de tokens CSS primitivos (--spacing-*)
              </p>
            </div>
          </div>
        </TorqCard>

        <!-- Validação de Dark Mode -->
        <TorqCard title="🌙 Validação de Dark Mode" padding="xl" class="shadow-xl">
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
                  data-theme: <strong class="text-fg">{{ isDark ? '"dark"' : 'não definido (light)' }}</strong>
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
                <p class="mt-2 text-xs text-fg-tertiary">
                  Cinza claro → Cinza médio (dark)
                </p>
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
        </TorqCard>

        <!-- Validação de Componentes -->
        <TorqCard title="🧩 Validação de Componentes" padding="xl" class="shadow-xl">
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
              <h3 class="mb-6 text-2xl font-bold text-fg">TorqTextField - Campos de Texto Formatados</h3>
              <div class="space-y-6 rounded-lg border border-border p-6">
                <TorqTextField label="CPF" hint="Com formatação automática" cpf :habilitado="true" :clearable="true" />
                <TorqTextField label="Telefone" hint="Com máscara de telefone" :habilitado="true" :clearable="true" />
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
                <TorqCard title="Card Básico" padding="md">
                  <p class="text-fg-secondary">Este é um card básico com título e padding médio</p>
                </TorqCard>
                <TorqCard title="Card com Subtítulo" subtitle="Subtítulo do card" padding="lg">
                  <p class="text-fg-secondary">Card com título, subtítulo e padding grande</p>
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
