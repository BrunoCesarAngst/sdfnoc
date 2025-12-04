<script setup lang="ts">
import { computed, useSlots } from "vue";
import { cardRecipe, type CardPadding } from "@/recipes/layout/card";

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

const { title, subtitle, clickable } = props;

// Classes CSS geradas pelo recipe (ponto único de verdade)
const recipe = computed(() => {
  const recipeResult = cardRecipe(
    props.variant,
    (props.padding === "none" ? "sm" : props.padding) as CardPadding,
    props.clickable,
  );

  // Se padding é "none", remover padding do recipe e adicionar p-0
  if (props.padding === "none") {
    return {
      ...recipeResult,
      card: [...recipeResult.card.filter((c) => !c.startsWith("p-")), "p-0"],
    };
  }

  return recipeResult;
});

const classes = computed(() => recipe.value.card.join(" "));
const footerClasses = computed(() => recipe.value.footer.join(" "));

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
    :class="classes"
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
      :class="recipe.media"
    >
      <slot name="media" />
    </div>

    <!-- Header opcional -->
    <header
      v-if="title || subtitle || slots.header || slots.actions"
      :class="recipe.header"
    >
      <div :class="recipe.headerContent">
        <div
          v-if="title || subtitle"
          :class="recipe.titleContainer"
        >
          <h3
            v-if="title"
            :class="recipe.title"
          >
            {{ title }}
          </h3>
          <p
            v-if="subtitle"
            :class="recipe.subtitle"
          >
            {{ subtitle }}
          </p>
        </div>
        <slot name="header" />
      </div>
      <!-- Actions slot (botões/menus no header) -->
      <div
        v-if="slots.actions"
        :class="recipe.actions"
      >
        <slot name="actions" />
      </div>
    </header>

    <!-- Conteúdo principal -->
    <div :class="recipe.content">
      <slot />
    </div>

    <!-- Footer opcional -->
    <footer
      v-if="slots.footer"
      :class="footerClasses"
    >
      <slot name="footer" />
    </footer>
  </div>
</template>

<style scoped>
/* Comentado porque as classes Tailwind já cobrem todos os estilos */
/* Mantemos vazio conforme padrão de outros componentes do DS */
</style>
