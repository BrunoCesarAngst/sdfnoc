<script setup lang="ts">
import { ref } from "vue";
import { TorqSlider, TorqCard, TorqSection, TorqBreadcrumb } from "@torq/ds";

const sliderValue = ref(50);
const volume = ref(75);
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'Slider' },
        ]"
      />
      <h1 class="text-4xl font-bold mt-4 mb-2 text-fg">TorqSlider</h1>
      <p class="text-lg text-fg-secondary">
        Controle deslizante para selecionar valores numéricos em um intervalo.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Uso Básico</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Arraste os sliders para alterar os valores. Veja o feedback em tempo real abaixo.
      </p>
      <div class="space-y-6 max-w-md">
        <div>
          <TorqSlider v-model="sliderValue" :min="0" :max="100" label="Valor" />
          <div class="mt-3 p-3 bg-bg-secondary rounded-lg">
            <p class="text-sm text-fg">
              <strong>Valor atual:</strong>
              <span class="ml-2 font-mono text-primary-600 dark:text-primary-400">{{ sliderValue }}</span>
            </p>
            <div class="mt-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                class="bg-primary-600 h-2 rounded-full transition-all duration-200"
                :style="{ width: `${sliderValue}%` }"
              ></div>
            </div>
          </div>
        </div>
        <div>
          <TorqSlider v-model="volume" :min="0" :max="100" label="Volume" />
          <div class="mt-3 p-3 bg-bg-secondary rounded-lg">
            <p class="text-sm text-fg">
              <strong>Volume atual:</strong>
              <span class="ml-2 font-mono text-primary-600 dark:text-primary-400">{{ volume }}%</span>
            </p>
            <div class="mt-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                class="bg-success-600 h-2 rounded-full transition-all duration-200"
                :style="{ width: `${volume}%` }"
              ></div>
            </div>
          </div>
        </div>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Como Usar</h2>
      <div
        class="bg-[var(--color-gray-900)] dark:bg-[var(--color-gray-950)] rounded-lg p-4 overflow-x-auto"
      >
        <pre class="text-sm text-[var(--color-gray-50)]"><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue';
import { TorqSlider } from '@torq/ds';

const value = ref(50);
&lt;/script&gt;

&lt;template&gt;
  &lt;TorqSlider v-model="value" :min="0" :max="100" label="Valor" /&gt;
&lt;/template&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>
