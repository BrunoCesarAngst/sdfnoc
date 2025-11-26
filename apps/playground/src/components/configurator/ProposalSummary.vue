<script setup lang="ts">
import { computed, ref } from "vue";
import type { ProductSchema, ConfigState } from "@/types/configurator";
import { TorqCard, TorqBtn, TorqIcon, logger } from "@torq/ds";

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
    2,
  ),
);

async function copy() {
  try {
    await navigator.clipboard.writeText(pretty.value);
    copied.value = true;
    setTimeout(() => {
      copied.value = false;
    }, 1200);
  } catch (error) {
    logger.error("Erro ao copiar", error instanceof Error ? error : new Error(String(error)));
  }
}
</script>

<template>
  <TorqCard class="p-4">
    <h3 class="mb-3 text-lg font-semibold text-gray-900 dark:text-gray-100">Saída / Proposta</h3>
    <div class="mb-3 flex items-center gap-2">
      <TorqBtn
        variant="primary"
        size="sm"
        @click="copy"
      >
        <TorqIcon
          icon="mdi:content-copy"
          size="16"
        />
        Copiar JSON
      </TorqBtn>
      <span
        v-if="copied"
        class="text-success-600 dark:text-success-400 text-xs"
      >
        Copiado!
      </span>
    </div>
    <pre
      class="max-h-[400px] overflow-auto rounded-lg border border-gray-200 bg-gray-50 p-3 text-xs dark:border-gray-700 dark:bg-gray-800"
    ><code class="text-gray-700 dark:text-gray-300">{{ pretty }}</code></pre>
  </TorqCard>
</template>
