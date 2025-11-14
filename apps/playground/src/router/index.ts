import { createRouter, createWebHistory } from "vue-router";
import Home from "../pages/Home.vue";
import NotificationsPage from "../pages/NotificationsPage.vue";
import ErrorHandlerPage from "../pages/ErrorHandlerPage.vue";
import ErrorDashboardPage from "../pages/ErrorDashboardPage.vue";
import LoggerPage from "../pages/LoggerPage.vue";
import ComponentsPage from "../pages/ComponentsPage.vue";

// Páginas de componentes
import ButtonPage from "../pages/components/ButtonPage.vue";
import InputPage from "../pages/components/InputPage.vue";
import TextFieldPage from "../pages/components/TextFieldPage.vue";
import ComboFieldPage from "../pages/components/ComboFieldPage.vue";
import DateFieldPage from "../pages/components/DateFieldPage.vue";
import MoneyFieldPage from "../pages/components/MoneyFieldPage.vue";
import CheckboxPage from "../pages/components/CheckboxPage.vue";
import SwitchPage from "../pages/components/SwitchPage.vue";
import SliderPage from "../pages/components/SliderPage.vue";
import CardPage from "../pages/components/CardPage.vue";
import SectionPage from "../pages/components/SectionPage.vue";
import DividerPage from "../pages/components/DividerPage.vue";
import AlertPage from "../pages/components/AlertPage.vue";
import DialogPage from "../pages/components/DialogPage.vue";
import AvatarPage from "../pages/components/AvatarPage.vue";
import ChipPage from "../pages/components/ChipPage.vue";
import IconPage from "../pages/components/IconPage.vue";
import BreadcrumbPage from "../pages/components/BreadcrumbPage.vue";
import TabsPage from "../pages/components/TabsPage.vue";
import DataTablePage from "../pages/components/DataTablePage.vue";
import TreeViewPage from "../pages/components/TreeViewPage.vue";
import ContextMenuPage from "../pages/components/ContextMenuPage.vue";
import ToolbarPage from "../pages/components/ToolbarPage.vue";
import JsonEditorPage from "../pages/components/JsonEditorPage.vue";
import CrudListPage from "../pages/components/CrudListPage.vue";
import StepperPage from "../pages/components/StepperPage.vue";
import HeaderPage from "../pages/components/HeaderPage.vue";
import SplitterPanelPage from "../pages/components/SplitterPanelPage.vue";
import TimelineItemPage from "../pages/components/TimelineItemPage.vue";
import ConfirmDialogPage from "../pages/components/ConfirmDialogPage.vue";
import ContextButtonPage from "../pages/components/ContextButtonPage.vue";
import NotificationContainerPage from "../pages/components/NotificationContainerPage.vue";
import ErrorDashboardPage from "../pages/components/ErrorDashboardPage.vue";
import ComparadorContextoButtonPage from "../pages/components/ComparadorContextoButtonPage.vue";
import TorqDocsPage from "../pages/TorqDocsPage.vue";
import EntidadeListPage from "../pages/torq/EntidadeListPage.vue";
import EntidadeDetailPage from "../pages/torq/EntidadeDetailPage.vue";
import OpcionalListPage from "../pages/torq/OpcionalListPage.vue";
import OpcionalDetailPage from "../pages/torq/OpcionalDetailPage.vue";
import ServicoListPage from "../pages/torq/ServicoListPage.vue";
import ServicoDetailPage from "../pages/torq/ServicoDetailPage.vue";
import RegraListPage from "../pages/torq/RegraListPage.vue";
import RegraDetailPage from "../pages/torq/RegraDetailPage.vue";
import ConfigsPreview from "../pages/ConfigsPreview.vue";
import ProductConfiguratorPage from "../pages/ProductConfiguratorPage.vue";
import GenericConfiguratorPage from "../pages/GenericConfiguratorPage.vue";
import OpportunitiesBoardPage from "../pages/opportunities/OpportunitiesBoardPage.vue";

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
      component: JsonEditorPage,
      meta: { title: "JSON Editor - Torq Design System" },
    },
    {
      path: "/notifications",
      name: "notifications",
      component: NotificationsPage,
      meta: { title: "Notificações - Torq Design System" },
    },
    {
      path: "/error-handler",
      name: "error-handler",
      component: ErrorHandlerPage,
      meta: { title: "Error Handler - Torq Design System" },
    },
    {
      path: "/error-dashboard",
      name: "error-dashboard",
      component: ErrorDashboardPage,
      meta: { title: "Dashboard de Erros - Torq Design System" },
    },
    {
      path: "/logger",
      name: "logger",
      component: LoggerPage,
      meta: { title: "Logger - Torq Design System" },
    },
    {
      path: "/components",
      name: "components",
      component: ComponentsPage,
      meta: { title: "Componentes - Torq Design System" },
    },
    {
      path: "/components/button",
      name: "component-button",
      component: ButtonPage,
      meta: { title: "Botão - Torq Design System" },
    },
    {
      path: "/components/input",
      name: "component-input",
      component: InputPage,
      meta: { title: "Input - Torq Design System" },
    },
    {
      path: "/components/textfield",
      name: "component-textfield",
      component: TextFieldPage,
      meta: { title: "TextField - Torq Design System" },
    },
    {
      path: "/components/combofield",
      name: "component-combofield",
      component: ComboFieldPage,
      meta: { title: "ComboField - Torq Design System" },
    },
    {
      path: "/components/datefield",
      name: "component-datefield",
      component: DateFieldPage,
      meta: { title: "DateField - Torq Design System" },
    },
    {
      path: "/components/moneyfield",
      name: "component-moneyfield",
      component: MoneyFieldPage,
      meta: { title: "MoneyField - Torq Design System" },
    },
    {
      path: "/components/checkbox",
      name: "component-checkbox",
      component: CheckboxPage,
      meta: { title: "Checkbox - Torq Design System" },
    },
    {
      path: "/components/switch",
      name: "component-switch",
      component: SwitchPage,
      meta: { title: "Switch - Torq Design System" },
    },
    {
      path: "/components/slider",
      name: "component-slider",
      component: SliderPage,
      meta: { title: "Slider - Torq Design System" },
    },
    {
      path: "/components/card",
      name: "component-card",
      component: CardPage,
      meta: { title: "Card - Torq Design System" },
    },
    {
      path: "/components/section",
      name: "component-section",
      component: SectionPage,
      meta: { title: "Section - Torq Design System" },
    },
    {
      path: "/components/divider",
      name: "component-divider",
      component: DividerPage,
      meta: { title: "Divider - Torq Design System" },
    },
    {
      path: "/components/alert",
      name: "component-alert",
      component: AlertPage,
      meta: { title: "Alert - Torq Design System" },
    },
    {
      path: "/components/dialog",
      name: "component-dialog",
      component: DialogPage,
      meta: { title: "Dialog - Torq Design System" },
    },
    {
      path: "/components/avatar",
      name: "component-avatar",
      component: AvatarPage,
      meta: { title: "Avatar - Torq Design System" },
    },
    {
      path: "/components/chip",
      name: "component-chip",
      component: ChipPage,
      meta: { title: "Chip - Torq Design System" },
    },
    {
      path: "/components/icon",
      name: "component-icon",
      component: IconPage,
      meta: { title: "Icon - Torq Design System" },
    },
    {
      path: "/components/breadcrumb",
      name: "component-breadcrumb",
      component: BreadcrumbPage,
      meta: { title: "Breadcrumb - Torq Design System" },
    },
    {
      path: "/components/tabs",
      name: "component-tabs",
      component: TabsPage,
      meta: { title: "Tabs - Torq Design System" },
    },
    {
      path: "/components/datatable",
      name: "component-datatable",
      component: DataTablePage,
      meta: { title: "DataTable - Torq Design System" },
    },
    {
      path: "/components/treeview",
      name: "component-treeview",
      component: TreeViewPage,
      meta: { title: "TreeView - Torq Design System" },
    },
    {
      path: "/components/contextmenu",
      name: "component-contextmenu",
      component: ContextMenuPage,
      meta: { title: "ContextMenu - Torq Design System" },
    },
    {
      path: "/components/toolbar",
      name: "component-toolbar",
      component: ToolbarPage,
      meta: { title: "Toolbar - Torq Design System" },
    },
    {
      path: "/components/crudlist",
      name: "component-crudlist",
      component: CrudListPage,
      meta: { title: "CrudList - Torq Design System" },
    },
    {
      path: "/components/stepper",
      name: "component-stepper",
      component: StepperPage,
      meta: { title: "Stepper - Torq Design System" },
    },
    {
      path: "/components/header",
      name: "component-header",
      component: HeaderPage,
      meta: { title: "Header - Torq Design System" },
    },
    {
      path: "/components/splitterpanel",
      name: "component-splitterpanel",
      component: SplitterPanelPage,
      meta: { title: "SplitterPanel - Torq Design System" },
    },
    {
      path: "/components/timelineitem",
      name: "component-timelineitem",
      component: TimelineItemPage,
      meta: { title: "TimelineItem - Torq Design System" },
    },
    {
      path: "/components/confirmdialog",
      name: "component-confirmdialog",
      component: ConfirmDialogPage,
      meta: { title: "ConfirmDialog - Torq Design System" },
    },
    {
      path: "/components/contextbutton",
      name: "component-contextbutton",
      component: ContextButtonPage,
      meta: { title: "ContextButton - Torq Design System" },
    },
    {
      path: "/components/notificationcontainer",
      name: "component-notificationcontainer",
      component: NotificationContainerPage,
      meta: { title: "NotificationContainer - Torq Design System" },
    },
    {
      path: "/components/errordashboard",
      name: "component-errordashboard",
      component: ErrorDashboardPage,
      meta: { title: "ErrorDashboard - Torq Design System" },
    },
    {
      path: "/components/comparadorcontextobutton",
      name: "component-comparadorcontextobutton",
      component: ComparadorContextoButtonPage,
      meta: { title: "ComparadorContextoButton - Torq Design System" },
    },
    {
      path: "/components/productconfigurator",
      name: "component-productconfigurator",
      component: ProductConfiguratorPage,
      meta: { title: "ProductConfigurator - Torq Design System" },
    },
    {
      path: "/torq/docs",
      name: "torq-docs",
      component: TorqDocsPage,
      meta: { title: "Guia Torq - Torq Playground" },
    },
    {
      path: "/torq/entidades",
      name: "torq-entidades",
      component: EntidadeListPage,
      meta: { title: "Entidades - Torq Playground" },
    },
    {
      path: "/torq/entidades/nova",
      name: "torq-entidade-nova",
      component: EntidadeDetailPage,
      meta: { title: "Nova Entidade - Torq Playground" },
    },
    {
      path: "/torq/entidades/:id",
      name: "torq-entidade-detalhe",
      component: EntidadeDetailPage,
      meta: { title: "Detalhe de Entidade - Torq Playground" },
    },
    {
      path: "/torq/opcionais",
      name: "torq-opcionais",
      component: OpcionalListPage,
      meta: { title: "Opcionais - Torq Playground" },
    },
    {
      path: "/torq/opcionais/novo",
      name: "torq-opcional-novo",
      component: OpcionalDetailPage,
      meta: { title: "Novo Opcional - Torq Playground" },
    },
    {
      path: "/torq/opcionais/:id",
      name: "torq-opcional-detalhe",
      component: OpcionalDetailPage,
      meta: { title: "Detalhe de Opcional - Torq Playground" },
    },
    {
      path: "/torq/servicos",
      name: "torq-servicos",
      component: ServicoListPage,
      meta: { title: "Serviços - Torq Playground" },
    },
    {
      path: "/torq/servicos/novo",
      name: "torq-servico-novo",
      component: ServicoDetailPage,
      meta: { title: "Novo Serviço - Torq Playground" },
    },
    {
      path: "/torq/servicos/:id",
      name: "torq-servico-detalhe",
      component: ServicoDetailPage,
      meta: { title: "Detalhe de Serviço - Torq Playground" },
    },
    {
      path: "/torq/regras",
      name: "torq-regras",
      component: RegraListPage,
      meta: { title: "Regras - Torq Playground" },
    },
    {
      path: "/torq/regras/nova",
      name: "torq-regra-nova",
      component: RegraDetailPage,
      meta: { title: "Nova Regra - Torq Playground" },
    },
    {
      path: "/torq/regras/:codigo",
      name: "torq-regra-detalhe",
      component: RegraDetailPage,
      meta: { title: "Detalhe de Regra - Torq Playground" },
    },
    {
      path: "/torq/configs",
      name: "torq-configs",
      component: ConfigsPreview,
      meta: { title: "Configurações de Produtos - Torq Playground" },
    },
    {
      path: "/product-configurator",
      name: "product-configurator",
      component: ProductConfiguratorPage,
      meta: { title: "Configurador de Produto - Torq Design System" },
    },
    {
      path: "/generic-configurator",
      name: "generic-configurator",
      component: GenericConfiguratorPage,
      meta: { title: "Configurador Genérico - Torq Design System" },
    },
    {
      path: "/opportunities",
      name: "opportunities",
      component: OpportunitiesBoardPage,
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
    // eslint-disable-next-line no-console
    console.group(`🧭 Navegação de Rota ${navigationInfo.navigation.direction}`);

    // Informações temporais
    // eslint-disable-next-line no-console
    console.group("⏰ Temporal");
    // eslint-disable-next-line no-console
    console.log("Timestamp ISO:", navigationInfo.timestamp);
    // eslint-disable-next-line no-console
    console.log("Data/Hora:", `${navigationInfo.date} ${navigationInfo.time}`);
    // eslint-disable-next-line no-console
    console.log("Tipo:", navigationInfo.navigation.type);
    // eslint-disable-next-line no-console
    console.groupEnd();

    // Rota de origem
    // eslint-disable-next-line no-console
    console.group("📍 Origem");
    // eslint-disable-next-line no-console
    console.log("Path:", navigationInfo.from.path);
    // eslint-disable-next-line no-console
    console.log("Name:", navigationInfo.from.name);
    // eslint-disable-next-line no-console
    console.log("Params:", navigationInfo.from.params);
    // eslint-disable-next-line no-console
    console.log("Query:", navigationInfo.from.query);
    // eslint-disable-next-line no-console
    console.log("Hash:", navigationInfo.from.hash);
    // eslint-disable-next-line no-console
    console.log("Full Path:", navigationInfo.from.fullPath);
    // eslint-disable-next-line no-console
    console.log("Matched Routes:", navigationInfo.from.matched);
    // eslint-disable-next-line no-console
    console.groupEnd();

    // Rota de destino
    // eslint-disable-next-line no-console
    console.group("🎯 Destino");
    // eslint-disable-next-line no-console
    console.log("Path:", navigationInfo.to.path);
    // eslint-disable-next-line no-console
    console.log("Name:", navigationInfo.to.name);
    // eslint-disable-next-line no-console
    console.log("Params:", navigationInfo.to.params);
    // eslint-disable-next-line no-console
    console.log("Query:", navigationInfo.to.query);
    // eslint-disable-next-line no-console
    console.log("Hash:", navigationInfo.to.hash);
    // eslint-disable-next-line no-console
    console.log("Full Path:", navigationInfo.to.fullPath);
    // eslint-disable-next-line no-console
    console.log("Meta:", navigationInfo.to.meta);
    // eslint-disable-next-line no-console
    console.log("Matched Routes:", navigationInfo.to.matched);
    // eslint-disable-next-line no-console
    console.groupEnd();

    // Rotas matched detalhadas
    if (navigationInfo.route.matched.length > 0) {
      // eslint-disable-next-line no-console
      console.group("🛣️  Rotas Matched");
      navigationInfo.route.matched.forEach((route, index) => {
        // eslint-disable-next-line no-console
        console.group(`Rota ${index + 1}`);
        // eslint-disable-next-line no-console
        console.log("Path:", route.path);
        // eslint-disable-next-line no-console
        console.log("Name:", route.name);
        // eslint-disable-next-line no-console
        console.log("Meta:", route.meta);
        // eslint-disable-next-line no-console
        console.log("Components:", route.components);
        // eslint-disable-next-line no-console
        console.groupEnd();
      });
      // eslint-disable-next-line no-console
      console.groupEnd();
    }

    // Informações adicionais
    // eslint-disable-next-line no-console
    console.group("📋 Informações Adicionais");
    // eslint-disable-next-line no-console
    console.log("Título da Página:", document.title);
    // eslint-disable-next-line no-console
    console.log("URL Completa:", window.location.href);
    // eslint-disable-next-line no-console
    console.log("User Agent:", navigator.userAgent);
    // eslint-disable-next-line no-console
    console.log("Viewport:", {
      width: window.innerWidth,
      height: window.innerHeight,
    });
    // eslint-disable-next-line no-console
    console.groupEnd();

    // eslint-disable-next-line no-console
    console.groupEnd();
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
      // eslint-disable-next-line no-console
      console.log(`⏱️  Navegação concluída em ${durationFormatted}`);
    }
    navigationStartTime = null;
  }
});

// Log de erros de navegação
router.onError((error) => {
  // Usar logger do sistema quando disponível, senão console.error apenas em dev
  if (import.meta.env.DEV) {
    // eslint-disable-next-line no-console
    console.error("Erro na navegação:", error);
  }
});

export default router;
