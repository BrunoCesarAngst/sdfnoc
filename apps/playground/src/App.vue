<script setup lang="ts">
import {
  TorqBtn,
  TorqInput,
  TorqAlert,
  TorqCard,
  TorqHeader,
  TorqSection,
  TorqBadge,
  TorqAvatar,
  useDarkMode,
} from "@torq/ds";
import { ref } from "vue";

const { isDark, toggle } = useDarkMode();
const name = ref("");
const email = ref("");
const machineType = ref("");
const capacity = ref("");
const automationLevel = ref("manual");
const showSuccess = ref(false);
const showError = ref(false);

function handleSubmit() {
  if (!name.value || !email.value || !machineType.value || !capacity.value) {
    showError.value = true;
    setTimeout(() => (showError.value = false), 3000);
    return;
  }

  showSuccess.value = true;
  setTimeout(() => {
    showSuccess.value = false;
    name.value = "";
    email.value = "";
    machineType.value = "";
    capacity.value = "";
    automationLevel.value = "manual";
  }, 3000);
}

function handleClear() {
  name.value = "";
  email.value = "";
  machineType.value = "";
  capacity.value = "";
  automationLevel.value = "manual";
}
</script>

<template>
  <div class="min-h-screen bg-bg transition-colors duration-300">
    <!-- Header com toggle de tema -->
    <TorqHeader
      title="Configurador de Maquinário"
      subtitle="Configure seu sistema de maquinário industrial com automação e controles"
      class="animate-fade-in"
      @toggle-theme="toggle"
    >
      <template #toggle-icon>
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
      </template>
    </TorqHeader>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <div class="grid lg:grid-cols-2 gap-6 lg:gap-8 animate-slide-up">
        <!-- Form Section -->
        <div>
          <TorqSection
            title="Configuração do Sistema"
            description="Defina os parâmetros do sistema de maquinário"
          >
            <!-- Dados do Cliente -->
            <TorqCard
              title="Dados do Cliente"
              subtitle="Informações básicas para cotação"
              padding="lg"
              class="mb-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div class="space-y-4">
                <div>
                  <label class="block ds-text-body-sm text-fg font-medium mb-2">
                    Nome Completo *
                  </label>
                  <TorqInput
                    v-model="name"
                    placeholder="Seu nome completo"
                    :error="!name && showError"
                  />
                </div>

                <div>
                  <label class="block ds-text-body-sm text-fg font-medium mb-2">
                    Email Corporativo *
                  </label>
                  <TorqInput
                    v-model="email"
                    type="email"
                    placeholder="seu@empresa.com"
                    :error="!email && showError"
                  />
                </div>
              </div>
            </TorqCard>

            <!-- Especificações do Maquinário -->
            <TorqCard
              title="Especificações do Maquinário"
              subtitle="Selecione as características desejadas"
              padding="lg"
              class="mb-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div class="space-y-6">
                <div>
                  <label class="block ds-text-body-sm text-fg font-medium mb-2">
                    Tipo de Maquinário *
                  </label>
                  <TorqInput
                    v-model="machineType"
                    placeholder="Ex: Torno CNC, Fresadora, Prensa"
                    :error="!machineType && showError"
                  />
                  <p class="mt-1 ds-text-caption text-fg-tertiary">
                    Selecione o tipo de sistema de maquinário
                  </p>
                </div>

                <div>
                  <label class="block ds-text-body-sm text-fg font-medium mb-2">
                    Capacidade de Produção (unidades/hora) *
                  </label>
                  <TorqInput
                    v-model="capacity"
                    placeholder="Ex: 500"
                    :error="!capacity && showError"
                  />
                  <p class="mt-1 ds-text-caption text-fg-tertiary">
                    Especifique a capacidade de produção desejada
                  </p>
                </div>

                <div>
                  <label class="block ds-text-body-sm text-fg font-medium mb-3">
                    Nível de Automação *
                  </label>
                  <div class="space-y-3">
                    <label class="flex items-start gap-3 cursor-pointer">
                      <input
                        v-model="automationLevel"
                        type="radio"
                        name="automation"
                        value="manual"
                        class="mt-1"
                      />
                      <div>
                        <div class="ds-text-body text-fg font-medium">
                          Manual
                        </div>
                        <div class="ds-text-body-sm text-fg-secondary">
                          Operação totalmente manual
                        </div>
                      </div>
                    </label>

                    <label class="flex items-start gap-3 cursor-pointer">
                      <input
                        v-model="automationLevel"
                        type="radio"
                        name="automation"
                        value="semiautomatica"
                        class="mt-1"
                      />
                      <div>
                        <div class="ds-text-body text-fg font-medium">
                          Semiautomática
                        </div>
                        <div class="ds-text-body-sm text-fg-secondary">
                          Parte manual, parte automatizada
                        </div>
                      </div>
                    </label>

                    <label class="flex items-start gap-3 cursor-pointer">
                      <input
                        v-model="automationLevel"
                        type="radio"
                        name="automation"
                        value="automatica"
                        class="mt-1"
                      />
                      <div>
                        <div class="ds-text-body text-fg font-medium">
                          Automática
                        </div>
                        <div class="ds-text-body-sm text-fg-secondary">
                          Totalmente automatizada com controles avançados
                        </div>
                      </div>
                    </label>
                  </div>
                </div>

                <div class="flex gap-3 pt-4">
                  <TorqBtn
                    type="submit"
                    variant="primary"
                    size="lg"
                    class="shadow-lg hover:shadow-2xl font-bold"
                    @click="handleSubmit"
                  >
                    Enviar Configuração
                  </TorqBtn>
                  <TorqBtn
                    type="button"
                    variant="secondary"
                    size="lg"
                    class="shadow-md hover:shadow-xl"
                    @click="handleClear"
                  >
                    Limpar
                  </TorqBtn>
                </div>
              </div>
            </TorqCard>

            <!-- CTA Card -->
            <TorqCard padding="lg" class="bg-gradient-brand hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div class="text-center animate-pulse-subtle">
                <div class="ds-text-h2 text-primary font-bold mb-2">
                  Solicite uma Demonstração
                </div>
                <p class="ds-text-body-sm text-fg-secondary mb-4">
                  Nossa equipe entrará em contato para agendar uma apresentação
                  personalizada
                </p>
                <TorqBtn 
                  variant="primary" 
                  size="lg" 
                  block
                  class="shadow-xl hover:shadow-2xl font-bold text-lg"
                >
                  📅 Agendar Demonstração
                </TorqBtn>
              </div>
            </TorqCard>
          </TorqSection>
        </div>

        <!-- Preview Section -->
        <div>
          <TorqSection
            title="Preview da Configuração"
            description="Visualização em tempo real"
          >
            <!-- Resumo -->
            <TorqCard
              title="Resumo da Configuração"
              subtitle="Dados informados"
              padding="lg"
              class="mb-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 backdrop-blur-sm"
            >
              <div class="space-y-4">
                <div class="flex items-center gap-3">
                  <TorqAvatar
                    :initials="
                      name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')
                        .toUpperCase()
                        .slice(0, 2) || 'NA'
                    "
                    size="md"
                  />
                  <div>
                    <div class="ds-text-body text-fg font-semibold">
                      {{ name || "Nome não informado" }}
                    </div>
                    <div class="ds-text-body-sm text-fg-secondary">
                      {{ email || "Email não informado" }}
                    </div>
                  </div>
                </div>

                <div class="border-t border-muted pt-4 space-y-3">
                  <div>
                    <div
                      class="ds-text-caption text-fg-secondary uppercase font-medium"
                    >
                      Tipo de Maquinário
                    </div>
                    <div class="ds-text-body-sm text-fg mt-1">
                      {{ machineType || "Não selecionado" }}
                    </div>
                  </div>

                  <div>
                    <div
                      class="ds-text-caption text-fg-secondary uppercase font-medium"
                    >
                      Capacidade de Produção
                    </div>
                    <div class="ds-text-body-sm text-fg mt-1">
                      {{
                        capacity
                          ? `${capacity} unidades/hora`
                          : "Não especificado"
                      }}
                    </div>
                  </div>

                  <div>
                    <div
                      class="ds-text-caption text-fg-secondary uppercase font-medium"
                    >
                      Nível de Automação
                    </div>
                    <div class="mt-1">
                      <TorqBadge
                        :variant="
                          automationLevel === 'automatica'
                            ? 'success'
                            : automationLevel === 'semiautomatica'
                              ? 'warning'
                              : 'default'
                        "
                      >
                        {{
                          automationLevel === "manual"
                            ? "Manual"
                            : automationLevel === "semiautomatica"
                              ? "Semiautomática"
                              : "Automática"
                        }}
                      </TorqBadge>
                    </div>
                  </div>
                </div>
              </div>
            </TorqCard>

            <!-- Recursos do Sistema -->
            <TorqCard
              title="Recursos do Sistema"
              subtitle="Baseado na configuração selecionada"
              padding="lg"
              class="hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div class="space-y-3">
                <!-- Recursos Base -->
                <div class="flex items-center gap-3">
                  <div
                    class="shrink-0 w-8 h-8 bg-brand-100 rounded-full flex items-center justify-center"
                  >
                    <span class="text-brand-700 ds-text-body-sm font-semibold">1</span>
                  </div>
                  <div>
                    <div class="ds-text-body text-fg font-medium">
                      Sistema de Controle
                    </div>
                    <div class="ds-text-body-sm text-fg-secondary">
                      Interface de controle avançada
                    </div>
                  </div>
                </div>

                <div class="flex items-center gap-3">
                  <div
                    class="shrink-0 w-8 h-8 bg-brand-100 rounded-full flex items-center justify-center"
                  >
                    <span class="text-brand-700 ds-text-body-sm font-semibold">2</span>
                  </div>
                  <div>
                    <div class="ds-text-body text-fg font-medium">
                      Monitoramento em Tempo Real
                    </div>
                    <div class="ds-text-body-sm text-fg-secondary">
                      Dashboard com métricas ao vivo
                    </div>
                  </div>
                </div>

                <div class="flex items-center gap-3">
                  <div
                    class="shrink-0 w-8 h-8 bg-brand-100 rounded-full flex items-center justify-center"
                  >
                    <span class="text-brand-700 ds-text-body-sm font-semibold">3</span>
                  </div>
                  <div>
                    <div class="ds-text-body text-fg font-medium">
                      Recursos de Segurança
                    </div>
                    <div class="ds-text-body-sm text-fg-secondary">
                      Protocolos de segurança integrados
                    </div>
                  </div>
                </div>

                <!-- Recurso condicional: Automação -->
                <div
                  v-if="automationLevel !== 'manual'"
                  class="flex items-center gap-3"
                >
                  <div
                    class="shrink-0 w-8 h-8 bg-success-50 rounded-full flex items-center justify-center"
                  >
                    <span class="text-success-700 ds-text-body-sm font-semibold">+</span>
                  </div>
                  <div>
                    <div class="ds-text-body text-fg font-medium">
                      Controles de Automação
                    </div>
                    <div class="ds-text-body-sm text-fg-secondary">
                      Sistema automatizado de produção
                    </div>
                  </div>
                </div>

                <!-- Recurso condicional: IA -->
                <div
                  v-if="automationLevel === 'automatica'"
                  class="flex items-center gap-3"
                >
                  <div
                    class="shrink-0 w-8 h-8 bg-success-50 rounded-full flex items-center justify-center"
                  >
                    <span class="text-success-700 ds-text-body-sm font-semibold">+</span>
                  </div>
                  <div>
                    <div class="ds-text-body text-fg font-medium">
                      IA e Machine Learning
                    </div>
                    <div class="ds-text-body-sm text-fg-secondary">
                      Otimização inteligente de processos
                    </div>
                  </div>
                </div>
              </div>
            </TorqCard>
          </TorqSection>
        </div>
      </div>

      <!-- Alerts -->
      <div class="mt-8 space-y-4 animate-fade-in">
        <TorqAlert
          v-if="showSuccess"
          variant="success"
          :closable="true"
          class="animate-slide-down"
          @close="showSuccess = false"
        >
          <strong>Sucesso!</strong> Configuração enviada com sucesso. Nossa
          equipe entrará em contato em breve.
        </TorqAlert>

        <TorqAlert
          v-if="showError"
          variant="error"
          :closable="true"
          class="animate-slide-down"
          @close="showError = false"
        >
          <strong>Erro!</strong> Por favor, preencha todos os campos
          obrigatórios marcados com *.
        </TorqAlert>
      </div>
    </main>
  </div>
</template>

<style scoped>
/* Animações modernas */
@keyframes fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slide-up {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slide-down {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pulse-subtle {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.95;
  }
}

.animate-fade-in {
  animation: fade-in 0.6s ease-out;
}

.animate-slide-up {
  animation: slide-up 0.7s ease-out;
}

.animate-slide-down {
  animation: slide-down 0.4s ease-out;
}

.animate-pulse-subtle {
  animation: pulse-subtle 3s ease-in-out infinite;
}

/* Melhorias de hover para inputs */
:deep(.torq-input:hover) {
  transform: translateY(-1px);
  transition: all 0.2s ease;
}

:deep(.torq-input:focus-within) {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

/* Smooth scrolling */
html {
  scroll-behavior: smooth;
}

/* Backdrop blur para cards em hover */
.backdrop-blur-sm:hover {
  backdrop-filter: blur(8px);
}
</style>
