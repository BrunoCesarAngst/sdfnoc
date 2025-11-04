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
    <TorqIcon icon="mdi:folder" size="24" color="blue" />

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
import { computed } from "vue";
import { Icon } from "@iconify/vue";

import { iconRegistry } from "../utils/icon-registry";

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

// Tipos de ícone
type IconType = "path" | "registry" | "iconify" | "none";

// Computed: Determinar tipo de ícone e obter dados
const iconType = computed((): IconType => {
  // Prioridade 1: path direto
  if (props.path) {
    return "path";
  }

  if (!props.icon) {
    return "none";
  }

  // Prioridade 2: Verificar se é formato Iconify (collection:icon-name)
  if (props.icon.includes(":")) {
    return "iconify";
  }

  // Prioridade 3: Buscar no registry (casos específicos)
  if (iconRegistry.has(props.icon)) {
    return "registry";
  }

  // Prioridade 4: Fallback para Iconify (tenta com coleção padrão)
  return "iconify";
});

// Computed: Buscar caminho do ícone (para registry)
const computedPath = computed((): string | undefined => {
  if (iconType.value === "path") {
    return props.path;
  }

  if (iconType.value === "registry" && props.icon) {
    return iconRegistry.getPath(props.icon);
  }

  return undefined;
});

// Computed: Nome do ícone para Iconify
const iconifyIcon = computed((): string | undefined => {
  if (iconType.value !== "iconify" || !props.icon) {
    return undefined;
  }

  // Se já tem formato "collection:icon", usa direto
  if (props.icon.includes(":")) {
    return props.icon;
  }

  // Caso contrário, tenta com Material Design Icons como padrão
  return `mdi:${props.icon}`;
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

// Computed: Estilo para Iconify (combinando transformações e cor)
const iconifyStyle = computed(() => {
  const style = { ...computedStyle.value };

  if (props.color) {
    style.color = props.color;
  }

  return style;
});
</script>

<template>
  <!-- Iconify (para ícones de terceiros) -->
  <Icon
    v-if="iconType === 'iconify' && iconifyIcon"
    :icon="iconifyIcon"
    :width="computedSize"
    :height="computedSize"
    :class="[
      'inline-block align-middle flex-shrink-0 transition-transform duration-200',
      computedClass,
    ]"
    :style="iconifyStyle"
    :aria-hidden="props.ariaHidden"
    :aria-label="props.ariaLabel"
    :role="props.ariaLabel ? 'img' : undefined"
    :data-testid="`torq-icon-${props.icon || 'custom'}`"
  />

  <!-- Registry ou Path direto (SVG customizado) -->
  <svg
    v-else-if="iconType === 'path' || iconType === 'registry'"
    :class="[
      'inline-block align-middle flex-shrink-0 transition-transform duration-200',
      computedClass,
    ]"
    :style="computedStyle"
    :width="computedSize"
    :height="computedSize"
    :viewBox="props.viewBox"
    :aria-hidden="props.ariaHidden"
    :aria-label="props.ariaLabel"
    :role="props.ariaLabel ? 'img' : undefined"
    :data-testid="`torq-icon-${props.icon || 'custom'}`"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path v-if="computedPath" :d="computedPath" :fill="computedFill" />
  </svg>

  <!-- Slot para conteúdo customizado -->
  <slot v-else />
</template>