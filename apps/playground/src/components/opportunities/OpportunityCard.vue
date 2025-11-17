<script setup lang="ts">
import { computed } from "vue";
import type { Opportunity } from "../../types/opportunities";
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
        <h4 class="text-fg mb-1 truncate text-sm font-semibold">
          {{ opportunity.title }}
        </h4>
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
