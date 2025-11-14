// css auto-injetado - side effect intencional
import "./style.css";

// exportar componentes
export { default as TorqBtn } from "./components/TorqBtn.vue";
export { default as TorqInput } from "./components/TorqInput.vue";
export { default as TorqTextField } from "./components/TorqTextField.vue";
export { default as TorqComboField } from "./components/TorqComboField.vue";
export { default as TorqAlert } from "./components/TorqAlert.vue";
export { default as TorqCard } from "./components/TorqCard.vue";
export { default as TorqDivider } from "./components/TorqDivider.vue";
export { default as TorqHeader } from "./components/TorqHeader.vue";
export { default as TorqSection } from "./components/TorqSection.vue";
export { default as TorqAvatar } from "./components/TorqAvatar.vue";
export { default as TorqIcon } from "./components/TorqIcon.vue";
export { default as TorqDateField } from "./components/TorqDateField.vue";
export { default as TorqMoneyField } from "./components/TorqMoneyField.vue";
export { default as TorqDataTable } from "./components/TorqDataTable.vue";
export { default as TorqDialog } from "./components/TorqDialog.vue";
export { default as TorqTreeView } from "./components/TorqTreeView.vue";
export { default as TorqTreeNode } from "./components/TorqTreeNode.vue";
export { default as TorqBreadcrumb } from "./components/TorqBreadcrumb.vue";
export type { BreadcrumbItem } from "./components/breadcrumb-types";
export type { TorqHeaderNavigationItem, TorqHeaderLogo } from "./components/TorqHeader.vue";
export { default as TorqCheckbox } from "./components/TorqCheckbox.vue";
export { default as TorqChip } from "./components/TorqChip.vue";
export { default as TorqContextMenu } from "./components/TorqContextMenu.vue";
export { default as TorqSwitch } from "./components/TorqSwitch.vue";
export { default as TorqSlider } from "./components/TorqSlider.vue";
export { default as TorqStepper } from "./components/TorqStepper.vue";
export { default as TorqTabs } from "./components/TorqTabs.vue";
export { default as TorqToolbar } from "./components/TorqToolbar.vue";
export { default as TorqToolbarButton } from "./components/TorqToolbarButton.vue";
export type { TorqToolbarButtonProps } from "./components/TorqToolbarButton.vue";
export { default as TorqContextButton } from "./components/TorqContextButton.vue";
export type { TorqContextButtonProps } from "./components/TorqContextButton.vue";
export { default as TorqComparadorContextoButton } from "./components/TorqComparadorContextoButton.vue";
export type { TorqComparadorContextoButtonProps } from "./components/TorqComparadorContextoButton.vue";
export { default as TorqConfirmDialog } from "./components/TorqConfirmDialog.vue";
export type { TorqConfirmDialogProps } from "./components/TorqConfirmDialog.vue";
export { default as TorqCrudList } from "./components/TorqCrudList.vue";
export { default as TorqProductConfigurator } from "./components/TorqProductConfigurator.vue";
export { default as TorqConfiguratorStep } from "./components/TorqConfiguratorStep.vue";
export { default as TorqConfiguratorSection } from "./components/TorqConfiguratorSection.vue";
export { default as TorqConfiguratorField } from "./components/TorqConfiguratorField.vue";
export { default as TorqNotificationContainer } from "./components/TorqNotificationContainer.vue";
export { default as TorqErrorDashboard } from "./components/TorqErrorDashboard.vue";
export { default as TorqJsonEditor } from "./components/TorqJsonEditor.vue";
export { default as TorqTimelineItem } from "./components/TorqTimelineItem.vue";
export { default as TorqSplitterPanel } from "./components/TorqSplitterPanel.vue";

