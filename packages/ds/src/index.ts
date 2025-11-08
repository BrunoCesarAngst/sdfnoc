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
export { default as TorqCheckbox } from "./components/TorqCheckbox.vue";
export { default as TorqChip } from "./components/TorqChip.vue";
export { default as TorqContextMenu } from "./components/TorqContextMenu.vue";
export { default as TorqSwitch } from "./components/TorqSwitch.vue";
export { default as TorqSlider } from "./components/TorqSlider.vue";
export { default as TorqTabs } from "./components/TorqTabs.vue";
export { default as TorqToolbar } from "./components/TorqToolbar.vue";
export { default as TorqNotificationContainer } from "./components/TorqNotificationContainer.vue";
export { default as TorqErrorDashboard } from "./components/TorqErrorDashboard.vue";
export { default as TorqJsonEditor } from "./components/TorqJsonEditor.vue";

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
export type { UseTorqDataTableProps, DataTableColumn } from "./composables/useTorqDataTable";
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
export { useTorqSlider } from "./composables/useTorqSlider";
export { useTorqTabs } from "./composables/useTorqTabs";
export {
  useTorqToolbar,
  useTorqToolbarSearch,
  useTorqToolbarActions,
} from "./composables/useTorqToolbar";
export { useTorqJsonEditor } from "./composables/useTorqJsonEditor";
export type { TabItem } from "./composables/useTorqTabs";
export type { TorqToolbarAction } from "./composables/useTorqToolbar";
export type {
  UseTorqJsonEditorProps,
  UseTorqJsonEditorState,
  JsonEditorStatus,
} from "./composables/useTorqJsonEditor";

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
