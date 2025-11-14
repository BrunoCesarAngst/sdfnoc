<script setup lang="ts">
import { computed, unref } from "vue";
import TorqAlert from "./TorqAlert.vue";
import TorqIcon from "./TorqIcon.vue";
import type { Notification, NotificationVariant } from "../composables/useTorqNotifications";
import type { Ref } from "vue";

export interface TorqNotificationContainerProps {
  notifications: Notification[] | Ref<Notification[]>;
  position?:
    | "top-right"
    | "top-left"
    | "bottom-right"
    | "bottom-left"
    | "top-center"
    | "bottom-center";
}

const props = withDefaults(defineProps<TorqNotificationContainerProps>(), {
  position: "top-right",
});

const emit = defineEmits<{
  close: [id: string];
}>();

const positionClasses = computed(() => {
  // Padding responsivo: menor em mobile, maior em desktop
  const classes: Record<string, string> = {
    "top-right": "top-2 right-2 sm:top-4 sm:right-4",
    "top-left": "top-2 left-2 sm:top-4 sm:left-4",
    "bottom-right": "bottom-2 right-2 sm:bottom-4 sm:right-4",
    "bottom-left": "bottom-2 left-2 sm:bottom-4 sm:left-4",
    "top-center": "top-2 left-1/2 -translate-x-1/2 sm:top-4",
    "bottom-center": "bottom-2 left-1/2 -translate-x-1/2 sm:bottom-4",
  };
  return classes[props.position] || classes["top-right"];
});

const variantMap: Record<NotificationVariant, "info" | "success" | "warning" | "error"> = {
  info: "info",
  success: "success",
  warning: "warning",
  error: "error",
};

// Garantir que notifications seja reativo
const notificationsList = computed(() => {
  return unref(props.notifications);
});

function handleClose(id: string) {
  emit("close", id);
}
</script>

<template>
  <Teleport to="body">
    <div
      :class="['fixed z-[9999] pointer-events-none', positionClasses]"
      role="region"
      aria-live="polite"
      aria-label="Notificações"
    >
      <TransitionGroup
        name="notification"
        tag="div"
        class="flex flex-col gap-2 w-[calc(100vw-1rem)] min-w-[280px] max-w-[calc(100vw-1rem)] sm:min-w-[320px] sm:max-w-[420px]"
      >
        <div
          v-for="notification in notificationsList"
          :key="notification.id"
          class="pointer-events-auto"
        >
          <TorqAlert
            :variant="variantMap[notification.variant]"
            :closable="true"
            @close="handleClose(notification.id)"
          >
            <div class="flex items-start gap-2">
              <TorqIcon
                :icon="
                  notification.variant === 'error'
                    ? 'mdi:alert-circle'
                    : notification.variant === 'warning'
                      ? 'mdi:alert'
                      : notification.variant === 'success'
                        ? 'mdi:check-circle'
                        : 'mdi:information'
                "
                :size="20"
                class="flex-shrink-0 mt-0.5"
              />
              <div class="flex-1 min-w-0">
                <div v-if="notification.title" class="font-semibold mb-1">
                  {{ notification.title }}
                </div>
                <div class="text-sm">{{ notification.message }}</div>
              </div>
            </div>
          </TorqAlert>
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<style scoped>
.notification-enter-active,
.notification-leave-active {
  transition: all 0.3s ease;
}

.notification-enter-from {
  opacity: 0;
  transform: translateX(100%);
}

.notification-leave-to {
  opacity: 0;
  transform: translateX(100%);
}

.notification-move {
  transition: transform 0.3s ease;
}

/* Ajustes para posições diferentes */
[data-position="top-left"] .notification-enter-from,
[data-position="top-left"] .notification-leave-to,
[data-position="bottom-left"] .notification-enter-from,
[data-position="bottom-left"] .notification-leave-to {
  transform: translateX(-100%);
}

[data-position="top-center"] .notification-enter-from,
[data-position="top-center"] .notification-leave-to,
[data-position="bottom-center"] .notification-enter-from,
[data-position="bottom-center"] .notification-leave-to {
  transform: translateY(-100%);
}
</style>