// exportar composables
export { useTorqDarkMode } from "./composables/useTorqDarkMode";
export { useTorqBtn } from "./composables/useTorqBtn";
export { useTorqInput } from "./composables/useTorqInput";
export type { UseTorqInputProps } from "./composables/useTorqInput";
export { useTorqTextField } from "./composables/useTorqTextField";
export type { UseTorqTextFieldProps } from "./composables/useTorqTextField";
export { useTorqComboField } from "./composables/useTorqComboField";
export { useTorqMoneyField } from "./composables/useTorqMoneyField";
export { useTorqDataTable } from "./composables/useTorqDataTable";
export type {
  UseTorqDataTableProps,
  DataTableColumn,
  FetchDataParams,
  FetchDataResponse,
  FetchDataFunction,
  CacheOptions,
  PollingOptions,
  RetryOptions,
  ErrorState,
  LoadingState,
} from "./composables/useTorqDataTable";
export {
  normalizeQuarkusResponse,
  normalizeSpringResponse,
  normalizeDjangoResponse,
  normalizeNodeResponse,
  buildQuarkusQueryParams,
  buildSpringQueryParams,
  buildDjangoQueryParams,
  buildNodeQueryParams,
} from "./utils/data-table-helpers";
export { useTorqDialog } from "./composables/useTorqDialog";
export type { UseTorqDialogProps } from "./composables/useTorqDialog";
export { useTorqFieldPermissions } from "./composables/useTorqFieldPermissions";
export { useTorqTreeView } from "./composables/useTorqTreeView";
export type { UseTorqTreeViewProps, TorqTreeItem } from "./composables/useTorqTreeView";
export { useTorqTreeKeyboard } from "./composables/useTorqTreeKeyboard";
export { useTorqVirtualScroll } from "./composables/useTorqVirtualScroll";
export { useTorqDateField } from "./composables/useTorqDateField";
export { useTorqBreadcrumb } from "./composables/useTorqBreadcrumb";
export { useTorqCheckbox } from "./composables/useTorqCheckbox";
export { useTorqChip } from "./composables/useTorqChip";
export { useTorqContextMenu } from "./composables/useTorqContextMenu";
export { useTorqSwitch } from "./composables/useTorqSwitch";
export { useTorqAlert } from "./composables/useTorqAlert";
export type { UseTorqAlertProps } from "./composables/useTorqAlert";
export { useTorqSlider } from "./composables/useTorqSlider";
export { useTorqStepper } from "./composables/useTorqStepper";
export type {
  StepperStep,
  UseTorqStepperProps,
  UseTorqStepperReturn,
} from "./composables/useTorqStepper";
export { useTorqCrudList } from "./composables/useTorqCrudList";
export type {
  CrudField,
  UseTorqCrudListOptions,
  UseTorqCrudListReturn,
} from "./composables/useTorqCrudList";
export { useTorqPricing } from "./composables/useTorqPricing";
export type {
  PricingData,
  UseTorqPricingOptions,
  UseTorqPricingReturn,
} from "./composables/useTorqPricing";
export { useTorqEnvironment } from "./composables/useTorqEnvironment";
export type {
  UseTorqEnvironmentOptions,
  UseTorqEnvironmentReturn,
} from "./composables/useTorqEnvironment";
export { useTorqConfirmDialog } from "./composables/useTorqConfirmDialog";
export type {
  DialogType,
  UseTorqConfirmDialogOptions,
  UseTorqConfirmDialogReturn,
} from "./composables/useTorqConfirmDialog";
export { useTorqAllocation } from "./composables/useTorqAllocation";
export type {
  AllocationError,
  AllocationOptions,
  UseTorqAllocationReturn,
} from "./composables/useTorqAllocation";
export { useTorqProductConfigurator } from "./composables/useTorqProductConfigurator";
export type {
  UseTorqProductConfiguratorOptions,
  UseTorqProductConfiguratorReturn,
} from "./composables/useTorqProductConfigurator";
export type {
  ConfiguratorStep,
  StepField,
  StepSection,
  StepValidation,
  StepCalculation,
  FieldType,
  SelectOption,
  ValidationResult,
  FieldRules,
  FieldCompatibility,
  CompatibilityRule,
} from "./types/product-configurator";
export type {
  ProductConfig,
  MechanicalPart,
  ElectricalModule,
  HydraulicModule,
  BomItem,
  ModuleType,
} from "./types/product-config";
export { useTorqTabs } from "./composables/useTorqTabs";
export {
  useTorqToolbar,
  useTorqToolbarSearch,
  useTorqToolbarActions,
} from "./composables/useTorqToolbar";
export { useTorqJsonEditor } from "./composables/useTorqJsonEditor";
export { useTorqTimelineItem } from "./composables/useTorqTimelineItem";
export { useTorqSplitter } from "./composables/useTorqSplitter";
export type { TabItem } from "./composables/useTorqTabs";
export type { TorqToolbarAction } from "./composables/useTorqToolbar";
export type {
  UseTorqJsonEditorProps,
  UseTorqJsonEditorState,
  JsonEditorStatus,
} from "./composables/useTorqJsonEditor";
export type {
  UseTorqTimelineItemProps,
  UseTorqTimelineItemReturn,
  TimelineItemVariant,
  TimelineItemSize,
  TimelineItemPosition,
} from "./composables/useTorqTimelineItem";
export type {
  UseTorqSplitterProps,
  UseTorqSplitterReturn,
  UseTorqSplitterEmits,
  SplitterOrientation,
  SplitterPanel,
} from "./composables/useTorqSplitter";

// exportar utilitários
export { iconRegistry } from "./utils/icon-registry";
export { logger } from "./utils/logger";
export { errorHandler } from "./utils/error-handler";
export { useTorqErrorHandler } from "./composables/useTorqErrorHandler";
export { useTorqNotifications } from "./composables/useTorqNotifications";
export { getGlobalNotifications, resetGlobalNotifications } from "./utils/notifications-global";
export type { LogLevel, LoggerConfig } from "./utils/logger";
export type { HandledError, ErrorContext, ErrorCategory } from "./utils/error-handler";
export type {
  UseTorqErrorHandlerOptions,
  UseTorqErrorHandlerReturn,
} from "./composables/useTorqErrorHandler";
export type {
  Notification,
  NotificationVariant,
  UseTorqNotificationsOptions,
  UseTorqNotificationsReturn,
} from "./composables/useTorqNotifications";

// i18n - composables e tipos
export { useI18n, initI18n } from "./i18n";
export { useTorqIntl } from "./useTorqIntl";
export type {
  Locale,
  MessageKey,
  Messages,
  I18nConfig,
  NumberFormatOptions,
  DateFormatOptions,
  CurrencyFormatOptions,
} from "./types";
export { ptBR, enUS } from "./messages";

// exportar safelist Tailwind
export { safelist } from "./safelist";
