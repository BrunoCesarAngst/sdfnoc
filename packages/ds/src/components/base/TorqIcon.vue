<!--

  TorqIcon - Componente de Ícone SVG híbrido com suporte a Iconify e Registry



  Renderiza ícones de forma otimizada e acessível usando:
  - Registry local (para ícones customizados/específicos)
  - Iconify (para acesso a milhares de ícones de terceiros)

  Prioridade de busca:
  1. path direto (se fornecido)
  2. Registry local (casos específicos)
  3. Iconify (padrão - milhares de ícones disponíveis)



  @example

  Vue:
  - Ícone do registry (caso específico):
    <TorqIcon icon="mdi:folder" size="24" color="var(--color-brand)" />

  - Ícone do Iconify (formato: collection:icon-name):
    <TorqIcon icon="mdi:folder" size="24" />
    <TorqIcon icon="heroicons:home" size="24" />
    <TorqIcon icon="lucide:user" size="24" />

  - Path direto:
    <TorqIcon :path="customPath" size="24" />

  - Com transformações:
    <TorqIcon icon="mdi:refresh" rotate="90" />

-->

<script setup lang="ts">
import { Icon } from "@iconify/vue";
import { computed } from "vue";

import { iconRegistry } from "@/utils/icons";
import { iconRecipe } from "@/recipes/base/icon";

export interface Props {
  /**
   * Nome do ícone:
   * - Se começar com "mdi:", "heroicons:", etc. → usa Iconify
   * - Caso contrário → busca no registry primeiro, depois Iconify
   */
  icon?: string;

  /** Caminho SVG direto (prioridade máxima - alternativa ao icon) */
  path?: string;

  /** Tamanho do ícone em pixels ou string CSS */
  size?: string | number;

  /** Cor do ícone (CSS color) */
  color?: string;

  /** Rotação em graus (0, 45, 90, 135, 180, 225, 270, 315) */
  rotate?: number;

  /** Flip horizontal */
  flipH?: boolean;

  /** Flip vertical */
  flipV?: boolean;

  /** ViewBox customizado (padrão: "0 0 24 24" para MDI) */
  viewBox?: string;

  /** Aria-label para acessibilidade */
  ariaLabel?: string;

  /** Se true, esconde do leitor de tela (aceita boolean ou string "true"/"false") */
  ariaHidden?: boolean | string;

  /** Classes CSS adicionais */
  class?: string;
}

const props = withDefaults(defineProps<Props>(), {
  size: 24,

  viewBox: "0 0 24 24",

  ariaHidden: false,
});

// tipos de ícone
type IconType = "path" | "registry" | "iconify" | "none";

// computed: determinar tipo de ícone e obter dados
const iconType = computed((): IconType => {
  // prioridade 1: path direto
  if (props.path) {
    return "path";
  }

  if (!props.icon) {
    return "none";
  }

  // prioridade 2: verificar se é formato iconify (collection:icon-name)
  if (props.icon.includes(":")) {
    return "iconify";
  }

  // prioridade 3: buscar no registry (casos específicos)
  if (iconRegistry.has(props.icon)) {
    return "registry";
  }

  // prioridade 4: fallback para iconify (tenta com coleção padrão)
  return "iconify";
});

// computed: buscar caminho do ícone (para registry)
const computedPath = computed((): string | undefined => {
  if (iconType.value === "path") {
    return props.path;
  }

  if (iconType.value === "registry" && props.icon) {
    return iconRegistry.getPath(props.icon);
  }

  return undefined;
});

// computed: nome do ícone para iconify
const iconifyIcon = computed((): string | undefined => {
  if (iconType.value !== "iconify" || !props.icon) {
    return undefined;
  }

  // se já tem formato "collection:icon", usa direto
  if (props.icon.includes(":")) {
    return props.icon;
  }

  // caso contrário, tenta com material design icons como padrão
  return `mdi:${props.icon}`;
});

// computed: tamanho

const computedSize = computed((): string => {
  const size = props.size;

  return typeof size === "number" ? `${size}px` : size;
});

// computed: cor de preenchimento

const computedFill = computed((): string => {
  return props.color || "currentColor";
});

// computed: classes css

const computedClass = computed((): string => {
  const classes: string[] = [];

  if (props.class) {
    classes.push(props.class);
  }

  return classes.join(" ");
});

// computed: garante que ariaHidden seja sempre um booleano
// (alguns componentes podem passar string "true"/"false")
const computedAriaHidden = computed((): boolean => {
  if (typeof props.ariaHidden === "boolean") {
    return props.ariaHidden;
  }
  if (typeof props.ariaHidden === "string") {
    return props.ariaHidden === "true";
  }
  return false;
});

