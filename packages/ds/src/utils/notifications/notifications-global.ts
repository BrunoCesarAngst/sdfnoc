/**
 * Sistema global de notificações
 *
 * Fornece uma instância singleton de notificações que pode ser usada
 * em toda a aplicação, especialmente para integração com error handler.
 */

import {
  useTorqNotifications,
  type UseTorqNotificationsOptions,
} from "../../composables/useTorqNotifications";

let globalNotificationsInstance: ReturnType<typeof useTorqNotifications> | null = null;

/**
 * Obtém ou cria a instância global de notificações.
 * Esta função garante que apenas uma instância de notificações exista em toda a aplicação,
 * permitindo que qualquer parte do código mostre notificações sem precisar passar props.
 *
 * @param options - Opções de configuração para a instância de notificações (usadas apenas na primeira chamada)
 * @returns Instância singleton de notificações
 *
 * @example
 * ```ts
 * const notifications = getGlobalNotifications({
 *   defaultDuration: 3000,
 *   position: "top-center"
 * });
 *
 * notifications.success("Operação concluída!");
 * ```
 */
export function getGlobalNotifications(
  options?: UseTorqNotificationsOptions,
): ReturnType<typeof useTorqNotifications> {
  if (!globalNotificationsInstance) {
    globalNotificationsInstance = useTorqNotifications(
      options || {
        defaultDuration: 5000,
        position: "top-right",
        maxNotifications: 5,
      },
    );
  }
  return globalNotificationsInstance;
}

/**
 * Reseta a instância global de notificações.
 * Útil principalmente em testes para garantir isolamento entre testes.
 *
 * @example
 * ```ts
 * afterEach(() => {
 *   resetGlobalNotifications();
 * });
 * ```
 */
export function resetGlobalNotifications(): void {
  globalNotificationsInstance = null;
}
