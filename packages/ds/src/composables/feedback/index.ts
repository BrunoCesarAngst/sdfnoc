/**
 * Composables de feedback do Design System
 * Composables para alertas, diálogos e notificações
 */

export { useTorqAlert } from "@/composables/feedback/useTorqAlert";
export type { UseTorqAlertProps } from "@/composables/feedback/useTorqAlert";
export { useTorqDialog } from "@/composables/feedback/useTorqDialog";
export type { UseTorqDialogProps } from "@/composables/feedback/useTorqDialog";
export { useTorqConfirmDialog } from "@/composables/feedback/useTorqConfirmDialog";
export type {
  DialogType,
  UseTorqConfirmDialogOptions,
  UseTorqConfirmDialogReturn,
} from "@/composables/feedback/useTorqConfirmDialog";
export { useTorqNotifications } from "@/composables/feedback/useTorqNotifications";
export type {
  Notification,
  NotificationVariant,
  UseTorqNotificationsOptions,
  UseTorqNotificationsReturn,
} from "@/composables/feedback/useTorqNotifications";
export { useTorqErrorHandler } from "@/composables/feedback/useTorqErrorHandler";
export type {
  UseTorqErrorHandlerOptions,
  UseTorqErrorHandlerReturn,
} from "@/composables/feedback/useTorqErrorHandler";

