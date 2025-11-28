<script setup lang="ts">
import { computed, ref, watchEffect } from "vue";
import TorqAlert from "./TorqAlert.vue";
import TorqIcon from "./TorqIcon.vue";
import type { Notification, NotificationVariant } from "../composables/useTorqNotifications";
import { getGlobalNotifications } from "../utils/notifications";
import { notificationContainerRecipe } from "../recipes/notification-container";

export interface TorqNotificationContainerProps {
  /** Prop opcional - se não fornecida, usa a instância global */
  notifications?: Notification[];
  position?:
    | "top-right"
    | "top-left"
    | "bottom-right"
    | "bottom-left"
    | "top-center"
    | "bottom-center";
}

const props = withDefaults(defineProps<TorqNotificationContainerProps>(), {
  notifications: undefined,
  position: "top-right",
});

const emit = defineEmits<{
  close: [id: string];
}>();

const variantMap: Record<NotificationVariant, "info" | "success" | "warning" | "error"> = {
  info: "info",
  success: "success",
  warning: "warning",
  error: "error",
};

// Acessar diretamente a instância global de notificações
// Isso evita problemas de reatividade com props
const globalNotifications = getGlobalNotifications();

// Ref local para armazenar as notificações
const localNotifications = ref<Notification[]>([]);

// watchEffect rastreia automaticamente mudanças no Ref global
watchEffect(() => {
  const notifications = globalNotifications.notifications.value || [];
  localNotifications.value = notifications;
});

// Computed que retorna o ref local (já atualizado pelo watchEffect)
const notificationsList = computed(() => localNotifications.value);

// Computed para calcular estilos de posicionamento usando tokens do DS
const containerStyle = computed(() => {
  const spacing = "var(--spacing-2)"; // 0.5rem (8px) - token do DS

  const baseStyle: Record<string, string> = {
    position: "fixed",
    zIndex: "var(--z-index-notification, 9999)", // Token do DS ou fallback
    display: "block",
    visibility: "visible",
    opacity: "1",
  };

  // Posicionamento baseado na prop
  if (props.position.includes("top")) {
    baseStyle.top = spacing;
    // Em telas maiores, usar spacing maior (via media query no CSS)
  } else if (props.position.includes("bottom")) {
    baseStyle.bottom = spacing;
  }

  if (props.position.includes("left")) {
    baseStyle.left = spacing;
  } else if (props.position.includes("right")) {
    baseStyle.right = spacing;
  } else if (props.position.includes("center")) {
    baseStyle.left = "50%";
    baseStyle.transform = "translateX(-50%)";
  }

  return baseStyle;
});

function handleClose(id: string) {
  globalNotifications.remove(id);
  emit("close", id);
}

// Classes CSS geradas pelo recipe (ponto único de verdade)
const recipe = computed(() => notificationContainerRecipe());
</script>

<template>
  <Teleport to="body">
    <div
      :class="recipe.container"
      :style="containerStyle"
      role="region"
      aria-live="polite"
      aria-label="Notificações"
      :data-position="props.position"
    >
      <TransitionGroup
        name="notification"
        tag="div"
        :class="recipe.wrapper"
      >
        <div
          v-for="notification in notificationsList"
          :key="notification.id"
          class="pointer-events-auto"
          :data-notification-id="notification.id"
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
                class="mt-0.5 flex-shrink-0"
              />
              <div class="min-w-0 flex-1">
                <div
                  v-if="notification.title"
                  class="mb-1 font-semibold"
                >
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
/* Transições usando tokens do DS */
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

/* Responsividade usando tokens do DS */
@media (min-width: 640px) {
  [data-position*="top"] {
    top: var(--spacing-4) !important;
  }

  [data-position*="bottom"] {
    bottom: var(--spacing-4) !important;
  }

  [data-position*="left"],
  [data-position*="right"] {
    left: var(--spacing-4) !important;
    right: var(--spacing-4) !important;
  }
}
</style>
