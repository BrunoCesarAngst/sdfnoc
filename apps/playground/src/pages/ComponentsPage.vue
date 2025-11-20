<script setup lang="ts">
import { useRouter } from "vue-router";
import { TorqCard, TorqBtn, TorqIcon, TorqSection } from "@torq/ds";

const router = useRouter();

// Lista completa de componentes do DS
const components = [
  {
    id: "button",
    name: "Botão",
    description: "Botão com múltiplas variantes e estados",
    icon: "mdi:button-cursor",
    category: "Formulários",
    color: "primary",
  },
  {
    id: "input",
    name: "Input",
    description: "Campo de entrada de texto básico",
    icon: "mdi:text-box",
    category: "Formulários",
    color: "primary",
  },
  {
    id: "textfield",
    name: "TextField",
    description: "Campo de texto avançado com validação",
    icon: "mdi:form-textbox",
    category: "Formulários",
    color: "primary",
  },
  {
    id: "combofield",
    name: "ComboField",
    description: "Campo combinado (input + select)",
    icon: "mdi:menu-down",
    category: "Formulários",
    color: "primary",
  },
  {
    id: "datefield",
    name: "DateField",
    description: "Campo de seleção de data",
    icon: "mdi:calendar",
    category: "Formulários",
    color: "primary",
  },
  {
    id: "moneyfield",
    name: "MoneyField",
    description: "Campo monetário com formatação",
    icon: "mdi:currency-usd",
    category: "Formulários",
    color: "primary",
  },
  {
    id: "checkbox",
    name: "Checkbox",
    description: "Caixa de seleção",
    icon: "mdi:checkbox-marked",
    category: "Formulários",
    color: "primary",
  },
  {
    id: "switch",
    name: "Switch",
    description: "Interruptor toggle",
    icon: "mdi:toggle-switch",
    category: "Formulários",
    color: "primary",
  },
  {
    id: "slider",
    name: "Slider",
    description: "Controle deslizante",
    icon: "mdi:slider",
    category: "Formulários",
    color: "primary",
  },
  {
    id: "card",
    name: "Card",
    description: "Cartões e containers",
    icon: "mdi:card",
    category: "Layout",
    color: "info",
  },
  {
    id: "section",
    name: "Section",
    description: "Seções de conteúdo",
    icon: "mdi:view-dashboard",
    category: "Layout",
    color: "info",
  },
  {
    id: "divider",
    name: "Divider",
    description: "Separador visual",
    icon: "mdi:minus",
    category: "Layout",
    color: "info",
  },
  {
    id: "alert",
    name: "Alert",
    description: "Alertas e notificações",
    icon: "mdi:alert",
    category: "Feedback",
    color: "warning",
  },
  {
    id: "dialog",
    name: "Dialog",
    description: "Diálogos modais",
    icon: "mdi:dialog",
    category: "Feedback",
    color: "warning",
  },
  {
    id: "avatar",
    name: "Avatar",
    description: "Avatar de usuário",
    icon: "mdi:account-circle",
    category: "Dados",
    color: "success",
  },
  {
    id: "chip",
    name: "Chip",
    description: "Tags e badges",
    icon: "mdi:tag",
    category: "Dados",
    color: "success",
  },
  {
    id: "icon",
    name: "Icon",
    description: "Sistema de ícones",
    icon: "mdi:emoticon",
    category: "Dados",
    color: "success",
  },
  {
    id: "breadcrumb",
    name: "Breadcrumb",
    description: "Navegação breadcrumb",
    icon: "mdi:home-variant",
    category: "Navegação",
    color: "info",
  },
  {
    id: "tabs",
    name: "Tabs",
    description: "Abas de navegação",
    icon: "mdi:tab",
    category: "Navegação",
    color: "info",
  },
  {
    id: "datatable",
    name: "DataTable",
    description: "Tabela de dados",
    icon: "mdi:table",
    category: "Dados",
    color: "success",
  },
  {
    id: "jsoneditor",
    name: "JsonEditor",
    description: "Editor de JSON com validação e ações rápidas",
    icon: "mdi:code-json",
    category: "Dados",
    color: "info",
  },
  {
    id: "treeview",
    name: "TreeView",
    description: "Visualização em árvore",
    icon: "mdi:file-tree",
    category: "Dados",
    color: "success",
  },
  {
    id: "contextmenu",
    name: "ContextMenu",
    description: "Menu de contexto",
    icon: "mdi:menu",
    category: "Navegação",
    color: "info",
  },
  {
    id: "toolbar",
    name: "Toolbar",
    description: "Barra de ferramentas",
    icon: "mdi:toolbar",
    category: "Layout",
    color: "info",
  },
  {
    id: "crudlist",
    name: "CrudList",
    description: "Listagem completa com CRUD integrado",
    icon: "mdi:table-edit",
    category: "Dados",
    color: "success",
  },
  {
    id: "stepper",
    name: "Stepper",
    description: "Navegação por etapas com indicador de progresso",
    icon: "mdi:step-forward",
    category: "Navegação",
    color: "info",
  },
  {
    id: "header",
    name: "Header",
    description: "Cabeçalho da aplicação com navegação e busca",
    icon: "mdi:header",
    category: "Layout",
    color: "info",
  },
  {
    id: "splitterpanel",
    name: "SplitterPanel",
    description: "Painel divisível redimensionável",
    icon: "mdi:view-split-vertical",
    category: "Layout",
    color: "info",
  },
  {
    id: "timelineitem",
    name: "TimelineItem",
    description: "Item de linha do tempo cronológica",
    icon: "mdi:timeline",
    category: "Dados",
    color: "success",
  },
  {
    id: "confirmdialog",
    name: "ConfirmDialog",
    description: "Diálogo de confirmação com ações",
    icon: "mdi:alert-circle-check",
    category: "Feedback",
    color: "warning",
  },
  {
    id: "contextbutton",
    name: "ContextButton",
    description: "Botão com menu de contexto",
    icon: "mdi:dots-vertical",
    category: "Formulários",
    color: "primary",
  },
  {
    id: "productconfigurator",
    name: "ProductConfigurator",
    description: "Configurador de produto com etapas",
    icon: "mdi:wrench",
    category: "Layout",
    color: "info",
  },
  {
    id: "notificationcontainer",
    name: "NotificationContainer",
    description: "Container para exibir notificações do sistema",
    icon: "mdi:bell-ring",
    category: "Feedback",
    color: "warning",
  },
  {
    id: "errordashboard",
    name: "ErrorDashboard",
    description: "Dashboard para visualização e gerenciamento de erros",
    icon: "mdi:alert-circle",
    category: "Feedback",
    color: "warning",
  },
  {
    id: "comparadorcontextobutton",
    name: "ComparadorContextoButton",
    description: "Botão para comparar e selecionar contextos",
    icon: "mdi:compare-horizontal",
    category: "Formulários",
    color: "primary",
  },
];

