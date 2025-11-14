<script setup lang="ts">
import { computed } from "vue";
import type { Opportunity, OpportunityHistoryEvent } from "../../types/opportunities";
import { TorqDialog, TorqTimelineItem, TorqIcon } from "@torq/ds";

defineOptions({
  name: "OpportunityDetailDialog",
});

interface Props {
  modelValue: boolean;
  opportunity: Opportunity | null;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  "update:modelValue": [value: boolean];
}>();

const isOpen = computed({
  get: () => props.modelValue,
  set: (value) => emit("update:modelValue", value),
});

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatDateShort(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

function getHistoryIcon(event: OpportunityHistoryEvent): string {
  switch (event.type) {
    case "created":
      return "mdi:plus-circle";
    case "stage_changed":
      return "mdi:arrow-right";
    case "field_updated":
      return "mdi:pencil";
    case "note_added":
      return "mdi:note";
    default:
      return "mdi:information";
  }
}

function getHistoryColor(event: OpportunityHistoryEvent): string {
  switch (event.type) {
    case "created":
      return "bg-green-500";
    case "stage_changed":
      return "bg-blue-500";
    case "field_updated":
      return "bg-yellow-500";
    case "note_added":
      return "bg-purple-500";
    default:
      return "bg-gray-500";
  }
}

const sortedHistory = computed(() => {
  if (!props.opportunity) return [];
  return [...props.opportunity.history].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );
});
</script>

<template>
  <TorqDialog
    v-model="isOpen"
    titulo="Detalhes da Oportunidade"
    width="800px"
    height="90vh"
    :persistent="false"
    @close="isOpen = false"
  >
    <div v-if="opportunity" class="space-y-6">
      <!-- Informações Principais -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label class="text-sm font-semibold text-fg-secondary">Nome</label>
          <p class="text-fg">{{ opportunity.title }}</p>
        </div>
        <div>
          <label class="text-sm font-semibold text-fg-secondary">Empresa</label>
          <p class="text-fg">{{ opportunity.companyName }}</p>
        </div>
        <div>
          <label class="text-sm font-semibold text-fg-secondary">Valor</label>
          <p class="text-fg font-semibold">{{ formatCurrency(opportunity.amount) }}</p>
        </div>
        <div>
          <label class="text-sm font-semibold text-fg-secondary">Próximo Follow-up</label>
          <p class="text-fg">
            {{ opportunity.nextFollowUp ? formatDate(opportunity.nextFollowUp) : "Não agendado" }}
          </p>
        </div>
        <div>
          <label class="text-sm font-semibold text-fg-secondary">Vendedor</label>
          <p class="text-fg">{{ opportunity.ownerName || opportunity.ownerId }}</p>
        </div>
        <div>
          <label class="text-sm font-semibold text-fg-secondary">Probabilidade</label>
          <p class="text-fg">{{ Math.round(opportunity.probability * 100) }}%</p>
        </div>
        <div>
          <label class="text-sm font-semibold text-fg-secondary">Score</label>
          <p class="text-fg">{{ opportunity.score }}</p>
        </div>
        <div>
          <label class="text-sm font-semibold text-fg-secondary">Status</label>
          <div class="flex items-center gap-2">
            <div
              :class="[
                'w-3 h-3 rounded-full',
                {
                  'bg-red-500': opportunity.statusIndicator.color === 'red',
                  'bg-yellow-500': opportunity.statusIndicator.color === 'yellow',
                  'bg-green-500': opportunity.statusIndicator.color === 'green',
                  'bg-blue-500': opportunity.statusIndicator.color === 'blue',
                },
              ]"
            />
            <span class="text-fg">{{ opportunity.statusIndicator.reason }}</span>
          </div>
        </div>
        <div v-if="opportunity.origin">
          <label class="text-sm font-semibold text-fg-secondary">Origem</label>
          <p class="text-fg">{{ opportunity.origin }}</p>
        </div>
        <div v-if="opportunity.campaign">
          <label class="text-sm font-semibold text-fg-secondary">Campanha</label>
          <p class="text-fg">{{ opportunity.campaign }}</p>
        </div>
        <div v-if="opportunity.city">
          <label class="text-sm font-semibold text-fg-secondary">Cidade</label>
          <p class="text-fg">{{ opportunity.city }}</p>
        </div>
        <div>
          <label class="text-sm font-semibold text-fg-secondary">Criada em</label>
          <p class="text-fg">{{ formatDate(opportunity.createdAt) }}</p>
        </div>
        <div>
          <label class="text-sm font-semibold text-fg-secondary">Atualizada em</label>
          <p class="text-fg">{{ formatDate(opportunity.updatedAt) }}</p>
        </div>
      </div>

      <!-- Histórico -->
      <div class="border-t border-gray-200 dark:border-gray-700 pt-4">
        <h3 class="text-lg font-semibold mb-4 text-fg flex items-center gap-2">
          <TorqIcon icon="mdi:history" size="20" />
          Histórico
        </h3>
        <div v-if="sortedHistory.length === 0" class="text-center py-8 text-fg-secondary">
          <p>Nenhum evento registrado</p>
        </div>
        <div v-else class="space-y-4">
          <div
            v-for="(event, index) in sortedHistory"
            :key="event.id"
            class="relative pl-8"
          >
            <div
              :class="[
                'absolute left-0 top-0 w-6 h-6 rounded-full flex items-center justify-center',
                getHistoryColor(event),
              ]"
            >
              <TorqIcon :icon="getHistoryIcon(event)" size="14" class="text-white" />
            </div>
            <div class="pb-4 border-l-2 border-gray-200 dark:border-gray-700 pl-4">
              <div class="flex items-start justify-between mb-1">
                <p class="font-semibold text-fg">{{ event.description }}</p>
                <span class="text-xs text-fg-secondary whitespace-nowrap ml-4">
                  {{ formatDate(event.timestamp) }}
                </span>
              </div>
              <p class="text-sm text-fg-secondary">
                Por: {{ event.userName || event.userId }}
              </p>
              <div v-if="event.fromStageId && event.toStageId" class="mt-2 text-xs text-fg-secondary">
                De: {{ event.fromStageId }} → Para: {{ event.toStageId }}
              </div>
              <div v-if="event.fieldName" class="mt-2 text-xs text-fg-secondary">
                Campo: {{ event.fieldName }}
                <span v-if="event.oldValue !== undefined && event.newValue !== undefined">
                  ({{ event.oldValue }} → {{ event.newValue }})
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </TorqDialog>
</template>

