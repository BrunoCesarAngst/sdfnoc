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
  edit: [opportunity: Opportunity];
  archive: [opportunity: Opportunity];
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

function handleEdit(event: MouseEvent) {
  event.stopPropagation(); // Evitar que o click do card seja acionado
  emit("edit", props.opportunity);
}

function handleArchive(event: MouseEvent) {
  event.stopPropagation(); // Evitar que o click do card seja acionado
  emit("archive", props.opportunity);
}
</script>

<template>
  <div
    class="opportunity-card group bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded p-2.5 mb-2 cursor-pointer hover:shadow-md transition-shadow hover:border-primary-300 dark:hover:border-primary-600"
    data-testid="opportunity-card"
    @click="handleClick"
  >
    <div class="flex items-start justify-between gap-2">
      <div class="flex-1 min-w-0">
        <h4 class="font-semibold text-sm text-fg truncate mb-1">
          {{ opportunity.title }}
        </h4>
        <p class="text-xs text-fg-secondary truncate mb-1.5">
          {{ opportunity.companyName }}
        </p>
        <div class="flex items-center gap-3 text-xs">
          <span class="font-medium text-fg">{{ amountFormatted }}</span>
          <span class="text-fg-secondary">Fup: {{ followUpFormatted }}</span>
        </div>
      </div>
      <div class="shrink-0 ml-2 flex items-center gap-1">
        <button
          type="button"
          class="text-gray-400 dark:text-gray-500 hover:text-primary-600 dark:hover:text-primary-400 transition-colors p-1 opacity-0 group-hover:opacity-100"
          title="Editar oportunidade"
          @click="handleEdit"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
          </svg>
        </button>
        <button
          type="button"
          class="text-gray-400 dark:text-gray-500 hover:text-warning-600 dark:hover:text-warning-400 transition-colors p-1 opacity-0 group-hover:opacity-100"
          title="Arquivar oportunidade"
          @click="handleArchive"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
            <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
            <line x1="12" y1="22.08" x2="12" y2="12" />
          </svg>
        </button>
        <OpportunityStatusDot
          :color="opportunity.statusIndicator.color"
          :size="opportunity.statusIndicator.size"
        />
      </div>
    </div>
  </div>
</template>