// Agrupar por categoria
const componentsByCategory = components.reduce(
  (acc, comp) => {
    if (!acc[comp.category]) {
      acc[comp.category] = [];
    }
    acc[comp.category].push(comp);
    return acc;
  },
  {} as Record<string, typeof components>,
);

// Função para obter classes de cor baseadas nos tokens
function getColorClasses(color: string) {
  const colorMap: Record<string, string> = {
    primary:
      "bg-primary-50 border-primary-200 text-primary-900 hover:bg-primary-100 dark:bg-primary-950 dark:border-primary-800 dark:text-primary-100",
    success:
      "bg-success-50 border-success-200 text-success-900 hover:bg-success-100 dark:bg-success-950 dark:border-success-800 dark:text-success-100",
    warning:
      "bg-warning-50 border-warning-200 text-warning-900 hover:bg-warning-100 dark:bg-warning-950 dark:border-warning-800 dark:text-warning-100",
    info: "bg-info-50 border-info-200 text-info-900 hover:bg-info-100 dark:bg-info-950 dark:border-info-800 dark:text-info-100",
  };
  return colorMap[color] || colorMap.primary;
}

function getIconColorClasses(color: string) {
  const colorMap: Record<string, string> = {
    primary: "text-primary-600 dark:text-primary-400",
    success: "text-success-600 dark:text-success-400",
    warning: "text-warning-600 dark:text-warning-400",
    info: "text-info-600 dark:text-info-400",
  };
  return colorMap[color] || colorMap.primary;
}
</script>

