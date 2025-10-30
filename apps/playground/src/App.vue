<script setup lang="ts">
import {
  TorqBtn,
  TorqInput,
  TorqTextField,
  TorqComboField,
  TorqAlert,
  TorqCard,
  TorqBadge,
  useTorqDarkMode,
} from "@torq/ds";
import { ref } from "vue";

const { toggle } = useTorqDarkMode();
const currentComponent = ref<"overview" | "components" | "tokens" | "examples">("overview");
const selectedComponent = ref<
  "button" | "input" | "textfield" | "combofield" | "card" | "alert" | "badge" | ""
>("");

const name = ref("");
const email = ref("");
const cpf = ref("");
const phone = ref("");
const selectedCity = ref<{ id: number; nome: string; estado: string } | null>(null);
const showSuccess = ref(false);
const showError = ref(false);

// Dados para TorqComboField
const cities = [
  { id: 1, nome: "São Paulo", estado: "SP" },
  { id: 2, nome: "Rio de Janeiro", estado: "RJ" },
  { id: 3, nome: "Belo Horizonte", estado: "MG" },
  { id: 4, nome: "Curitiba", estado: "PR" },
  { id: 5, nome: "Porto Alegre", estado: "RS" },
  { id: 6, nome: "Salvador", estado: "BA" },
  { id: 7, nome: "Fortaleza", estado: "CE" },
  { id: 8, nome: "Recife", estado: "PE" },
];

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
    selectedCity.value = null;
  }, 3000);
}

function handleClear() {
  name.value = "";
  email.value = "";
  cpf.value = "";
  phone.value = "";
  selectedCity.value = null;
}
</script>

