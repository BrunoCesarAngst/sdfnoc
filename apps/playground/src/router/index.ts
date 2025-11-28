import { createRouter, createWebHistory } from "vue-router";
// Import estático apenas para a Home (primeira página carregada)
import Home from "../pages/Home.vue";
import { logger } from "@torq/ds";

// Todos os outros componentes usam lazy loading (carregamento sob demanda)
// Isso reduz drasticamente a carga inicial do servidor Vite

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      name: "home",
      component: Home,
      meta: { title: "Home - Torq Design System" },
    },
    {
      path: "/components/jsoneditor",
      name: "component-jsoneditor",
      component: () => import("../pages/components/JsonEditorPage.vue"),
      meta: { title: "JSON Editor - Torq Design System" },
    },
    {
      path: "/notifications",
      name: "notifications",
      component: () => import("../pages/NotificationsPage.vue"),
      meta: { title: "Notificações - Torq Design System" },
    },
    {
      path: "/error-handler",
      name: "error-handler",
      component: () => import("../pages/ErrorHandlerPage.vue"),
      meta: { title: "Error Handler - Torq Design System" },
    },
    {
      path: "/error-dashboard",
      name: "error-dashboard",
      component: () => import("../pages/ErrorDashboardPage.vue"),
      meta: { title: "Dashboard de Erros - Torq Design System" },
    },
    {
      path: "/logger",
      name: "logger",
      component: () => import("../pages/LoggerPage.vue"),
      meta: { title: "Logger - Torq Design System" },
    },
    {
      path: "/components",
      name: "components",
      component: () => import("../pages/ComponentsPage.vue"),
      meta: { title: "Componentes - Torq Design System" },
    },
    {
      path: "/components/button",
      name: "component-button",
      component: () => import("../pages/components/ButtonPage.vue"),
      meta: { title: "Botão - Torq Design System" },
    },
    {
      path: "/components/input",
      name: "component-input",
      component: () => import("../pages/components/InputPage.vue"),
      meta: { title: "Input - Torq Design System" },
    },
    {
      path: "/components/textfield",
      name: "component-textfield",
      component: () => import("../pages/components/TextFieldPage.vue"),
      meta: { title: "TextField - Torq Design System" },
    },
    {
      path: "/components/combofield",
      name: "component-combofield",
      component: () => import("../pages/components/ComboFieldPage.vue"),
      meta: { title: "ComboField - Torq Design System" },
    },
    {
      path: "/components/datefield",
      name: "component-datefield",
      component: () => import("../pages/components/DateFieldPage.vue"),
      meta: { title: "DateField - Torq Design System" },
    },
    {
      path: "/components/moneyfield",
      name: "component-moneyfield",
      component: () => import("../pages/components/MoneyFieldPage.vue"),
      meta: { title: "MoneyField - Torq Design System" },
    },
    {
      path: "/components/checkbox",
      name: "component-checkbox",
      component: () => import("../pages/components/CheckboxPage.vue"),
      meta: { title: "Checkbox - Torq Design System" },
    },
    {
      path: "/components/switch",
      name: "component-switch",
      component: () => import("../pages/components/SwitchPage.vue"),
      meta: { title: "Switch - Torq Design System" },
    },
    {
      path: "/components/slider",
      name: "component-slider",
      component: () => import("../pages/components/SliderPage.vue"),
      meta: { title: "Slider - Torq Design System" },
    },
    {
      path: "/components/card",
      name: "component-card",
      component: () => import("../pages/components/CardPage.vue"),
      meta: { title: "Card - Torq Design System" },
    },
    {
      path: "/components/section",
      name: "component-section",
      component: () => import("../pages/components/SectionPage.vue"),
      meta: { title: "Section - Torq Design System" },
    },
    {
      path: "/components/divider",
      name: "component-divider",
      component: () => import("../pages/components/DividerPage.vue"),
      meta: { title: "Divider - Torq Design System" },
    },
    {
      path: "/components/alert",
      name: "component-alert",
      component: () => import("../pages/components/AlertPage.vue"),
      meta: { title: "Alert - Torq Design System" },
    },
    {
      path: "/components/dialog",
      name: "component-dialog",
      component: () => import("../pages/components/DialogPage.vue"),
      meta: { title: "Dialog - Torq Design System" },
    },
    {
      path: "/components/avatar",
      name: "component-avatar",
      component: () => import("../pages/components/AvatarPage.vue"),
      meta: { title: "Avatar - Torq Design System" },
    },
    {
      path: "/components/chip",
      name: "component-chip",
      component: () => import("../pages/components/ChipPage.vue"),
      meta: { title: "Chip - Torq Design System" },
    },
    {
      path: "/components/icon",
      name: "component-icon",
      component: () => import("../pages/components/IconPage.vue"),
      meta: { title: "Icon - Torq Design System" },
    },
    {
      path: "/components/breadcrumb",
      name: "component-breadcrumb",
      component: () => import("../pages/components/BreadcrumbPage.vue"),
      meta: { title: "Breadcrumb - Torq Design System" },
    },
    {
      path: "/components/tabs",
      name: "component-tabs",
      component: () => import("../pages/components/TabsPage.vue"),
      meta: { title: "Tabs - Torq Design System" },
    },
    {
      path: "/components/datatable",
      name: "component-datatable",
      component: () => import("../pages/components/DataTablePage.vue"),
      meta: { title: "DataTable - Torq Design System" },
    },
    {
      path: "/components/treeview",
      name: "component-treeview",
      component: () => import("../pages/components/TreeViewPage.vue"),
      meta: { title: "TreeView - Torq Design System" },
    },
    {
      path: "/components/contextmenu",
      name: "component-contextmenu",
      component: () => import("../pages/components/ContextMenuPage.vue"),
      meta: { title: "ContextMenu - Torq Design System" },
    },
    {
      path: "/components/toolbar",
      name: "component-toolbar",
      component: () => import("../pages/components/ToolbarPage.vue"),
      meta: { title: "Toolbar - Torq Design System" },
    },
    {
      path: "/components/crudlist",
      name: "component-crudlist",
      component: () => import("../pages/components/CrudListPage.vue"),
      meta: { title: "CrudList - Torq Design System" },
    },
    {
      path: "/components/stepper",
      name: "component-stepper",
      component: () => import("../pages/components/StepperPage.vue"),
      meta: { title: "Stepper - Torq Design System" },
    },
    {
      path: "/components/header",
      name: "component-header",
      component: () => import("../pages/components/HeaderPage.vue"),
      meta: { title: "Header - Torq Design System" },
    },
    {
      path: "/components/splitterpanel",
      name: "component-splitterpanel",
      component: () => import("../pages/components/SplitterPanelPage.vue"),
      meta: { title: "SplitterPanel - Torq Design System" },
    },
    {
      path: "/components/timelineitem",
      name: "component-timelineitem",
      component: () => import("../pages/components/TimelineItemPage.vue"),
      meta: { title: "TimelineItem - Torq Design System" },
    },
    {
      path: "/components/confirmdialog",
      name: "component-confirmdialog",
      component: () => import("../pages/components/ConfirmDialogPage.vue"),
      meta: { title: "ConfirmDialog - Torq Design System" },
    },
    {
      path: "/components/contextbutton",
      name: "component-contextbutton",
      component: () => import("../pages/components/ContextButtonPage.vue"),
      meta: { title: "ContextButton - Torq Design System" },
    },
    {
      path: "/components/notificationcontainer",
      name: "component-notificationcontainer",
      component: () => import("../pages/components/NotificationContainerPage.vue"),
      meta: { title: "NotificationContainer - Torq Design System" },
    },
    {
      path: "/components/errordashboard",
      name: "component-errordashboard",
      component: () => import("../pages/components/ErrorDashboardPage.vue"),
      meta: { title: "ErrorDashboard - Torq Design System" },
    },
    {
      path: "/components/comparadorcontextobutton",
      name: "component-comparadorcontextobutton",
      component: () => import("../pages/components/ComparadorContextoButtonPage.vue"),
      meta: { title: "ComparadorContextoButton - Torq Design System" },
    },
    {
      path: "/components/productconfigurator",
      name: "component-productconfigurator",
      component: () => import("../pages/ProductConfiguratorPage.vue"),
      meta: { title: "ProductConfigurator - Torq Design System" },
    },
    {
      path: "/torq/docs",
      name: "torq-docs",
      component: () => import("../pages/TorqDocsPage.vue"),
      meta: { title: "Guia Torq - Torq Playground" },
    },
    {
      path: "/torq/entidades",
      name: "torq-entidades",
      component: () => import("../pages/torq/EntidadeListPage.vue"),
      meta: { title: "Entidades - Torq Playground" },
    },
    {
      path: "/torq/entidades/nova",
      name: "torq-entidade-nova",
      component: () => import("../pages/torq/EntidadeDetailPage.vue"),
      meta: { title: "Nova Entidade - Torq Playground" },
    },
    {
      path: "/torq/entidades/:id",
      name: "torq-entidade-detalhe",
      component: () => import("../pages/torq/EntidadeDetailPage.vue"),
      meta: { title: "Detalhe de Entidade - Torq Playground" },
    },
    {
      path: "/torq/opcionais",
      name: "torq-opcionais",
      component: () => import("../pages/torq/OpcionalListPage.vue"),
      meta: { title: "Opcionais - Torq Playground" },
    },
    {
      path: "/torq/opcionais/novo",
      name: "torq-opcional-novo",
      component: () => import("../pages/torq/OpcionalDetailPage.vue"),
      meta: { title: "Novo Opcional - Torq Playground" },
    },
    {
      path: "/torq/opcionais/:id",
      name: "torq-opcional-detalhe",
      component: () => import("../pages/torq/OpcionalDetailPage.vue"),
      meta: { title: "Detalhe de Opcional - Torq Playground" },
    },
    {
      path: "/torq/servicos",
      name: "torq-servicos",
      component: () => import("../pages/torq/ServicoListPage.vue"),
      meta: { title: "Serviços - Torq Playground" },
    },
    {
      path: "/torq/servicos/novo",
      name: "torq-servico-novo",
      component: () => import("../pages/torq/ServicoDetailPage.vue"),
      meta: { title: "Novo Serviço - Torq Playground" },
    },
    {
      path: "/torq/servicos/:id",
      name: "torq-servico-detalhe",
      component: () => import("../pages/torq/ServicoDetailPage.vue"),
      meta: { title: "Detalhe de Serviço - Torq Playground" },
    },
    {
      path: "/torq/regras",
      name: "torq-regras",
      component: () => import("../pages/torq/RegraListPage.vue"),
      meta: { title: "Regras - Torq Playground" },
    },
    {
      path: "/torq/regras/nova",
      name: "torq-regra-nova",
      component: () => import("../pages/torq/RegraDetailPage.vue"),
      meta: { title: "Nova Regra - Torq Playground" },
    },
    {
      path: "/torq/regras/:codigo",
      name: "torq-regra-detalhe",
      component: () => import("../pages/torq/RegraDetailPage.vue"),
      meta: { title: "Detalhe de Regra - Torq Playground" },
    },
    {
      path: "/torq/editor-regras",
      name: "torq-editor-regras",
      component: () => import("../pages/torq/EditorRegrasPage.vue"),
      meta: { title: "Editor de Regras - Torq Playground" },
    },
    {
      path: "/torq/configs",
      name: "torq-configs",
      component: () => import("../pages/ConfigsPreview.vue"),
      meta: { title: "Configurações de Produtos - Torq Playground" },
    },
    {
      path: "/product-configurator",
      name: "product-configurator",
      component: () => import("../pages/ProductConfiguratorPage.vue"),
      meta: { title: "Configurador de Produto - Torq Design System" },
    },
    {
      path: "/generic-configurator",
      name: "generic-configurator",
      component: () => import("../pages/GenericConfiguratorPage.vue"),
      meta: { title: "Configurador Genérico - Torq Design System" },
    },
    {
      path: "/opportunities",
      name: "opportunities",
      component: () => import("../pages/opportunities/OpportunitiesBoardPage.vue"),
      meta: { title: "Oportunidades de Negócio - Torq Playground" },
    },
    {
      path: "/:pathMatch(.*)*",
      name: "not-found",
      redirect: "/",
    },
  ],
});