// Classes CSS geradas pelo recipe (ponto único de verdade)
const recipe = computed(() => iconRecipe());
const iconClasses = computed(() => recipe.value.icon.join(" "));
</script>

<template>
  <!-- Iconify (para ícones de terceiros) -->
  <Icon
    v-if="iconType === 'iconify' && iconifyIcon"
    :icon="iconifyIcon"
    :width="computedSize"
    :height="computedSize"
    :class="[iconClasses, computedClass]"
    :data-rotate="props.rotate && props.rotate !== 0 ? props.rotate : undefined"
    :data-flip-h="props.flipH ? 'true' : undefined"
    :data-flip-v="props.flipV ? 'true' : undefined"
    :data-color="props.color || undefined"
    :aria-hidden="computedAriaHidden"
    :aria-label="props.ariaLabel"
    :role="props.ariaLabel ? 'img' : undefined"
    :data-testid="`torq-icon-${props.icon || 'custom'}`"
  />

  <!-- Registry ou Path direto (SVG customizado) -->
  <svg
    v-else-if="iconType === 'path' || iconType === 'registry'"
    :class="[iconClasses, computedClass]"
    :data-rotate="props.rotate && props.rotate !== 0 ? props.rotate : undefined"
    :data-flip-h="props.flipH ? 'true' : undefined"
    :data-flip-v="props.flipV ? 'true' : undefined"
    :width="computedSize"
    :height="computedSize"
    :viewBox="props.viewBox"
    :aria-hidden="computedAriaHidden"
    :aria-label="props.ariaLabel"
    :role="props.ariaLabel ? 'img' : undefined"
    :data-testid="`torq-icon-${props.icon || 'custom'}`"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      v-if="computedPath"
      :d="computedPath"
      :fill="computedFill"
    />
  </svg>

  <!-- Slot para conteúdo customizado -->
  <slot v-else />
</template>

<style scoped>
.torq-icon-transform[data-rotate="0"] {
  transform: rotate(0deg);
}

.torq-icon-transform[data-rotate="45"] {
  transform: rotate(45deg);
}

.torq-icon-transform[data-rotate="90"] {
  transform: rotate(90deg);
}

.torq-icon-transform[data-rotate="135"] {
  transform: rotate(135deg);
}

.torq-icon-transform[data-rotate="180"] {
  transform: rotate(180deg);
}

.torq-icon-transform[data-rotate="225"] {
  transform: rotate(225deg);
}

.torq-icon-transform[data-rotate="270"] {
  transform: rotate(270deg);
}

.torq-icon-transform[data-rotate="315"] {
  transform: rotate(315deg);
}

.torq-icon-transform[data-flip-h="true"] {
  transform: scaleX(-1);
}

.torq-icon-transform[data-flip-v="true"] {
  transform: scaleY(-1);
}

.torq-icon-transform[data-flip-h="true"][data-flip-v="true"] {
  transform: scaleX(-1) scaleY(-1);
}

/* Combinar rotação com flip - apenas valores comuns */
.torq-icon-transform[data-rotate="0"][data-flip-h="true"] {
  transform: rotate(0deg) scaleX(-1);
}

.torq-icon-transform[data-rotate="90"][data-flip-h="true"] {
  transform: rotate(90deg) scaleX(-1);
}

.torq-icon-transform[data-rotate="180"][data-flip-h="true"] {
  transform: rotate(180deg) scaleX(-1);
}

.torq-icon-transform[data-rotate="270"][data-flip-h="true"] {
  transform: rotate(270deg) scaleX(-1);
}

.torq-icon-transform[data-rotate="0"][data-flip-v="true"] {
  transform: rotate(0deg) scaleY(-1);
}

.torq-icon-transform[data-rotate="90"][data-flip-v="true"] {
  transform: rotate(90deg) scaleY(-1);
}

.torq-icon-transform[data-rotate="180"][data-flip-v="true"] {
  transform: rotate(180deg) scaleY(-1);
}

.torq-icon-transform[data-rotate="270"][data-flip-v="true"] {
  transform: rotate(270deg) scaleY(-1);
}

.torq-icon-transform[data-rotate="0"][data-flip-h="true"][data-flip-v="true"] {
  transform: rotate(0deg) scaleX(-1) scaleY(-1);
}

.torq-icon-transform[data-rotate="90"][data-flip-h="true"][data-flip-v="true"] {
  transform: rotate(90deg) scaleX(-1) scaleY(-1);
}

.torq-icon-transform[data-rotate="180"][data-flip-h="true"][data-flip-v="true"] {
  transform: rotate(180deg) scaleX(-1) scaleY(-1);
}

.torq-icon-transform[data-rotate="270"][data-flip-h="true"][data-flip-v="true"] {
  transform: rotate(270deg) scaleX(-1) scaleY(-1);
}
</style>
