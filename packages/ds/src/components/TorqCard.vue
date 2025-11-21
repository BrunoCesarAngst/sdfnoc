<script setup lang="ts">
import { computed, useSlots } from "vue";

defineOptions({
  name: "TorqCard",
});

const props = withDefaults(
  defineProps<{
    /** Título principal do card */
    title?: string;
    /** Subtítulo ou descrição */
    subtitle?: string;
    /** Padding interno */
    padding?: "none" | "sm" | "md" | "lg";
    /** Variante visual do card */
    variant?: "default" | "elevated" | "outlined";
    /** Se o card é clicável */
    clickable?: boolean;
  }>(),
  {
    title: "",
    subtitle: "",
    padding: "sm",
    variant: "default",
    clickable: false,
  },
);

const emit = defineEmits<{
  click: [event: MouseEvent];
}>();

const { title, subtitle, padding, clickable } = props;

// classes dinâmicas baseadas em props
const paddingClasses = {
  none: "p-0",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

// classes de variante com sistema de elevação
const variantClasses = computed(() => {
  const base = [
    "rounded-lg",
    "border",
    "transition-all",
    "duration-200",
    "bg-white",
    "border-gray-200",
  ];

  // suporte ao modo escuro
  const dark = ["dark:bg-gray-800", "dark:border-gray-700"];

  const variantSpecific = {
    default: ["shadow-sm"],
    elevated: ["shadow-md", "hover:shadow-lg"],
    outlined: ["shadow-none"],
  };

  const clickableClasses = props.clickable
    ? ["cursor-pointer", "hover:shadow-md", "hover:-translate-y-0.5", "active:translate-y-0"]
    : [];

  return [...base, ...dark, ...variantSpecific[props.variant], ...clickableClasses];
});

function handleKeydown(event: KeyboardEvent) {
  if (props.clickable && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    const fakeMouseEvent = new MouseEvent("click", {
      bubbles: true,
      cancelable: true,
      view: event.view,
    });
    emit("click", fakeMouseEvent);
  }
}

function handleClick(event: MouseEvent) {
  if (props.clickable) {
    emit("click", event);
  }
}

const slots = useSlots();
</script>

<template>
  <div
    :class="[...variantClasses, paddingClasses[padding]]"
    data-component="card"
    data-testid="torq-card"
    role="article"
    :tabindex="clickable ? 0 : undefined"
    :aria-label="title || 'Card'"
    @click="handleClick"
    @keydown="handleKeydown"
  >
    <!-- Media slot (imagens/mídia no topo) -->
    <div
      v-if="slots.media"
      class="-mx-4 -mt-4 mb-4 overflow-hidden first:rounded-t-lg"
    >
      <slot name="media" />
    </div>

    <!-- Header opcional -->
    <header
      v-if="title || subtitle || slots.header || slots.actions"
      class="flex items-start justify-between gap-4"
    >
      <div class="flex-1">
        <div
          v-if="title || subtitle"
          class="mb-4"
        >
          <h3
            v-if="title"
            class="ds-text-h4 text-fg font-semibold"
          >
            {{ title }}
          </h3>
          <p
            v-if="subtitle"
            class="ds-text-body-sm text-fg-secondary mt-1"
          >
            {{ subtitle }}
          </p>
        </div>
        <slot name="header" />
      </div>
      <!-- Actions slot (botões/menus no header) -->
      <div
        v-if="slots.actions"
        class="flex flex-shrink-0 items-center gap-2"
      >
        <slot name="actions" />
      </div>
    </header>

    <!-- Conteúdo principal -->
    <div class="text-fg">
      <slot />
    </div>

    <!-- Footer opcional -->
    <footer
      v-if="slots.footer"
      class="mt-4 border-t border-gray-200 pt-4 dark:border-gray-700"
    >
      <slot name="footer" />
    </footer>
  </div>
</template>

<style scoped>
/* Comentado porque as classes Tailwind já cobrem todos os estilos */
/* Mantemos vazio conforme padrão de outros componentes do DS */
</style>
