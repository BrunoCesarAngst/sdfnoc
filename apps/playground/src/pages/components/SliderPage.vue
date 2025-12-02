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
      <h1 class="text-fg mt-4 mb-2 text-4xl font-bold">TorqSlider</h1>
      <p class="text-fg-secondary text-lg">
        Controle deslizante para selecionar valores numéricos em um intervalo.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Uso Básico</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Arraste os sliders para alterar os valores. Veja o feedback em tempo real abaixo.
      </p>
      <div class="max-w-md space-y-6">
        <div>
          <TorqSlider
            v-model="sliderValue"
            :min="0"
            :max="100"
            label="Valor"
          />
          <div class="bg-bg-secondary mt-3 rounded-lg p-3">
            <p class="text-fg text-sm">
              <strong>Valor atual:</strong>
              <span class="text-primary-600 dark:text-primary-400 ml-2 font-mono">{{
                sliderValue
              }}</span>
            </p>
            <div class="mt-2 h-2 w-full rounded-full bg-gray-200 dark:bg-gray-700">
              <div
                class="bg-primary-600 slider-progress h-2 rounded-full transition-all duration-200"
                :data-width="sliderValue"
              ></div>
            </div>
          </div>
        </div>
        <div>
          <TorqSlider
            v-model="volume"
            :min="0"
            :max="100"
            label="Volume"
          />
          <div class="bg-bg-secondary mt-3 rounded-lg p-3">
            <p class="text-fg text-sm">
              <strong>Volume atual:</strong>
              <span class="text-primary-600 dark:text-primary-400 ml-2 font-mono"
                >{{ volume }}%</span
              >
            </p>
            <div class="mt-2 h-2 w-full rounded-full bg-gray-200 dark:bg-gray-700">
              <div
                class="bg-success-600 slider-progress h-2 rounded-full transition-all duration-200"
                :data-width="volume"
              ></div>
            </div>
          </div>
        </div>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Como Usar</h2>
      <div
        class="overflow-x-auto rounded-lg bg-[var(--color-gray-900)] p-4 dark:bg-[var(--color-gray-950)]"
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

<style scoped>
.slider-progress[data-width="0"] {
  width: 0%;
}
.slider-progress[data-width="1"] {
  width: 1%;
}
.slider-progress[data-width="2"] {
  width: 2%;
}
.slider-progress[data-width="3"] {
  width: 3%;
}
.slider-progress[data-width="4"] {
  width: 4%;
}
.slider-progress[data-width="5"] {
  width: 5%;
}
.slider-progress[data-width="10"] {
  width: 10%;
}
.slider-progress[data-width="15"] {
  width: 15%;
}
.slider-progress[data-width="20"] {
  width: 20%;
}
.slider-progress[data-width="25"] {
  width: 25%;
}
.slider-progress[data-width="30"] {
  width: 30%;
}
.slider-progress[data-width="35"] {
  width: 35%;
}
.slider-progress[data-width="40"] {
  width: 40%;
}
.slider-progress[data-width="45"] {
  width: 45%;
}
.slider-progress[data-width="50"] {
  width: 50%;
}
.slider-progress[data-width="55"] {
  width: 55%;
}
.slider-progress[data-width="60"] {
  width: 60%;
}
.slider-progress[data-width="65"] {
  width: 65%;
}
.slider-progress[data-width="70"] {
  width: 70%;
}
.slider-progress[data-width="75"] {
  width: 75%;
}
.slider-progress[data-width="80"] {
  width: 80%;
}
.slider-progress[data-width="85"] {
  width: 85%;
}
.slider-progress[data-width="90"] {
  width: 90%;
}
.slider-progress[data-width="95"] {
  width: 95%;
}
.slider-progress[data-width="100"] {
  width: 100%;
}
</style>
