<script setup lang="ts">
import { TorqBtn, TorqInput, TorqAlert, useDarkMode } from "@torq/ds";
import { ref } from "vue";

const { isDark, toggle } = useDarkMode();
const name = ref("");
const email = ref("");
const message = ref("");
const showSuccess = ref(false);
const showError = ref(false);

function handleSubmit() {
  if (!name.value || !email.value) {
    showError.value = true;
    setTimeout(() => (showError.value = false), 3000);
    return;
  }

  showSuccess.value = true;
  setTimeout(() => {
    showSuccess.value = false;
    name.value = "";
    email.value = "";
    message.value = "";
  }, 3000);
}
</script>

<template>
  <div class="min-h-screen bg-bg text-fg">
    <!-- Header -->
    <header class="border-b border-border bg-bg-secondary">
      <div
        class="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between"
      >
        <h1 class="text-2xl font-bold text-primary">Torq Playground</h1>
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
    <main class="max-w-4xl mx-auto px-6 py-8">
      <div class="grid lg:grid-cols-2 gap-8">
        <!-- Form Section -->
        <div>
          <h2 class="text-3xl font-bold mb-6">Formulário de Contato</h2>

          <form @submit.prevent="handleSubmit" class="space-y-6">
            <div>
              <label class="block text-sm font-medium text-fg-secondary mb-2">
                Nome *
              </label>
              <TorqInput
                v-model="name"
                placeholder="Seu nome completo"
                :error="!name && showError"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-fg-secondary mb-2">
                Email *
              </label>
              <TorqInput
                v-model="email"
                type="email"
                placeholder="seu@email.com"
                :error="!email && showError"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-fg-secondary mb-2">
                Mensagem
              </label>
              <textarea
                v-model="message"
                class="w-full px-4 py-2 text-base rounded-md border border-border bg-bg text-fg placeholder-fg-tertiary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                placeholder="Sua mensagem aqui..."
                rows="4"
              ></textarea>
            </div>

            <div class="flex gap-4">
              <TorqBtn type="submit" variant="primary">
                Enviar Mensagem
              </TorqBtn>
              <TorqBtn
                type="button"
                variant="secondary"
                @click="
                  () => {
                    name = '';
                    email = '';
                    message = '';
                  }
                "
              >
                Limpar
              </TorqBtn>
            </div>
          </form>
        </div>

        <!-- Preview Section -->
        <div>
          <h2 class="text-3xl font-bold mb-6">Preview</h2>

          <div class="space-y-6">
            <!-- Card Preview -->
            <div class="bg-bg-secondary border border-border rounded-lg p-6">
              <h3 class="text-xl font-semibold mb-4">Informações do Usuário</h3>
              <div class="space-y-2 text-sm">
                <p>
                  <span class="font-medium">Nome:</span>
                  {{ name || "Não informado" }}
                </p>
                <p>
                  <span class="font-medium">Email:</span>
                  {{ email || "Não informado" }}
                </p>
                <p>
                  <span class="font-medium">Mensagem:</span>
                  {{ message || "Nenhuma mensagem" }}
                </p>
              </div>
            </div>

            <!-- Interactive Elements -->
            <div class="space-y-4">
              <h3 class="text-xl font-semibold">Elementos Interativos</h3>

              <div class="flex flex-wrap gap-2">
                <TorqBtn size="sm" variant="primary">Pequeno</TorqBtn>
                <TorqBtn size="md" variant="secondary">Médio</TorqBtn>
                <TorqBtn size="lg" variant="ghost">Grande</TorqBtn>
              </div>

              <div class="flex flex-wrap gap-2">
                <TorqBtn variant="primary">Primário</TorqBtn>
                <TorqBtn variant="secondary">Secundário</TorqBtn>
                <TorqBtn variant="ghost">Ghost</TorqBtn>
                <TorqBtn variant="danger">Perigo</TorqBtn>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Alerts -->
      <div class="mt-8 space-y-4">
        <TorqAlert
          v-if="showSuccess"
          variant="success"
          closable
          @close="showSuccess = false"
        >
          <strong>Sucesso!</strong> Formulário enviado com sucesso.
        </TorqAlert>

        <TorqAlert
          v-if="showError"
          variant="error"
          closable
          @close="showError = false"
        >
          <strong>Erro!</strong> Por favor, preencha todos os campos
          obrigatórios.
        </TorqAlert>
      </div>
    </main>
  </div>
</template>
