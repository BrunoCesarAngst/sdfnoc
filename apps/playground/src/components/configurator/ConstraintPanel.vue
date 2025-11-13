<script setup lang="ts">
import type { ConfigError } from "@/types/configurator";
import { TorqCard, TorqAlert, TorqIcon } from "@torq/ds";

interface Props {
  errors: ConfigError[];
}

const props = defineProps<Props>();
</script>

<template>
  <TorqCard class="p-4">
    <div class="flex items-center gap-2 mb-3">
      <TorqIcon icon="mdi:alert-circle" size="20" class="text-warning-600" />
      <h3 class="text-lg font-semibold text-gray-900 dark:text-gray-100">
        Restrições
      </h3>
    </div>

    <div v-if="props.errors.length === 0" class="text-gray-500 dark:text-gray-400 text-sm">
      Sem erros.
    </div>

    <div v-else class="space-y-2">
      <TorqAlert
        v-for="(e, i) in props.errors"
        :key="i"
        variant="warning"
        :title="e.msg"
      >
        <template v-if="e.path">
          <span class="text-xs text-gray-600 dark:text-gray-400">
            — {{ e.path }}
          </span>
        </template>
      </TorqAlert>
    </div>
  </TorqCard>
</template>