<template>
  <div class="min-h-screen bg-bg transition-colors duration-300">
    <!-- Header Fixo Moderno com sombra -->
    <header
      class="sticky top-0 z-50 border-b border-border bg-bg/80 backdrop-blur-lg transition-all duration-300 shadow-sm"
    >
      <div class="mx-auto max-w-7xl px-6 py-4">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div
              class="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-600 to-brand-700 shadow-lg"
            >
              <svg class="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z"
                />
              </svg>
            </div>
            <div>
              <h1 class="text-xl font-bold text-fg">Torq Design System</h1>
              <p class="text-xs font-medium text-fg-secondary">Componentes prontos para produção</p>
            </div>
          </div>
          <div class="flex items-center gap-4">
            <nav class="hidden items-center gap-2 md:flex">
              <a
                href="#"
                class="px-4 py-2 text-sm font-semibold text-fg transition-colors hover:text-primary"
                >Docs</a>
              <a
                href="#"
                class="px-4 py-2 text-sm font-medium text-fg-secondary transition-colors hover:text-fg"
                >Componentes</a>
              <a
                href="#"
                class="px-4 py-2 text-sm font-medium text-fg-secondary transition-colors hover:text-fg"
                >Exemplos</a>
            </nav>
            <button
              class="rounded-xl p-2.5 transition-all hover:bg-muted hover:shadow-md"
              aria-label="Alternar tema"
              @click="toggle"
            >
              <svg class="h-5 w-5 text-fg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>

    <!-- Main Content com padding generoso -->
    <main class="mx-auto max-w-7xl px-6 py-12">
      <!-- Hero Section Modernizado -->
      <div v-if="currentComponent === 'overview'" class="mb-32 space-y-24">
        <!-- Hero Banner com gradiente e efeitos -->
        <div
          class="relative overflow-hidden rounded-3xl border-2 border-primary-200/50 bg-gradient-to-br from-primary-600 via-brand-700 to-primary-800 shadow-2xl"
        >
          <div
            class="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,white,transparent)]"
          ></div>
          <!-- Pattern decorativo -->
          <div class="absolute top-0 right-0 h-96 w-96 rounded-full bg-white/10 blur-3xl"></div>
          <div class="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-white/10 blur-3xl"></div>

          <div class="relative px-10 py-24 text-center">
            <div
              class="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 backdrop-blur-md"
            >
              <TorqBadge variant="success" class="!bg-success-400 !text-white">Novo</TorqBadge>
              <span class="text-sm font-semibold text-white">Design System v1.0</span>
            </div>
            <h1 class="mb-6 text-6xl font-extrabold leading-tight text-white drop-shadow-xl">
              Design System
              <span class="block pt-2 text-5xl font-black text-primary-200">Torq</span>
            </h1>
            <p class="mx-auto mb-12 max-w-2xl text-xl leading-relaxed text-primary-100">
              Um sistema de design completo com componentes prontos para produção, construído com
              <span class="font-bold text-white">Vue 3</span> e padrões web modernos.
            </p>
            <div class="flex flex-wrap justify-center gap-4">
              <TorqBtn
                variant="primary"
                size="lg"
                class="shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                @click="currentComponent = 'components'"
              >
                Explorar Componentes
              </TorqBtn>
              <TorqBtn
                variant="secondary"
                size="lg"
                class="border-2 border-white/30 bg-white/10 text-white backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-white/20 hover:shadow-xl"
                @click="currentComponent = 'examples'"
              >
                Ver Exemplos Práticos
              </TorqBtn>
            </div>
          </div>
        </div>

        <!-- Feature Grid com hover effects -->
        <div class="grid gap-8 md:grid-cols-3">
          <TorqCard
            padding="xl"
            class="group transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary-100"
          >
            <div
              class="mb-6 inline-flex rounded-2xl bg-gradient-to-br from-primary-100 to-primary-50 p-4 text-primary-700 shadow-md"
            >
              <svg class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            </div>
            <h3 class="mb-3 text-xl font-bold text-fg">Pronto para Produção</h3>
            <p class="text-base leading-relaxed text-fg-secondary">
              Construído com acessibilidade em mente, seguindo os padrões WCAG 2.1 AA e com testes
              automatizados.
            </p>
          </TorqCard>

          <TorqCard
            padding="xl"
            class="group transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand-100"
          >
            <div
              class="mb-6 inline-flex rounded-2xl bg-gradient-to-br from-brand-100 to-brand-50 p-4 text-brand-700 shadow-md"
            >
              <svg class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
                />
              </svg>
            </div>
            <h3 class="mb-3 text-xl font-bold text-fg">Totalmente Customizável</h3>
            <p class="text-base leading-relaxed text-fg-secondary">
              Alimentado por variáveis CSS e Tailwind CSS para controle total sobre cada aspecto
              visual.
            </p>
          </TorqCard>

          <TorqCard
            padding="xl"
            class="group transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-success-100"
          >
            <div
              class="mb-6 inline-flex rounded-2xl bg-gradient-to-br from-success-100 to-success-50 p-4 text-success-700 shadow-md"
            >
              <svg class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                />
              </svg>
            </div>
            <h3 class="mb-3 text-xl font-bold text-fg">Type Safe</h3>
            <p class="text-base leading-relaxed text-fg-secondary">
              Suporte completo a TypeScript com definições de tipos abrangentes e IntelliSense
              completo.
            </p>
          </TorqCard>
        </div>

        <!-- Quick Stats com animações -->
        <TorqCard
          padding="xl"
          class="border-2 border-primary-200/50 bg-gradient-to-br from-bg via-primary-50/30 to-bg shadow-xl"
        >
          <div class="grid grid-cols-2 gap-12 text-center md:grid-cols-4">
            <div class="group transition-all duration-300 hover:scale-110">
              <div
                class="mb-3 text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-primary-600 via-brand-600 to-primary-700"
              >
                7+
              </div>
              <div class="text-sm font-bold uppercase tracking-widest text-fg-secondary">
                Componentes
              </div>
            </div>
            <div class="group transition-all duration-300 hover:scale-110">
              <div
                class="mb-3 text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-success-600 via-success-500 to-success-400"
              >
                100%
              </div>
              <div class="text-sm font-bold uppercase tracking-widest text-fg-secondary">
                Acessível
              </div>
            </div>
            <div class="group transition-all duration-300 hover:scale-110">
              <div
                class="mb-3 text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-brand-600 via-primary-600 to-brand-600"
              >
                WCAG
              </div>
              <div class="text-sm font-bold uppercase tracking-widest text-fg-secondary">AA</div>
            </div>
            <div class="group transition-all duration-300 hover:scale-110">
              <div
                class="mb-3 text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-info-600 via-brand-600 to-info-500"
              >
                Vue 3
              </div>
              <div class="text-sm font-bold uppercase tracking-widest text-fg-secondary">
                Moderno
              </div>
            </div>
          </div>
        </TorqCard>

        <!-- Component Showcase com visual aprimorado -->
        <div class="space-y-12">
          <div class="flex items-center gap-6">
            <div
              class="h-0.5 flex-1 bg-gradient-to-r from-transparent via-primary-400 to-transparent"
            ></div>
            <h2 class="text-4xl font-bold text-fg">Biblioteca de Componentes</h2>
            <div
              class="h-0.5 flex-1 bg-gradient-to-r from-transparent via-primary-400 to-transparent"
            ></div>
          </div>

          <div class="grid gap-8 md:grid-cols-2">
            <TorqCard
              padding="lg"
              class="cursor-pointer transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl hover:shadow-primary-200"
              @click="
                currentComponent = 'components';
                selectedComponent = 'button';
              "
            >
              <div class="mb-6 flex items-start justify-between">
                <div class="flex items-center gap-3">
                  <div
                    class="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 shadow-lg"
                  >
                    <svg
                      class="h-6 w-6 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                      />
                    </svg>
                  </div>
                  <h3 class="text-2xl font-bold text-fg">Botão</h3>
                </div>
                <TorqBadge variant="primary">Disponível</TorqBadge>
              </div>
              <p class="mb-8 text-base leading-relaxed text-fg-secondary">
                Componente de botão versátil com 7 variantes, estados de carregamento e suporte
                completo à acessibilidade.
              </p>
              <div class="flex gap-3">
                <TorqBtn size="sm" variant="primary">Primary</TorqBtn>
                <TorqBtn size="sm" variant="secondary">Secondary</TorqBtn>
                <TorqBtn size="sm" variant="ghost">Ghost</TorqBtn>
              </div>
            </TorqCard>

            <TorqCard
              padding="lg"
              class="cursor-pointer transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl hover:shadow-primary-200"
              @click="
                currentComponent = 'components';
                selectedComponent = 'input';
              "
            >
              <div class="mb-6 flex items-start justify-between">
                <div class="flex items-center gap-3">
                  <div
                    class="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-600 shadow-lg"
                  >
                    <svg
                      class="h-6 w-6 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                      />
                    </svg>
                  </div>
                  <h3 class="text-2xl font-bold text-fg">Input</h3>
                </div>
                <TorqBadge variant="primary">Disponível</TorqBadge>
              </div>
              <p class="mb-8 text-base leading-relaxed text-fg-secondary">
                Input de formulário com validação, estados de erro e recursos de acessibilidade
                integrados.
              </p>
              <TorqInput
                label="Email"
                placeholder="exemplo@email.com"
                type="email"
                :clearable="true"
              />
            </TorqCard>

            <TorqCard
              padding="lg"
              class="cursor-pointer transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl hover:shadow-primary-200"
              @click="
                currentComponent = 'components';
                selectedComponent = 'card';
              "
            >
              <div class="mb-6 flex items-start justify-between">
                <div class="flex items-center gap-3">
                  <div
                    class="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-success-500 to-success-600 shadow-lg"
                  >
                    <svg
                      class="h-6 w-6 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                      />
                    </svg>
                  </div>
                  <h3 class="text-2xl font-bold text-fg">Card</h3>
                </div>
                <TorqBadge variant="primary">Disponível</TorqBadge>
              </div>
              <p class="mb-8 text-base leading-relaxed text-fg-secondary">
                Componente de container flexível com padding configurável e estrutura semântica.
              </p>
              <div
                class="rounded-2xl border-2 border-dashed border-primary-300 bg-gradient-to-br from-primary-50/50 via-bg to-transparent p-6 shadow-inner"
              >
                <p class="text-center text-sm font-medium text-fg-secondary">
                  Pré-visualização do conteúdo do card
                </p>
              </div>
            </TorqCard>

            <TorqCard
              padding="lg"
              class="cursor-pointer transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl hover:shadow-primary-200"
              @click="
                currentComponent = 'components';
                selectedComponent = 'alert';
              "
            >
              <div class="mb-6 flex items-start justify-between">
                <div class="flex items-center gap-3">
                  <div
                    class="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-info-500 to-info-600 shadow-lg"
                  >
                    <svg
                      class="h-6 w-6 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <h3 class="text-2xl font-bold text-fg">Alert</h3>
                </div>
                <TorqBadge variant="primary">Disponível</TorqBadge>
              </div>
              <p class="mb-8 text-base leading-relaxed text-fg-secondary">
                Mensagens de feedback contextual com múltiplas variantes e opção de descartar.
              </p>
              <TorqAlert variant="info">Mensagem de alerta de pré-visualização</TorqAlert>
            </TorqCard>
          </div>
        </div>
      </div>

      <!-- Components Detail -->
      <div v-else-if="currentComponent === 'components'" class="mb-16 space-y-12">
        <!-- Navigation -->
        <TorqCard
          padding="md"
          class="border-2 border-primary-100 bg-gradient-to-r from-primary-50/50 via-white to-transparent"
        >
          <div class="flex flex-wrap gap-3">
            <TorqBtn
              variant="secondary"
              size="sm"
              class="transition-all hover:scale-105"
              @click="currentComponent = 'overview'"
            >
              ← Voltar
            </TorqBtn>
            <TorqBtn
              :variant="selectedComponent === 'button' ? 'primary' : 'secondary'"
              size="sm"
              class="transition-all hover:scale-105"
              @click="selectedComponent = 'button'"
            >
              Botão
            </TorqBtn>
            <TorqBtn
              :variant="selectedComponent === 'input' ? 'primary' : 'secondary'"
              size="sm"
              class="transition-all hover:scale-105"
              @click="selectedComponent = 'input'"
            >
              Input
            </TorqBtn>
            <TorqBtn
              :variant="selectedComponent === 'textfield' ? 'primary' : 'secondary'"
              size="sm"
              class="transition-all hover:scale-105"
              @click="selectedComponent = 'textfield'"
            >
              TextField
            </TorqBtn>
            <TorqBtn
              :variant="selectedComponent === 'combofield' ? 'primary' : 'secondary'"
              size="sm"
              class="transition-all hover:scale-105"
              @click="selectedComponent = 'combofield'"
            >
              ComboField
            </TorqBtn>
            <TorqBtn
              :variant="selectedComponent === 'card' ? 'primary' : 'secondary'"
              size="sm"
              class="transition-all hover:scale-105"
              @click="selectedComponent = 'card'"
            >
              Card
            </TorqBtn>
            <TorqBtn
              :variant="selectedComponent === 'alert' ? 'primary' : 'secondary'"
              size="sm"
              class="transition-all hover:scale-105"
              @click="selectedComponent = 'alert'"
            >
              Alert
            </TorqBtn>
            <TorqBtn
              :variant="selectedComponent === 'badge' ? 'primary' : 'secondary'"
              size="sm"
              class="transition-all hover:scale-105"
              @click="selectedComponent = 'badge'"
            >
              Badge
            </TorqBtn>
          </div>
        </TorqCard>

        <!-- Button Detail -->
        <div v-if="selectedComponent === 'button'">
          <TorqCard
            title="Componente Botão"
            subtitle="Botão interativo com múltiplas variantes"
            padding="lg"
            class="shadow-xl"
          >
            <div class="space-y-12">
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div
                    class="h-1.5 w-16 rounded-full bg-gradient-to-r from-primary-600 to-brand-600"
                  ></div>
                  Variantes
                </h3>
                <div class="space-y-8">
                  <div
                    class="rounded-2xl bg-gradient-to-br from-primary-50 via-bg to-transparent p-8 shadow-inner"
                  >
                    <div class="flex flex-wrap gap-3 mb-4">
                      <TorqBtn variant="primary">Primary</TorqBtn>
                      <TorqBtn variant="primary" :loading="true">Loading</TorqBtn>
                      <TorqBtn variant="primary" :disabled="true">Disabled</TorqBtn>
                    </div>
                    <p class="text-sm font-semibold text-fg">Para ações principais</p>
                  </div>

                  <div
                    class="rounded-2xl bg-gradient-to-br from-gray-50 via-bg to-transparent p-8 shadow-inner"
                  >
                    <div class="flex flex-wrap gap-3 mb-4">
                      <TorqBtn variant="secondary">Secundário</TorqBtn>
                      <TorqBtn variant="secondary" :loading="true">Carregando</TorqBtn>
                      <TorqBtn variant="secondary" :disabled="true">Desabilitado</TorqBtn>
                    </div>
                    <p class="text-sm font-semibold text-fg">Para ações secundárias</p>
                  </div>

                  <div
                    class="rounded-2xl bg-gradient-to-br from-brand-50 via-bg to-transparent p-8 shadow-inner"
                  >
                    <div class="flex flex-wrap gap-3 mb-4">
                      <TorqBtn variant="ghost">Ghost</TorqBtn>
                      <TorqBtn variant="ghost" :loading="true">Carregando</TorqBtn>
                      <TorqBtn variant="ghost" :disabled="true">Desabilitado</TorqBtn>
                    </div>
                    <p class="text-sm font-semibold text-fg">Para ações sutis</p>
                  </div>

                  <div
                    class="rounded-2xl bg-gradient-to-br from-success-50 via-bg to-transparent p-8 shadow-inner"
                  >
                    <div class="grid grid-cols-2 gap-3 mb-4">
                      <TorqBtn variant="success" block>Sucesso</TorqBtn>
                      <TorqBtn variant="warning" block>Atenção</TorqBtn>
                      <TorqBtn variant="danger" block>Perigo</TorqBtn>
                      <TorqBtn variant="info" block>Info</TorqBtn>
                    </div>
                    <p class="text-sm font-semibold text-fg">Para ações específicas de status</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div
                    class="h-1.5 w-16 rounded-full bg-gradient-to-r from-primary-600 to-brand-600"
                  ></div>
                  Tamanhos
                </h3>
                <div class="flex flex-wrap gap-3 items-center">
                  <TorqBtn size="sm">Pequeno</TorqBtn>
                  <TorqBtn size="md">Médio</TorqBtn>
                  <TorqBtn size="lg">Grande</TorqBtn>
                </div>
              </div>

              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div
                    class="h-1.5 w-16 rounded-full bg-gradient-to-r from-primary-600 to-brand-600"
                  ></div>
                  Block
                </h3>
                <div class="space-y-3">
                  <TorqBtn block>Botão Block</TorqBtn>
                  <TorqBtn variant="primary" block>Block Principal</TorqBtn>
                </div>
              </div>
            </div>
          </TorqCard>

          <TorqCard title="Código de Uso" padding="lg" class="shadow-xl">
            <div class="space-y-8">
              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Basic</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-gradient-to-br from-primary-50/50 to-bg p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary">&lt;TorqBtn&gt;Click me&lt;/TorqBtn&gt;</code>
                </div>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">With Variant</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-gradient-to-br from-primary-50/50 to-bg p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary">&lt;TorqBtn variant="primary"&gt;Primary&lt;/TorqBtn&gt;</code>
                </div>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">With State</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-gradient-to-br from-primary-50/50 to-bg p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary">&lt;TorqBtn :loading="true"&gt;Loading&lt;/TorqBtn&gt;</code>
                </div>
              </div>
            </div>
          </TorqCard>
        </div>

        <!-- TextField Detail -->
        <div v-else-if="selectedComponent === 'textfield'">
          <TorqCard
            title="Componente TextField"
            subtitle="Campo de texto avançado com formatação e validação"
            padding="lg"
            class="shadow-xl"
          >
            <div class="space-y-12">
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div
                    class="h-1.5 w-16 rounded-full bg-gradient-to-r from-primary-600 to-brand-600"
                  ></div>
                  Exemplos Básicos
                </h3>
                <div class="space-y-5">
                  <TorqTextField label="Nome" hint="Digite seu nome" :habilitado="true" />
                  <TorqTextField
                    label="CPF"
                    hint="Digite o CPF"
                    cpf
                    :habilitado="true"
                    :clearable="true"
                  />
                  <TorqTextField
                    label="Telefone"
                    hint="Digite o telefone"
                    :habilitado="true"
                    :clearable="true"
                  />
                </div>
              </div>

              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div
                    class="h-1.5 w-16 rounded-full bg-gradient-to-r from-primary-600 to-brand-600"
                  ></div>
                  Estados
                </h3>
                <div class="space-y-5">
                  <TorqTextField label="Campo Normal" hint="Campo habilitado" :habilitado="true" />
                  <TorqTextField
                    label="Campo Desabilitado"
                    hint="Campo desabilitado"
                    :habilitado="false"
                  />
                  <TorqTextField
                    label="Campo Obrigatório"
                    hint="Campo obrigatório"
                    :obrigatorio="true"
                    :habilitado="true"
                  />
                </div>
              </div>

              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div
                    class="h-1.5 w-16 rounded-full bg-gradient-to-r from-primary-600 to-brand-600"
                  ></div>
                  Com Clear
                </h3>
                <div class="space-y-5">
                  <TorqTextField
                    label="Campo com Limpar"
                    hint="Use o botão para limpar"
                    :habilitado="true"
                    :clearable="true"
                  />
                </div>
              </div>
            </div>
          </TorqCard>

          <TorqCard title="Código de Uso" padding="lg" class="shadow-xl">
            <div class="space-y-8">
              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Básico</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-gradient-to-br from-primary-50/50 to-bg p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary">&lt;TorqTextField label="Nome" :habilitado="true" /&gt;</code>
                </div>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Com CPF</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-gradient-to-br from-primary-50/50 to-bg p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary">&lt;TorqTextField label="CPF" cpf :habilitado="true" :clearable="true"
                    /&gt;</code>
                </div>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Com Validação</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-gradient-to-br from-primary-50/50 to-bg p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary">&lt;TorqTextField label="Email" type="email" :obrigatorio="true"
                    :habilitado="true" /&gt;</code>
                </div>
              </div>
            </div>
          </TorqCard>
        </div>

        <!-- ComboField Detail -->
        <div v-else-if="selectedComponent === 'combofield'">
          <TorqCard
            title="Componente ComboField"
            subtitle="Combobox/Autocomplete com dados locais e remotos"
            padding="lg"
            class="shadow-xl"
          >
            <div class="space-y-12">
              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div
                    class="h-1.5 w-16 rounded-full bg-gradient-to-r from-primary-600 to-brand-600"
                  ></div>
                  Exemplos Básicos
                </h3>
                <div class="space-y-5">
                  <TorqComboField
                    v-model="selectedCity"
                    label="Cidade"
                    hint="Selecione uma cidade"
                    :itens="cities"
                    item-text="nome"
                    item-value="id"
                    :habilitado="true"
                    :clearable="true"
                  />
                </div>
              </div>

              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div
                    class="h-1.5 w-16 rounded-full bg-gradient-to-r from-primary-600 to-brand-600"
                  ></div>
                  Estados
                </h3>
                <div class="space-y-5">
                  <TorqComboField
                    label="Cidade (Habilitado)"
                    hint="Campo habilitado"
                    :itens="cities"
                    item-text="nome"
                    :habilitado="true"
                  />
                  <TorqComboField
                    label="Cidade (Desabilitado)"
                    hint="Campo desabilitado"
                    :itens="cities"
                    item-text="nome"
                    :habilitado="false"
                  />
                  <TorqComboField
                    label="Cidade (Obrigatório)"
                    hint="Campo obrigatório"
                    :itens="cities"
                    item-text="nome"
                    :obrigatorio="true"
                    :habilitado="true"
                  />
                </div>
              </div>

              <div>
                <h3 class="mb-8 inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div
                    class="h-1.5 w-16 rounded-full bg-gradient-to-r from-primary-600 to-brand-600"
                  ></div>
                  Com Clear
                </h3>
                <div class="space-y-5">
                  <TorqComboField
                    label="Cidade com Limpar"
                    hint="Use o botão para limpar"
                    :itens="cities"
                    item-text="nome"
                    :habilitado="true"
                    :clearable="true"
                  />
                </div>
              </div>
            </div>
          </TorqCard>

          <TorqCard title="Código de Uso" padding="lg" class="shadow-xl">
            <div class="space-y-8">
              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Básico</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-gradient-to-br from-primary-50/50 to-bg p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary">&lt;TorqComboField label="Cidade" :itens="cities" itemText="nome"
                    :habilitado="true" /&gt;</code>
                </div>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Com Clear</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-gradient-to-br from-primary-50/50 to-bg p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary">&lt;TorqComboField label="Cidade" :itens="cities" itemText="nome"
                    :habilitado="true" :clearable="true" /&gt;</code>
                </div>
              </div>

              <div>
                <h4 class="mb-4 font-mono text-base font-bold text-fg">Com Dados Remotos</h4>
                <div
                  class="rounded-2xl border-2 border-primary-200 bg-gradient-to-br from-primary-50/50 to-bg p-6 shadow-inner"
                >
                  <code class="text-sm text-fg-secondary">&lt;TorqComboField remoteUrl="https://api.example.com/cities" itemText="nome"
                    :habilitado="true" /&gt;</code>
                </div>
              </div>
            </div>
          </TorqCard>
        </div>

        <!-- Other components placeholder -->
        <div v-else-if="selectedComponent">
          <TorqCard title="Em Breve" padding="xl" class="shadow-xl">
            <p class="text-lg text-fg-secondary">
              Documentação detalhada para {{ selectedComponent }} estará disponível em breve.
            </p>
          </TorqCard>
        </div>
      </div>

      <!-- Examples -->
      <div v-else-if="currentComponent === 'examples'">
        <div class="space-y-12">
          <TorqCard
            padding="md"
            class="border-2 border-primary-100 bg-gradient-to-r from-primary-50/50 via-white to-transparent"
          >
            <div class="flex gap-3">
              <TorqBtn
                variant="secondary"
                size="sm"
                class="transition-all hover:scale-105"
                @click="currentComponent = 'overview'"
              >
                ← Voltar
              </TorqBtn>
            </div>
          </TorqCard>

          <TorqCard
            title="Exemplo Prático: Formulário de Contato"
            subtitle="Demonstração de uso em situações reais"
            padding="xl"
            class="shadow-xl"
          >
            <div class="grid gap-12 md:grid-cols-2">
              <div class="space-y-6">
                <h3 class="inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div
                    class="h-1.5 w-12 rounded-full bg-gradient-to-r from-primary-600 to-brand-600"
                  ></div>
                  Formulário
                </h3>

                <TorqInput
                  v-model="name"
                  label="Nome"
                  placeholder="Digite seu nome completo"
                  :required="true"
                  :show-dirty="true"
                />

                <TorqInput
                  v-model="email"
                  label="Email"
                  type="email"
                  placeholder="seu@email.com"
                  :required="true"
                  :show-dirty="true"
                />

                <TorqTextField
                  v-model="cpf"
                  label="CPF"
                  hint="Digite o CPF"
                  cpf
                  :habilitado="true"
                  :clearable="true"
                  show-dirty
                />

                <TorqTextField
                  v-model="phone"
                  label="Telefone"
                  hint="Digite o telefone com DDD"
                  :habilitado="true"
                  :clearable="true"
                  show-dirty
                />

                <TorqComboField
                  v-model="selectedCity"
                  label="Cidade"
                  hint="Selecione sua cidade"
                  :itens="cities"
                  item-text="nome"
                  item-value="id"
                  :habilitado="true"
                  :clearable="true"
                />

                <div class="flex gap-4 pt-2">
                  <TorqBtn
                    variant="primary"
                    block
                    class="shadow-lg transition-all hover:scale-[1.02]"
                    @click="handleSubmit"
                    >