// Variável para armazenar o tempo de início da navegação
let navigationStartTime: number | null = null;

// Atualizar título da página
router.beforeEach((to, from, next) => {
  navigationStartTime = performance.now();
  const timestamp = new Date();

  document.title = (to.meta.title as string) || "Torq Design System";

  // Verificar se é primeira navegação
  const isFirstNavigation = from.name === undefined && from.path === "/";

  // Preparar informações detalhadas
  const navigationInfo = {
    timestamp: timestamp.toISOString(),
    time: timestamp.toLocaleTimeString("pt-BR"),
    date: timestamp.toLocaleDateString("pt-BR"),
    isFirstNavigation,
    from: {
      path: from.path,
      name: from.name || "(inicial)",
      params: Object.keys(from.params).length > 0 ? from.params : "(nenhum)",
      query: Object.keys(from.query).length > 0 ? from.query : "(nenhum)",
      hash: from.hash || "(nenhum)",
      fullPath: from.fullPath,
      matched: from.matched.length,
    },
    to: {
      path: to.path,
      name: to.name || "(sem nome)",
      params: Object.keys(to.params).length > 0 ? to.params : "(nenhum)",
      query: Object.keys(to.query).length > 0 ? to.query : "(nenhum)",
      hash: to.hash || "(nenhum)",
      fullPath: to.fullPath,
      meta: to.meta,
      matched: to.matched.length,
    },
    route: {
      matched: to.matched.map((m, index) => ({
        index,
        path: m.path,
        name: m.name || "(sem nome)",
        meta: m.meta,
        components: m.components ? Object.keys(m.components) : [],
      })),
    },
    navigation: {
      type: isFirstNavigation ? "Inicial" : "Transição",
      direction: from.path === "/" ? "→" : "↔",
    },
  };

  // Log detalhado apenas em desenvolvimento
  if (import.meta.env.DEV) {
    logger.debug(`🧭 Navegação de Rota ${navigationInfo.navigation.direction}`);

    // Informações temporais
    logger.debug("⏰ Temporal:", {
      timestamp: navigationInfo.timestamp,
      date: navigationInfo.date,
      time: navigationInfo.time,
      type: navigationInfo.navigation.type,
    });

    // Rota de origem
    logger.debug("📍 Origem:", {
      path: navigationInfo.from.path,
      name: navigationInfo.from.name,
      params: navigationInfo.from.params,
      query: navigationInfo.from.query,
      hash: navigationInfo.from.hash,
      fullPath: navigationInfo.from.fullPath,
      matched: navigationInfo.from.matched,
    });

    // Rota de destino
    logger.debug("🎯 Destino:", {
      path: navigationInfo.to.path,
      name: navigationInfo.to.name,
      params: navigationInfo.to.params,
      query: navigationInfo.to.query,
      hash: navigationInfo.to.hash,
      fullPath: navigationInfo.to.fullPath,
      meta: navigationInfo.to.meta,
      matched: navigationInfo.to.matched,
    });

    // Rotas matched detalhadas
    if (navigationInfo.route.matched.length > 0) {
      navigationInfo.route.matched.forEach((route, index) => {
        logger.debug(`🛣️  Rota Matched ${index + 1}:`, {
          path: route.path,
          name: route.name,
          meta: route.meta,
          components: route.components,
        });
      });
    }

    // Informações adicionais
    logger.debug("📋 Informações Adicionais:", {
      title: document.title,
      url: window.location.href,
      userAgent: navigator.userAgent,
      viewport: {
        width: window.innerWidth,
        height: window.innerHeight,
      },
    });
  }

  next();
});

// Medir tempo de navegação após conclusão
router.afterEach(() => {
  if (navigationStartTime !== null) {
    const endTime = performance.now();
    const duration = endTime - navigationStartTime;
    const durationFormatted =
      duration < 1000 ? `${duration.toFixed(2)}ms` : `${(duration / 1000).toFixed(2)}s`;
    // Log apenas em desenvolvimento
    if (import.meta.env.DEV) {
      logger.debug(`⏱️  Navegação concluída em ${durationFormatted}`);
    }
    navigationStartTime = null;
  }
});

// Log de erros de navegação
router.onError((error) => {
  logger.error("Erro na navegação", error instanceof Error ? error : new Error(String(error)));
});

export default router;
