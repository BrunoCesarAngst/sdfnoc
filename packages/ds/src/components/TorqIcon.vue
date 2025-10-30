<!--

  TorqIcon - Componente de Ícone SVG com suporte a MDI



  Renderiza ícones Material Design Icons de forma otimizada e acessível.

  Suporta busca por nome/alias através do iconRegistry.



  @example

  ```vue

  <TorqIcon icon="folder" size="24" color="blue" />

  <TorqIcon icon="mdiFolder" :path="mdiFolderPath" />

  <TorqIcon icon="file" rotate="90" />

  ```

-->

<template>
  <svg
    :class="[
      'inline-block align-middle flex-shrink-0 transition-transform duration-200',

      computedClass,
    ]"
    :style="computedStyle"
    :width="computedSize"
    :height="computedSize"
    :viewBox="viewBox"
    :aria-hidden="ariaHidden ? 'true' : undefined"
    :aria-label="ariaLabel"
    :role="ariaLabel ? 'img' : undefined"
    :data-testid="`torq-icon-${icon || 'custom'}`"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path v-if="computedPath" :d="computedPath" :fill="computedFill" />

    <slot v-else />
  </svg>
</template>

<script setup lang="ts">
import { computed } from "vue";

import { iconRegistry } from "../utils/icon-registry";

export interface Props {
  /** Nome do ícone ou alias registrado no iconRegistry */

  icon?: string;

  /** Caminho SVG direto (alternativa ao icon) */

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

  /** Se true, esconde do leitor de tela */

  ariaHidden?: boolean;

  /** Classes CSS adicionais */

  class?: string;
}

const props = withDefaults(defineProps<Props>(), {
  size: 24,

  viewBox: "0 0 24 24",

  ariaHidden: false,
});

// Computed: Buscar caminho do ícone

const computedPath = computed((): string | undefined => {
  // Prioridade: path direto > buscar no registry

  if (props.path) {
    return props.path;
  }

  if (props.icon) {
    return iconRegistry.getPath(props.icon);
  }

  return undefined;
});

// Computed: Tamanho

const computedSize = computed((): string => {
  const size = props.size;

  return typeof size === "number" ? `${size}px` : size;
});

// Computed: Cor de preenchimento

const computedFill = computed((): string => {
  return props.color || "currentColor";
});

// Computed: Classes CSS

const computedClass = computed((): string => {
  const classes: string[] = [];

  if (props.class) {
    classes.push(props.class);
  }

  return classes.join(" ");
});

// Computed: Estilo inline com transformações

const computedStyle = computed(() => {
  const transforms: string[] = [];

  // Rotação

  if (props.rotate && props.rotate !== 0) {
    transforms.push(`rotate(${props.rotate}deg)`);
  }

  // Flip horizontal

  if (props.flipH) {
    transforms.push("scaleX(-1)");
  }

  // Flip vertical

  if (props.flipV) {
    transforms.push("scaleY(-1)");
  }

  const style: Record<string, string> = {};

  if (transforms.length > 0) {
    style.transform = transforms.join(" ");
  }

  // Garantir que seja um inline-block para transformações

  if (transforms.length > 0) {
    style.display = "inline-block";
  }

  return style;
});
</script>