Enviar Formulário
</TorqBtn>
                  <TorqBtn
                    variant="secondary"
                    class="shadow-lg transition-all hover:scale-[1.02]"
                    @click="handleClear"
                    >
Limpar
</TorqBtn>
                </div>
              </div>

              <div class="space-y-6">
                <h3 class="inline-flex items-center gap-4 text-2xl font-bold text-fg">
                  <div
                    class="h-1.5 w-12 rounded-full bg-gradient-to-r from-primary-600 to-brand-600"
                  ></div>
                  Preview
                </h3>
                <div
                  class="rounded-3xl border-2 border-primary-200/50 bg-gradient-to-br from-primary-50/30 via-white to-success-50/30 p-8 shadow-inner"
                >
                  <div class="space-y-5">
                    <div class="rounded-2xl border border-primary-100 bg-white p-5 shadow-sm">
                      <div class="mb-2 text-xs font-bold uppercase tracking-wider text-fg-tertiary">
                        Nome:
                      </div>
                      <div class="text-lg font-bold text-fg">{{ name || "Não fornecido" }}</div>
                    </div>
                    <div class="rounded-2xl border border-primary-100 bg-white p-5 shadow-sm">
                      <div class="mb-2 text-xs font-bold uppercase tracking-wider text-fg-tertiary">
                        Email:
                      </div>
                      <div class="text-lg font-bold text-fg">{{ email || "Não fornecido" }}</div>
                    </div>
                    <div class="rounded-2xl border border-primary-100 bg-white p-5 shadow-sm">
                      <div class="mb-2 text-xs font-bold uppercase tracking-wider text-fg-tertiary">
                        CPF:
                      </div>
                      <div class="text-lg font-bold text-fg">{{ cpf || "Não fornecido" }}</div>
                    </div>
                    <div class="rounded-2xl border border-primary-100 bg-white p-5 shadow-sm">
                      <div class="mb-2 text-xs font-bold uppercase tracking-wider text-fg-tertiary">
                        Telefone:
                      </div>
                      <div class="text-lg font-bold text-fg">{{ phone || "Não fornecido" }}</div>
                    </div>
                    <div class="rounded-2xl border border-primary-100 bg-white p-5 shadow-sm">
                      <div class="mb-2 text-xs font-bold uppercase tracking-wider text-fg-tertiary">
                        Cidade:
                      </div>
                      <div class="text-lg font-bold text-fg">
                        {{ selectedCity?.nome || "Não selecionada" }}
                      </div>
                    </div>
                    <div
                      class="rounded-2xl border-2 border-dashed border-primary-300 bg-gradient-to-r from-transparent via-primary-50/50 to-transparent p-6"
                    >
                      <div class="flex items-center justify-center">
                        <TorqBadge
                          :variant="name && email && selectedCity ? 'success' : 'default'"
                          class="text-base font-bold"
                        >
                          {{
                            name && email && selectedCity
                              ? "✓ Formulário Completo"
                              : "○ Formulário Incompleto"
                          }}
                        </TorqBadge>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="mt-12 space-y-4">
              <TorqAlert
                v-if="showSuccess"
                variant="success"
                :closable="true"
                class="shadow-xl"
                @close="showSuccess = false"
              >
                <div class="flex items-center gap-3">
                  <span class="text-3xl">✓</span>
                  <span class="text-lg font-bold">Formulário enviado com sucesso!</span>
                </div>
              </TorqAlert>

              <TorqAlert
                v-if="showError"
                variant="error"
                :closable="true"
                class="shadow-xl"
                @close="showError = false"
              >
                <div class="flex items-center gap-3">
                  <span class="text-3xl">⚠</span>
                  <span class="text-lg font-bold">Por favor, preencha todos os campos obrigatórios.</span>
                </div>
              </TorqAlert>
            </div>
          </TorqCard>
        </div>
      </div>
    </main>
  </div>
</template>

<style>
/* Grid pattern animado para background */
@keyframes grid {
  0%,
  100% {
    opacity: 0.1;
  }
  50% {
    opacity: 0.05;
  }
}

.bg-grid-white\/10 {
  background-image:
    linear-gradient(to right, rgba(255, 255, 255, 0.1) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.1) 1px, transparent 1px);
  background-size: 40px 40px;
  animation: grid 15s ease-in-out infinite;
}
</style>
