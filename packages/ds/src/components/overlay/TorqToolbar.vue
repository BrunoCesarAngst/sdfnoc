<script setup lang="ts">
import { computed, useSlots } from "vue";
import { toolbarRecipe } from "@/recipes/overlay/toolbar";

defineOptions({
  name: "TorqToolbar",
});

export interface TorqToolbarProps {
  /** Título da toolbar */
  title?: string;
  /** Densidade */
  dense?: boolean;
  /** Variante visual */
  variant?: "flat" | "elevated";
  /** Se é sticky */
  sticky?: boolean;
  /** Se tem borda */
  bordered?: boolean;
  /** Altura customizada */
  height?: string | number;
  /** Label ARIA */
  ariaLabel?: string;
}

const props = withDefaults(defineProps<TorqToolbarProps>(), {
  title: undefined,
  dense: false,
  variant: "flat",
  sticky: false,
  bordered: true,
  height: undefined,
  ariaLabel: "Toolbar",
});

const emit = defineEmits<{
  "update:dense": [value: boolean];
}>();

// Classes CSS geradas pelo recipe (ponto único de verdade)
const recipe = computed(() =>
  toolbarRecipe(props.variant === "elevated" ? "elevated" : "default", props.dense),
);

const toolbarClasses = computed(() => {
  return recipe.value.toolbarWithExtras(props.bordered, props.sticky).join(" ");
});

const titleClasses = computed(() => {
  return props.dense ? recipe.value.titleDense.join(" ") : recipe.value.title.join(" ");
});

// métodos
const toggleDensity = (): void => {
  emit("update:dense", !props.dense);
};

const slots = useSlots();

// expor
defineExpose({
  toggleDensity,
});
</script>

<template>
  <div
    :class="toolbarClasses"
    :data-height="props.height"
    role="toolbar"
    :aria-label="props.ariaLabel"
    data-testid="torq-toolbar"
  >
    <!-- Left Section -->
    <div
      v-if="slots.left || slots.title"
      :class="recipe.leftSection"
    >
      <!-- Title/Left Content -->
      <div
        v-if="slots.title || props.title"
        :class="recipe.titleContainer"
      >
        <slot name="title">
          <h2 :class="titleClasses">
            {{ props.title }}
          </h2>
        </slot>
      </div>
      <slot name="left" />
    </div>

    <!-- Center Section -->
    <div
      v-if="slots.center || slots.search"
      class="flex max-w-[600px] min-w-0 flex-[1_1_auto] items-center justify-center"
    >
      <!-- Search Slot -->
      <div
        v-if="slots.search"
        class="max-w-full flex-1"
      >
        <slot
          name="search"
          :dense="props.dense"
        />
      </div>
      <slot name="center" />
    </div>

    <!-- Right Section -->
    <div
      v-if="slots.right || slots.actions || slots.density || slots.menu"
      class="flex flex-[0_1_auto] items-center gap-3"
    >
      <!-- Actions Slot -->
      <div
        v-if="slots.actions"
        class="flex items-center"
        :class="props.dense ? 'gap-1.5' : 'gap-2'"
      >
        <slot
          name="actions"
          :dense="props.dense"
        />
      </div>

      <!-- Density Slot -->
      <div
        v-if="slots.density"
        class="flex items-center"
      >
        <slot
          name="density"
          :dense="props.dense"
          :toggle-density="toggleDensity"
        />
      </div>

      <!-- More Menu Slot -->
      <div
        v-if="slots.menu"
        class="flex items-center"
      >
        <slot name="menu" />
      </div>

      <slot name="right" />
    </div>
  </div>
</template>

<style scoped>
.torq-toolbar[data-height] {
  height: attr(data-height);
}
</style>
