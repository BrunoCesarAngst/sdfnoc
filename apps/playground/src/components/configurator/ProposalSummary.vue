<script setup lang="ts">
import { computed, ref } from "vue";
import type { ProductSchema, ConfigState } from "@/types/configurator";
import { TorqCard, TorqBtn, TorqIcon } from "@torq/ds";

interface Props {
  schema: ProductSchema;
  state: ConfigState;
}

const props = defineProps<Props>();

const copied = ref(false);

const pretty = computed(() =>
  JSON.stringify(
    {
      schema: props.schema.id,
      ...props.state,
    },
    null,
    2
  )
);

async function copy() {
  try {
    await navigator.clipboard.writeText(pretty.value);
    copied.value = true;
    setTimeout(() => {
      copied.value = false;
    }, 1200);
  } catch (error) {
    console.error("Erro ao copiar:", error);
  }
}
</script>

<template>
  <TorqCard class="p-4">
    <h3 class="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
      Saída / Proposta
    </h3>
    <div class="flex items-center gap-2 mb-3">
      <TorqBtn variant="primary" size="sm" @click="copy">
        <TorqIcon icon="mdi:content-copy" size="16" />
        Copiar JSON
      </TorqBtn>
      <span
        v-if="copied"
        class="text-xs text-success-600 dark:text-success-400"
      >
        Copiado!
      </span>
    </div>
    <pre
      class="text-xs overflow-auto max-h-[400px] bg-gray-50 dark:bg-gray-800 p-3 rounded-lg border border-gray-200 dark:border-gray-700"
    ><code class="text-gray-700 dark:text-gray-300">{{ pretty }}</code></pre>
  </TorqCard>
</template>

