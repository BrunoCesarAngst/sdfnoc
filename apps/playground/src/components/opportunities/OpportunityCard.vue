<script setup lang="ts">
import { computed } from "vue";
import type { Opportunity } from "../../types/opportunities";
import { TorqIcon } from "@torq/ds";
import OpportunityStatusDot from "./OpportunityStatusDot.vue";

defineOptions({
  name: "OpportunityCard",
});

interface Props {
  opportunity: Opportunity;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  click: [opportunity: Opportunity];
}>();

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

function formatDate(dateString: string | null): string {
  if (!dateString) return "---";
  const date = new Date(dateString);
  return date.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "2-digit",
    ...(dateString.includes("T") && {
      hour: "2-digit",
      minute: "2-digit",
    }),
  });
}

const followUpFormatted = computed(() => formatDate(props.opportunity.nextFollowUp));
const amountFormatted = computed(() => formatCurrency(props.opportunity.amount));

// Contar comentários visíveis (não deletados)
const visibleCommentsCount = computed(() => {
  if (!props.opportunity.comments) return 0;
  return props.opportunity.comments.filter((comment) => !comment.deletedAt).length;
});

const hasComments = computed(() => visibleCommentsCount.value > 0);

function handleClick() {
  emit("click", props.opportunity);
}
</script>

<template>
  <div
    class="opportunity-card group bg-bg border-border hover:border-primary-500 mb-2 cursor-pointer rounded border p-2.5 transition-shadow hover:shadow-md"
    data-testid="opportunity-card"
    @click="handleClick"
  >
    <div class="flex items-start justify-between gap-2">
      <div class="min-w-0 flex-1">
        <div class="mb-1 flex items-center gap-2">
          <h4 class="text-fg truncate text-sm font-semibold">
            {{ opportunity.title }}
          </h4>
          <!-- Indicador de comentários -->
          <div
            v-if="hasComments"
            class="text-primary-600 dark:text-primary-400 flex shrink-0 items-center gap-0.5"
            title="Comentários"
          >
            <TorqIcon
              icon="mdi:comment-text"
              size="14"
            />
            <span class="text-fg-secondary text-[10px] font-medium">{{
              visibleCommentsCount
            }}</span>
          </div>
        </div>
        <p class="text-fg-secondary mb-1.5 truncate text-xs">
          {{ opportunity.companyName }}
        </p>
        <div class="flex items-center gap-3 text-xs">
          <span class="text-fg font-medium">{{ amountFormatted }}</span>
          <span class="text-fg-secondary">Fup: {{ followUpFormatted }}</span>
        </div>
      </div>
      <div class="ml-2 shrink-0">
        <OpportunityStatusDot
          :color="opportunity.statusIndicator.color"
          :size="opportunity.statusIndicator.size"
        />
      </div>
    </div>
  </div>
</template>
