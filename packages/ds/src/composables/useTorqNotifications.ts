/**
 * Composable para gerenciar notificações toast
 *
 * Fornece uma interface reativa para exibir notificações temporárias
 * que aparecem e desaparecem automaticamente.
 */

import { ref, type Ref } from 'vue';

export type NotificationVariant = 'info' | 'success' | 'warning' | 'error';

export interface Notification {
  id: string;
  variant: NotificationVariant;
  title?: string;
  message: string;
  duration?: number; // em ms, 0 = não fecha automaticamente
  timestamp: Date;
}

export interface UseTorqNotificationsOptions {
  /** Duração padrão das notificações (ms) */
  defaultDuration?: number;
  /** Posição das notificações */
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center';
  /** Limite máximo de notificações visíveis */
  maxNotifications?: number;
}

export interface UseTorqNotificationsReturn {
  /** Lista de notificações ativas */
  notifications: Ref<Notification[]>;
  /** Adiciona uma notificação */
  add: (notification: Omit<Notification, 'id' | 'timestamp'>) => string;
  /** Remove uma notificação por ID */
  remove: (id: string) => void;
  /** Remove todas as notificações */
  clear: () => void;
  /** Adiciona notificação de info */
  info: (message: string, title?: string, duration?: number) => string;
  /** Adiciona notificação de sucesso */
  success: (message: string, title?: string, duration?: number) => string;
  /** Adiciona notificação de aviso */
  warning: (message: string, title?: string, duration?: number) => string;
  /** Adiciona notificação de erro */
  error: (message: string, title?: string, duration?: number) => string;
}

let notificationIdCounter = 0;

function generateNotificationId(): string {
  return `notification-${Date.now()}-${++notificationIdCounter}`;
}

export function useTorqNotifications(
  options: UseTorqNotificationsOptions = {}
): UseTorqNotificationsReturn {
  const {
    defaultDuration = 5000,
    maxNotifications = 5,
  } = options;

  // position é usado pelo TorqNotificationContainer, não precisa ser armazenado aqui

  const notifications = ref<Notification[]>([]);

  const add = (
    notification: Omit<Notification, 'id' | 'timestamp'>
  ): string => {
    const id = generateNotificationId();
    const newNotification: Notification = {
      ...notification,
      id,
      duration: notification.duration ?? defaultDuration,
      timestamp: new Date(),
    };

    notifications.value.push(newNotification);

    // Limitar número de notificações
    if (notifications.value.length > maxNotifications) {
      notifications.value.shift();
    }

    // Auto-remover se tiver duração
    if (newNotification.duration && newNotification.duration > 0) {
      setTimeout(() => {
        remove(id);
      }, newNotification.duration);
    }

    return id;
  };

  const remove = (id: string): void => {
    const index = notifications.value.findIndex((n) => n.id === id);
    if (index !== -1) {
      notifications.value.splice(index, 1);
    }
  };

  const clear = (): void => {
    notifications.value = [];
  };

  const info = (
    message: string,
    title?: string,
    duration?: number
  ): string => {
    return add({ variant: 'info', message, title, duration });
  };

  const success = (
    message: string,
    title?: string,
    duration?: number
  ): string => {
    return add({ variant: 'success', message, title, duration });
  };

  const warning = (
    message: string,
    title?: string,
    duration?: number
  ): string => {
    return add({ variant: 'warning', message, title, duration });
  };

  const error = (
    message: string,
    title?: string,
    duration?: number
  ): string => {
    return add({ variant: 'error', message, title, duration });
  };

  return {
    notifications,
    add,
    remove,
    clear,
    info,
    success,
    warning,
    error,
  };
}

