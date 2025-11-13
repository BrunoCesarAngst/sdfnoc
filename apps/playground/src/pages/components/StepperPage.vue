<script setup lang="ts">
import { ref } from "vue";
import { TorqStepper, TorqCard, TorqSection, TorqBreadcrumb, TorqBtn, type StepperStep } from "@torq/ds";

const currentStep = ref(1);
const completedSteps = ref(0);

const steps: StepperStep[] = [
  { id: 1, nome: "Informações", icon: "mdi:account" },
  { id: 2, nome: "Detalhes", icon: "mdi:file-document" },
  { id: 3, nome: "Revisão", icon: "mdi:eye" },
  { id: 4, nome: "Confirmação", icon: "mdi:check-circle" },
];

const simpleSteps: StepperStep[] = [
  { id: 1, nome: "Passo 1" },
  { id: 2, nome: "Passo 2" },
  { id: 3, nome: "Passo 3" },
];

function nextStep() {
  if (currentStep.value < steps.length) {
    completedSteps.value = currentStep.value;
    currentStep.value++;
  }
}

function prevStep() {
  if (currentStep.value > 1) {
    currentStep.value--;
    completedSteps.value = currentStep.value - 1;
  }
}

function goToStep(index: number) {
  if (index + 1 <= completedSteps.value + 1) {
    currentStep.value = index + 1;
  }
}

function resetStepper() {
  currentStep.value = 1;
  completedSteps.value = 0;
}
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'Stepper' },
        ]"
      />
      <h1 class="text-4xl font-bold mt-4 mb-2 text-fg">TorqStepper</h1>
      <p class="text-lg text-fg-secondary">
        Componente de navegação por etapas com indicador de progresso. Ideal para formulários
        multi-etapas e processos sequenciais.
      </p>
    </TorqSection>

    <!-- Uso Básico -->
    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Uso Básico</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Stepper simples com 4 etapas. Use os botões para navegar entre as etapas.
      </p>
      <TorqStepper
        v-model="currentStep"
        :passos="steps"
        :passo-total="completedSteps"
        @step-click="goToStep"
      />
      <div class="mt-6 flex gap-3">
        <TorqBtn variant="primary" @click="prevStep" :disabled="currentStep === 1">
          Anterior
        </TorqBtn>
        <TorqBtn variant="primary" @click="nextStep" :disabled="currentStep === steps.length">
          Próximo
        </TorqBtn>
        <TorqBtn variant="ghost" @click="resetStepper">Resetar</TorqBtn>
      </div>
      <div class="mt-4 p-3 bg-bg-secondary rounded-lg">
        <p class="text-sm text-fg">
          <strong>Etapa atual:</strong>
          <span class="ml-2 font-mono text-primary-600 dark:text-primary-400">
            {{ currentStep }} / {{ steps.length }}
          </span>
        </p>
        <p class="text-sm text-fg mt-1">
          <strong>Etapas completadas:</strong>
          <span class="ml-2 font-mono text-success-600 dark:text-success-400">
            {{ completedSteps }}
          </span>
        </p>
      </div>
    </TorqCard>

    <!-- Com Ícones -->
    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Com Ícones</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Stepper com ícones para melhor identificação visual das etapas.
      </p>
      <TorqStepper
        v-model="currentStep"
        :passos="steps"
        :passo-total="completedSteps"
        @step-click="goToStep"
      />
    </TorqCard>

    <!-- Sem Nomes -->
    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Sem Nomes (Apenas Ícones)</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Stepper compacto que esconde os nomes das etapas, mostrando apenas os ícones.
      </p>
      <TorqStepper
        v-model="currentStep"
        :passos="steps"
        :passo-total="completedSteps"
        esconde-nome
        @step-click="goToStep"
      />
    </TorqCard>

    <!-- Stepper Simples -->
    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Stepper Simples</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Stepper com 3 etapas simples, sem ícones.
      </p>
      <TorqStepper
        v-model="currentStep"
        :passos="simpleSteps"
        :passo-total="completedSteps"
        @step-click="goToStep"
      />
    </TorqCard>

    <!-- Desabilitado -->
    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Stepper Desabilitado</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Stepper desabilitado que não permite interação.
      </p>
      <TorqStepper
        v-model="currentStep"
        :passos="steps"
        :passo-total="completedSteps"
        :habilitado="false"
      />
    </TorqCard>

    <!-- Como Usar -->
    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Como Usar</h2>
      <div
        class="bg-[var(--color-gray-900)] dark:bg-[var(--color-gray-950)] rounded-lg p-4 overflow-x-auto"
      >
        <pre class="text-sm text-[var(--color-gray-50)]"><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue';
import { TorqStepper, type StepperStep } from '@torq/ds';

const currentStep = ref(1);
const completedSteps = ref(0);

const steps: StepperStep[] = [
  { id: 1, nome: 'Informações', icon: 'mdi:account' },
  { id: 2, nome: 'Detalhes', icon: 'mdi:file-document' },
  { id: 3, nome: 'Revisão', icon: 'mdi:eye' },
  { id: 4, nome: 'Confirmação', icon: 'mdi:check-circle' },
];
&lt;/script&gt;

&lt;template&gt;
  &lt;TorqStepper
    v-model="currentStep"
    :passos="steps"
    :passo-total="completedSteps"
    @step-click="goToStep"
  /&gt;
&lt;/template&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>

