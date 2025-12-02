<script setup lang="ts">
import { ref } from "vue";
import {
  TorqStepper,
  TorqCard,
  TorqSection,
  TorqBreadcrumb,
  TorqBtn,
  type StepperStep,
} from "@torq/ds";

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
      <h1 class="text-fg mt-4 mb-2 text-4xl font-bold">TorqStepper</h1>
      <p class="text-fg-secondary text-lg">
        Componente de navegação por etapas com indicador de progresso. Ideal para formulários
        multi-etapas e processos sequenciais.
      </p>
    </TorqSection>

    <!-- Uso Básico -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Uso Básico</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Stepper simples com 4 etapas. Use os botões para navegar entre as etapas.
      </p>
      <TorqStepper
        v-model="currentStep"
        :passos="steps"
        :passo-total="completedSteps"
        @step-click="goToStep"
      />
      <div class="mt-6 flex gap-3">
        <TorqBtn
          variant="primary"
          :disabled="currentStep === 1"
          @click="prevStep"
        >
          Anterior
        </TorqBtn>
        <TorqBtn
          variant="primary"
          :disabled="currentStep === steps.length"
          @click="nextStep"
        >
          Próximo
        </TorqBtn>
        <TorqBtn
          variant="ghost"
          @click="resetStepper"
        >
          Resetar
        </TorqBtn>
      </div>
      <div class="bg-bg-secondary mt-4 rounded-lg p-3">
        <p class="text-fg text-sm">
          <strong>Etapa atual:</strong>
          <span class="text-primary-600 dark:text-primary-400 ml-2 font-mono">
            {{ currentStep }} / {{ steps.length }}
          </span>
        </p>
        <p class="text-fg mt-1 text-sm">
          <strong>Etapas completadas:</strong>
          <span class="text-success-600 dark:text-success-400 ml-2 font-mono">
            {{ completedSteps }}
          </span>
        </p>
      </div>
    </TorqCard>

    <!-- Com Ícones -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Com Ícones</h2>
      <p class="text-fg-secondary mb-4 text-sm">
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
      <h2 class="text-fg mb-4 text-2xl font-semibold">Sem Nomes (Apenas Ícones)</h2>
      <p class="text-fg-secondary mb-4 text-sm">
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
      <h2 class="text-fg mb-4 text-2xl font-semibold">Stepper Simples</h2>
      <p class="text-fg-secondary mb-4 text-sm">Stepper com 3 etapas simples, sem ícones.</p>
      <TorqStepper
        v-model="currentStep"
        :passos="simpleSteps"
        :passo-total="completedSteps"
        @step-click="goToStep"
      />
    </TorqCard>

    <!-- Desabilitado -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Stepper Desabilitado</h2>
      <p class="text-fg-secondary mb-4 text-sm">Stepper desabilitado que não permite interação.</p>
      <TorqStepper
        v-model="currentStep"
        :passos="steps"
        :passo-total="completedSteps"
        :habilitado="false"
      />
    </TorqCard>

    <!-- Como Usar -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Como Usar</h2>
      <div
        class="overflow-x-auto rounded-lg bg-[var(--color-gray-900)] p-4 dark:bg-[var(--color-gray-950)]"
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
