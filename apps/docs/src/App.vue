<script setup lang="ts">
import { TorqBtn, TorqInput, TorqAlert, useDarkMode } from "@torq/ds";
import { ref } from "vue";

const { isDark, toggle } = useDarkMode();
const inputValue = ref("");
const showAlert = ref(false);
</script>

<template>
  <div class="min-h-screen bg-bg text-fg">
    <!-- Header -->
    <header class="border-b border-border bg-bg-secondary">
      <div
        class="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between"
      >
        <h1 class="text-2xl font-bold text-primary">Torq Design System</h1>
        <button
          @click="toggle"
          class="p-2 rounded-md hover:bg-bg-tertiary transition-colors"
          :aria-label="isDark ? 'Ativar tema claro' : 'Ativar tema escuro'"
        >
          <svg
            v-if="!isDark"
            class="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
            />
          </svg>
          <svg
            v-else
            class="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
            />
          </svg>
        </button>
      </div>
    </header>

    <!-- Main Content -->
    <main class="max-w-6xl mx-auto px-6 py-8">
      <!-- Buttons Section -->
      <section class="mb-12">
        <h2 class="text-3xl font-bold mb-6">Botões</h2>
        <div class="space-y-6">
          <div>
            <h3 class="text-xl font-semibold mb-4">Variantes</h3>
            <div class="flex flex-wrap gap-4">
              <TorqBtn variant="primary">Primário</TorqBtn>
              <TorqBtn variant="secondary">Secundário</TorqBtn>
              <TorqBtn variant="ghost">Ghost</TorqBtn>
              <TorqBtn variant="danger">Perigo</TorqBtn>
            </div>
          </div>

          <div>
            <h3 class="text-xl font-semibold mb-4">Tamanhos</h3>
            <div class="flex flex-wrap items-center gap-4">
              <TorqBtn size="sm">Pequeno</TorqBtn>
              <TorqBtn size="md">Médio</TorqBtn>
              <TorqBtn size="lg">Grande</TorqBtn>
            </div>
          </div>

          <div>
            <h3 class="text-xl font-semibold mb-4">Estados</h3>
            <div class="flex flex-wrap gap-4">
              <TorqBtn>Normal</TorqBtn>
              <TorqBtn disabled>Desabilitado</TorqBtn>
            </div>
          </div>
        </div>
      </section>

      <!-- Input Section -->
      <section class="mb-12">
        <h2 class="text-3xl font-bold mb-6">Campos de Entrada</h2>
        <div class="space-y-6">
          <div>
            <h3 class="text-xl font-semibold mb-4">Tamanhos</h3>
            <div class="space-y-4 max-w-md">
              <TorqInput
                v-model="inputValue"
                placeholder="Tamanho pequeno"
                size="sm"
              />
              <TorqInput
                v-model="inputValue"
                placeholder="Tamanho médio"
                size="md"
              />
              <TorqInput
                v-model="inputValue"
                placeholder="Tamanho grande"
                size="lg"
              />
            </div>
          </div>

          <div>
            <h3 class="text-xl font-semibold mb-4">Estados</h3>
            <div class="space-y-4 max-w-md">
              <TorqInput placeholder="Campo normal" />
              <TorqInput placeholder="Campo com erro" error />
              <TorqInput placeholder="Campo desabilitado" disabled />
            </div>
          </div>
        </div>
      </section>

      <!-- Alert Section -->
      <section class="mb-12">
        <h2 class="text-3xl font-bold mb-6">Alertas</h2>
        <div class="space-y-4">
          <TorqAlert variant="info" closable @close="showAlert = false">
            <strong>Informação:</strong> Este é um alerta informativo.
          </TorqAlert>

          <TorqAlert variant="success">
            <strong>Sucesso:</strong> Operação realizada com sucesso!
          </TorqAlert>

          <TorqAlert variant="warning">
            <strong>Atenção:</strong> Verifique os dados antes de continuar.
          </TorqAlert>

          <TorqAlert variant="error">
            <strong>Erro:</strong> Algo deu errado. Tente novamente.
          </TorqAlert>
        </div>
      </section>

      <!-- Color Palette -->
      <section class="mb-12">
        <h2 class="text-3xl font-bold mb-6">Paleta de Cores</h2>
        <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          <div class="space-y-2">
            <h3 class="font-semibold">Brand</h3>
            <div class="space-y-1">
              <div class="h-8 bg-brand-50 rounded border"></div>
              <div class="h-8 bg-brand-100 rounded border"></div>
              <div class="h-8 bg-brand-200 rounded border"></div>
              <div class="h-8 bg-brand-300 rounded border"></div>
              <div class="h-8 bg-brand-400 rounded border"></div>
              <div class="h-8 bg-brand-500 rounded border"></div>
              <div class="h-8 bg-brand-600 rounded border"></div>
              <div class="h-8 bg-brand-700 rounded border"></div>
              <div class="h-8 bg-brand-800 rounded border"></div>
              <div class="h-8 bg-brand-900 rounded border"></div>
            </div>
          </div>

          <div class="space-y-2">
            <h3 class="font-semibold">Gray</h3>
            <div class="space-y-1">
              <div class="h-8 bg-gray-50 rounded border"></div>
              <div class="h-8 bg-gray-100 rounded border"></div>
              <div class="h-8 bg-gray-200 rounded border"></div>
              <div class="h-8 bg-gray-300 rounded border"></div>
              <div class="h-8 bg-gray-400 rounded border"></div>
              <div class="h-8 bg-gray-500 rounded border"></div>
              <div class="h-8 bg-gray-600 rounded border"></div>
              <div class="h-8 bg-gray-700 rounded border"></div>
              <div class="h-8 bg-gray-800 rounded border"></div>
              <div class="h-8 bg-gray-900 rounded border"></div>
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>
