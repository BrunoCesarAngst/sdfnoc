/**
 * Exports de composables
 * Todos os composables do Design System são exportados aqui
 */

// Composables base
export { useTorqDarkMode } from "../composables/useTorqDarkMode";
export { useTorqBtn } from "../composables/useTorqBtn";
export type { UseTorqBtnProps } from "../composables/useTorqBtn";
export { useTorqInput } from "../composables/useTorqInput";
export type { UseTorqInputProps } from "../composables/useTorqInput";
export { useTorqTextField } from "../composables/useTorqTextField";
export type { UseTorqTextFieldProps } from "../composables/useTorqTextField";
export { useTorqComboField } from "../composables/useTorqComboField";
export { useTorqMoneyField } from "../composables/useTorqMoneyField";
export { useTorqDateField } from "../composables/useTorqDateField";
export { useTorqCheckbox } from "../composables/useTorqCheckbox";
export { useTorqSwitch } from "../composables/useTorqSwitch";
export { useTorqSlider } from "../composables/useTorqSlider";
export { useTorqChip } from "../composables/useTorqChip";
export { useTorqAlert } from "../composables/useTorqAlert";
export type { UseTorqAlertProps } from "../composables/useTorqAlert";
export { useTorqSkeleton } from "../composables/useTorqSkeleton";
export type { UseTorqSkeletonProps } from "../composables/useTorqSkeleton";

// Composables de dados
export { useTorqDataTable } from "../composables/useTorqDataTable";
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
} from "../composables/useTorqDataTable";
export { useTorqTreeView } from "../composables/useTorqTreeView";
export type { UseTorqTreeViewProps, TorqTreeItem } from "../composables/useTorqTreeView";
export { useTorqTreeKeyboard } from "../composables/useTorqTreeKeyboard";
export { useTorqVirtualScroll } from "../composables/useTorqVirtualScroll";
export { useTorqTreeSearch } from "../composables/useTorqTreeSearch";
export type {
  UseTorqTreeSearchOptions,
  UseTorqTreeSearchReturn,
  TextPart,
} from "../composables/useTorqTreeSearch";
export { useTorqTreeInlineEdit } from "../composables/useTorqTreeInlineEdit";
export type {
  UseTorqTreeInlineEditOptions,
  UseTorqTreeInlineEditReturn,
} from "../composables/useTorqTreeInlineEdit";
export { useTorqTreeValidation } from "../composables/useTorqTreeValidation";
export type {
  UseTorqTreeValidationOptions,
  UseTorqTreeValidationReturn,
} from "../composables/useTorqTreeValidation";
export { useTorqBreadcrumb } from "../composables/useTorqBreadcrumb";

// Composables de interface
export { useTorqDialog } from "../composables/useTorqDialog";
export type { UseTorqDialogProps } from "../composables/useTorqDialog";
export { useTorqHeader } from "../composables/useTorqHeader";
export type {
  UseTorqHeaderProps,
  TorqHeaderLogo,
  TorqHeaderNavigationItem,
} from "../composables/useTorqHeader";
export { useTorqContextMenu } from "../composables/useTorqContextMenu";
export type { TorqMenuItem } from "../composables/useTorqContextMenu";
export { useTorqTabs } from "../composables/useTorqTabs";
export type { TabItem } from "../composables/useTorqTabs";
export {
  useTorqToolbar,
  useTorqToolbarSearch,
  useTorqToolbarActions,
} from "../composables/useTorqToolbar";
export type { TorqToolbarAction } from "../composables/useTorqToolbar";
export { useTorqStepper } from "../composables/useTorqStepper";
export type {
  StepperStep,
  UseTorqStepperProps,
  UseTorqStepperReturn,
} from "../composables/useTorqStepper";
export { useTorqSplitter } from "../composables/useTorqSplitter";
export type {
  UseTorqSplitterProps,
  UseTorqSplitterReturn,
  UseTorqSplitterEmits,
  SplitterOrientation,
  SplitterPanel,
} from "../composables/useTorqSplitter";

// Composables de CRUD e configuração
export { useTorqCrudList } from "../composables/useTorqCrudList";
export type {
  CrudField,
  UseTorqCrudListOptions,
  UseTorqCrudListReturn,
} from "../composables/useTorqCrudList";
export { useTorqProductConfigurator } from "../composables/useTorqProductConfigurator";
export type {
  UseTorqProductConfiguratorOptions,
  UseTorqProductConfiguratorReturn,
} from "../composables/useTorqProductConfigurator";
export { useTorqPricing } from "../composables/useTorqPricing";
export type {
  PricingData,
  UseTorqPricingOptions,
  UseTorqPricingReturn,
} from "../composables/useTorqPricing";
export { useTorqAllocation } from "../composables/useTorqAllocation";
export type {
  AllocationError,
  AllocationOptions,
  UseTorqAllocationReturn,
} from "../composables/useTorqAllocation";
export { useTorqEnvironment } from "../composables/useTorqEnvironment";
export type {
  UseTorqEnvironmentOptions,
  UseTorqEnvironmentReturn,
} from "../composables/useTorqEnvironment";
export { useTorqConfirmDialog } from "../composables/useTorqConfirmDialog";
export type {
  DialogType,
  UseTorqConfirmDialogOptions,
  UseTorqConfirmDialogReturn,
} from "../composables/useTorqConfirmDialog";

// Composables de utilitários
export { useTorqFieldPermissions } from "../composables/useTorqFieldPermissions";
export { useTorqErrorHandler } from "../composables/useTorqErrorHandler";
export type {
  UseTorqErrorHandlerOptions,
  UseTorqErrorHandlerReturn,
} from "../composables/useTorqErrorHandler";
export { useTorqNotifications } from "../composables/useTorqNotifications";
export type {
  Notification,
  NotificationVariant,
  UseTorqNotificationsOptions,
  UseTorqNotificationsReturn,
} from "../composables/useTorqNotifications";
export { useTorqJsonEditor } from "../composables/useTorqJsonEditor";
export type {
  UseTorqJsonEditorProps,
  UseTorqJsonEditorState,
  JsonEditorStatus,
} from "../composables/useTorqJsonEditor";
export { useTorqTimelineItem } from "../composables/useTorqTimelineItem";
export type {
  UseTorqTimelineItemProps,
  UseTorqTimelineItemReturn,
  TimelineItemVariant,
  TimelineItemSize,
  TimelineItemPosition,
} from "../composables/useTorqTimelineItem";

// Tipos de configuração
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
} from "../types/product-configurator";
export type {
  ProductConfig,
  MechanicalPart,
  ElectricalModule,
  HydraulicModule,
  BomItem,
  ModuleType,
} from "../types/product-config";
