/**
 * Sistema global de notificações
 *
 * Fornece uma instância singleton de notificações que pode ser usada
 * em toda a aplicação, especialmente para integração com error handler.
 */

import {
  useTorqNotifications,
  type UseTorqNotificationsOptions,
} from "../composables/useTorqNotifications";

let globalNotificationsInstance: ReturnType<typeof useTorqNotifications> | null = null;

/**
 * Obtém ou cria a instância global de notificações
 */
export function getGlobalNotifications(
  options?: UseTorqNotificationsOptions
): ReturnType<typeof useTorqNotifications> {
  if (!globalNotificationsInstance) {
    globalNotificationsInstance = useTorqNotifications(
      options || {
        defaultDuration: 5000,
        position: "top-right",
        maxNotifications: 5,
      }
    );
  }
  return globalNotificationsInstance;
}

/**
 * Reseta a instância global (útil para testes)
 */
export function resetGlobalNotifications(): void {
  globalNotificationsInstance = null;
}
