<script setup lang="ts">
import TorqIcon from "@/components/base/TorqIcon.vue";
import { useTorqAlert, type UseTorqAlertProps } from "@/composables/feedback/useTorqAlert";

defineOptions({
  name: "TorqAlert",
});

interface Props extends UseTorqAlertProps {}

const props = withDefaults(defineProps<Props>(), {
  variant: "info",
  closable: false,
});

const emit = defineEmits<{
  close: [];
}>();

// Lógica headless (gerenciamento de estado e classes)
const { alertClasses, iconClasses, icon, role, ariaLive, handleClose, recipe } = useTorqAlert(
  props,
  (event: string) => {
    if (event === "close") emit("close");
  },
);
</script>

<template>
  <div
    :data-testid="'torq-alert'"
    :class="[...alertClasses]"
    :data-variant="variant"
    :role="role"
    :aria-live="ariaLive"
  >
    <TorqIcon
      :icon="icon"
      size="20"
      :class="iconClasses"
      :aria-hidden="true"
    />
    <div :class="recipe.content">
      <slot />
    </div>
    <button
      v-if="closable"
      :class="recipe.closeButton"
      aria-label="Fechar"
      @click="handleClose"
    >
      <TorqIcon
        icon="mdi:close"
        size="16"
        :aria-hidden="true"
      />
    </button>
  </div>
</template>

<style scoped></style>
