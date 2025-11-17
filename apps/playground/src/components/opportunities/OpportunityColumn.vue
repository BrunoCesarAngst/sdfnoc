<script setup lang="ts">
import { computed, ref, watch } from "vue";
import draggable from "vuedraggable";
import type { Opportunity, OpportunityStage, OpportunityStageId } from "../../types/opportunities";
import { TorqCard, TorqDivider } from "@torq/ds";
import OpportunityCard from "./OpportunityCard.vue";

defineOptions({
  name: "OpportunityColumn",
});

interface Props {
  stage: OpportunityStage;
  opportunities: Opportunity[];
}

const props = defineProps<Props>();

const emit = defineEmits<{
  "card-click": [opportunity: Opportunity];
  "card-edit": [opportunity: Opportunity];
  "card-archive": [opportunity: Opportunity];
  "card-moved": [opportunityId: string, toStageId: OpportunityStageId];
  "delete-stage": [stageId: OpportunityStageId];
  "card-add-comment": [opportunityId: string, text: string];
}>();

const localOpportunities = ref<Opportunity[]>([...props.opportunities]);

// Sincronizar quando props mudarem
watch(
  () => props.opportunities,
  (newOpps: Opportunity[]) => {
    localOpportunities.value = [...newOpps];
  },
  { deep: true, immediate: true },
);

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

const expectedRevenueFormatted = computed(() => formatCurrency(props.stage.expectedRevenue));

function handleCardClick(opportunity: Opportunity) {
  emit("card-click", opportunity);
}

// Funções mantidas para uso futuro ou customização via props
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function handleCardEdit(opportunity: Opportunity) {
  emit("card-edit", opportunity);
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function handleCardArchive(opportunity: Opportunity) {
  emit("card-archive", opportunity);
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function handleCardAddComment(opportunityId: string, text: string) {
  emit("card-add-comment", opportunityId, text);
}

function handleDragEnd(event: { item: HTMLElement; to: HTMLElement; from: HTMLElement }) {
  const opportunityId = event.item.dataset.opportunityId;
  const fromStageId = event.from.closest("[data-stage-id]")?.getAttribute("data-stage-id");
  const toStageId = event.to.closest("[data-stage-id]")?.getAttribute("data-stage-id");

  // Só emitir se o card foi movido para uma coluna diferente
  if (opportunityId && fromStageId && toStageId && fromStageId !== toStageId) {
    emit("card-moved", opportunityId, toStageId as OpportunityStageId);
  }

  // Sincronizar de volta com props após um pequeno delay para permitir que o estado seja atualizado
  setTimeout(() => {
    localOpportunities.value = [...props.opportunities];
  }, 0);
}
</script>

<template>
  <div
    :data-stage-id="stage.id"
    class="w-80 shrink-0"
    data-testid="opportunity-column"
  >
    <TorqCard
      padding="sm"
      variant="outlined"
      class="bg-bg flex flex-col"
    >
      <!-- Header da coluna -->
      <div class="mb-3 flex shrink-0 items-start justify-between pb-2">
        <div class="flex-1">
          <h3 class="text-fg mb-1 text-sm font-bold">{{ stage.name }}</h3>
          <div class="text-fg-secondary flex items-center gap-4 text-xs">
            <span>Leads: {{ stage.leadsCount }}</span>
            <span>Previsto: {{ expectedRevenueFormatted }}</span>
          </div>
        </div>
        <div class="flex items-center gap-1">
          <!-- Botão de deletar (apenas para colunas criadas pelo usuário) -->
          <button
            v-if="stage.isUserCreated"
            type="button"
            class="text-fg-tertiary hover:text-danger-600 p-1 transition-colors"
            title="Deletar etapa"
            @click="emit('delete-stage', stage.id)"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M3 6h18" />
              <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
              <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
            </svg>
          </button>
          <div
            class="column-drag-handle text-fg-tertiary hover:text-fg ml-2 cursor-move transition-colors"
            title="Arrastar coluna"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <circle
                cx="9"
                cy="12"
                r="1"
              />
              <circle
                cx="9"
                cy="5"
                r="1"
              />
              <circle
                cx="9"
                cy="19"
                r="1"
              />
              <circle
                cx="15"
                cy="12"
                r="1"
              />
              <circle
                cx="15"
                cy="5"
                r="1"
              />
              <circle
                cx="15"
                cy="19"
                r="1"
              />
            </svg>
          </div>
        </div>
      </div>
      <TorqDivider class="mb-3" />

      <!-- Lista de cards com drag and drop -->
      <div class="flex flex-col">
        <draggable
          :list="localOpportunities"
          :group="{ name: 'opportunities', pull: true, put: true }"
          item-key="id"
          :animation="200"
          ghost-class="opacity-50"
          drag-class="cursor-grabbing"
          handle=".opportunity-card"
          :disabled="false"
          @end="handleDragEnd"
        >
          <template #item="{ element: opportunity }">
            <div
              :data-opportunity-id="opportunity.id"
              class="opportunity-card"
            >
              <OpportunityCard
                :opportunity="opportunity"
                @click="handleCardClick"
              />
            </div>
          </template>
        </draggable>
      </div>
    </TorqCard>
  </div>
</template>

<style scoped>
/* Scrollbar styling */
.overflow-y-auto::-webkit-scrollbar {
  width: 6px;
}

.overflow-y-auto::-webkit-scrollbar-track {
  background: transparent;
}

.overflow-y-auto::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 3px;
}

.dark .overflow-y-auto::-webkit-scrollbar-thumb {
  background: #475569;
}
</style>
