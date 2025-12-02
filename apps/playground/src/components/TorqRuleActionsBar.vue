<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from "vue";
import { TorqBtn, TorqIcon } from "@torq/ds";

const props = withDefaults(
  defineProps<{
    canSave?: boolean;
    loading?: boolean;
    canCreateInstruction?: boolean;
    shortcutsHint?: string;
    disableVersionAnterior?: boolean;
    disableVersionAtual?: boolean;
  }>(),
  {
    canSave: true,
    loading: false,
    canCreateInstruction: false,
    shortcutsHint: "Ctrl + S para salvar, Ctrl + D para remover linha, Ctrl + F para buscar",
    disableVersionAnterior: false,
    disableVersionAtual: false,
  },
);

const emit = defineEmits<{
  save: [];
  "load-version": [{ target: "anterior" | "atual" }];
  "new-instruction": [];
  "show-shortcuts": [];
}>();

const menuAberto = ref(false);
const tooltipAberto = ref(false);
const containerRef = ref<HTMLElement | null>(null);

function alternarMenu() {
  menuAberto.value = !menuAberto.value;
}

function fecharMenu() {
  menuAberto.value = false;
}

function handleDocumentoClick(event: MouseEvent) {
  if (!menuAberto.value) return;
  const alvo = event.target as Node | null;
  if (containerRef.value && alvo && !containerRef.value.contains(alvo)) {
    fecharMenu();
  }
}

function carregarVersao(target: "anterior" | "atual") {
  emit("load-version", { target });
  fecharMenu();
}

onMounted(() => {
  document.addEventListener("click", handleDocumentoClick);
});

onBeforeUnmount(() => {
  document.removeEventListener("click", handleDocumentoClick);
});
</script>

<template>
  <div
    ref="containerRef"
    class="border-border flex flex-wrap items-center gap-2 rounded-2xl border bg-white px-4 py-3 shadow-sm"
  >
    <TorqBtn
      size="lg"
      variant="primary"
      :loading="props.loading"
      :disabled="!props.canSave"
      @click="$emit('save')"
    >
      <TorqIcon
        name="mdi-content-save-check"
        class="mr-2"
      />
      Salvar
    </TorqBtn>

    <div class="relative">
      <TorqBtn
        size="lg"
        variant="secondary"
        :disabled="props.loading"
        class="pr-10 pl-3"
        @click.stop="alternarMenu"
      >
        <TorqIcon
          name="mdi-source-branch-sync"
          class="mr-2"
        />
        Carregar versão
        <TorqIcon
          name="mdi-menu-down"
          class="text-fg-tertiary absolute top-1/2 right-3 -translate-y-1/2 text-lg"
        />
      </TorqBtn>

      <transition name="fade">
        <div
          v-if="menuAberto"
          class="border-border bg-surface absolute z-20 mt-2 w-56 rounded-xl border shadow-lg"
        >
          <button
            type="button"
            class="text-fg-primary hover:bg-surface-hover disabled:text-fg-disabled flex w-full items-center justify-between px-4 py-3 text-sm disabled:hover:bg-transparent"
            :disabled="props.disableVersionAnterior"
            @click="carregarVersao('anterior')"
          >
            Versão anterior
            <TorqIcon
              v-if="props.disableVersionAnterior"
              name="mdi-lock"
              size="sm"
            />
          </button>
          <button
            type="button"
            class="border-border text-fg-primary hover:bg-surface-hover disabled:text-fg-disabled flex w-full items-center justify-between border-t px-4 py-3 text-sm disabled:hover:bg-transparent"
            :disabled="props.disableVersionAtual"
            @click="carregarVersao('atual')"
          >
            Versão atual
            <TorqIcon
              v-if="!props.disableVersionAtual"
              name="mdi-check"
              size="sm"
              class="text-success-500"
            />
          </button>
        </div>
      </transition>
    </div>

    <TorqBtn
      v-if="props.canCreateInstruction"
      size="lg"
      variant="secondary"
      class="text-sm"
      @click="$emit('new-instruction')"
    >
      <TorqIcon
        name="mdi-content-save-plus-outline"
        class="mr-2"
      />
      Nova instrução
    </TorqBtn>

    <div class="relative">
      <TorqBtn
        variant="ghost"
        size="lg"
        class="text-sm"
        @mouseenter="tooltipAberto = true"
        @mouseleave="tooltipAberto = false"
        @focus="tooltipAberto = true"
        @blur="tooltipAberto = false"
        @click="$emit('show-shortcuts')"
      >
        <TorqIcon
          name="mdi-lightbulb-outline"
          class="mr-2"
        />
        Atalhos
      </TorqBtn>

      <transition name="fade">
        <div
          v-if="tooltipAberto"
          class="border-border absolute left-1/2 z-10 mt-2 w-64 -translate-x-1/2 rounded-xl border bg-neutral-900 px-4 py-3 text-xs text-white shadow-xl"
        >
          <p class="mb-1 font-semibold text-neutral-100">Dicas rápidas</p>
          <p class="leading-relaxed text-neutral-200">
            {{ props.shortcutsHint }}
          </p>
        </div>
      </transition>
    </div>

    <slot />
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