<template>
  <div class="relative z-0 space-y-8">
    <TorqSection>
      <h1 class="text-fg mb-3 text-4xl font-bold">Componentes do Design System</h1>
      <p class="text-fg-secondary text-lg">
        Explore todos os componentes disponíveis no Torq Design System. Cada componente possui
        exemplos práticos e documentação de uso.
      </p>
    </TorqSection>

    <!-- Componentes por categoria -->
    <div
      v-for="(categoryComponents, category) in componentsByCategory"
      :key="category"
      class="space-y-4"
    >
      <div class="mb-4 flex items-center gap-3">
        <div class="bg-border h-px flex-1"></div>
        <h2 class="text-fg px-4 text-2xl font-semibold">{{ category }}</h2>
        <div class="bg-border h-px flex-1"></div>
      </div>

      <div class="relative z-0 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <TorqCard
          v-for="comp in categoryComponents"
          :key="comp.id"
          class="relative z-0 cursor-pointer border-2 transition-all duration-200 hover:shadow-lg"
          :class="getColorClasses(comp.color)"
          @click="router.push(`/components/${comp.id}`)"
        >
          <div class="flex items-start gap-4">
            <div class="relative z-0 shrink-0">
              <div
                class="bg-bg-secondary relative z-0 rounded-lg p-3 dark:bg-gray-800"
                :class="getIconColorClasses(comp.color)"
              >
                <TorqIcon
                  :icon="comp.icon"
                  size="32"
                />
              </div>
            </div>
            <div class="min-w-0 flex-1">
              <h3 class="mb-1 text-lg font-semibold">{{ comp.name }}</h3>
              <p class="mb-3 line-clamp-2 text-sm opacity-80">{{ comp.description }}</p>
              <TorqBtn
                variant="primary"
                size="sm"
                @click.stop="router.push(`/components/${comp.id}`)"
              >
                Ver demonstração
                <TorqIcon
                  icon="mdi:arrow-right"
                  size="16"
                  class="ml-1"
                />
              </TorqBtn>
            </div>
          </div>
        </TorqCard>
      </div>
    </div>

    <!-- Estatísticas -->
    <TorqCard
      class="from-primary-50 to-info-50 dark:from-primary-950 dark:to-info-950 border-primary-200 dark:border-primary-800 relative z-0 bg-gradient-to-r"
    >
      <div class="grid grid-cols-1 gap-6 text-center md:grid-cols-4">
        <div>
          <div class="text-primary-600 dark:text-primary-400 mb-1 text-3xl font-bold">
            {{ components.length }}
          </div>
          <div class="text-fg-secondary text-sm">Componentes</div>
        </div>
        <div>
          <div class="text-success-600 dark:text-success-400 mb-1 text-3xl font-bold">
            {{ Object.keys(componentsByCategory).length }}
          </div>
          <div class="text-fg-secondary text-sm">Categorias</div>
        </div>
        <div>
          <div class="text-info-600 dark:text-info-400 mb-1 text-3xl font-bold">100%</div>
          <div class="text-fg-secondary text-sm">Acessível</div>
        </div>
        <div>
          <div class="text-warning-600 dark:text-warning-400 mb-1 text-3xl font-bold">WCAG</div>
          <div class="text-fg-secondary text-sm">AA Compliant</div>
        </div>
      </div>
    </TorqCard>
  </div>
</template>

<style scoped>
/* Garantir que todos os elementos da página fiquem abaixo do header (z-index: 9999) */
.space-y-8 > * {
  position: relative;
  z-index: 0;
}

/* Garantir que cards e ícones não ultrapassem o header */
.torq-card,
[class*="grid"] {
  position: relative;
  z-index: 0;
}
</style>
