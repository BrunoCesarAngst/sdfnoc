<script setup lang="ts">
import { ref, watch } from "vue";
import draggable from "vuedraggable";
import type { Opportunity, OpportunityStage, OpportunityStageId } from "../../types/opportunities";
import { TorqBtn } from "@torq/ds";
import OpportunityColumn from "./OpportunityColumn.vue";

defineOptions({
  name: "OpportunityBoard",
});

interface Props {
  stages: OpportunityStage[];
  getOpportunitiesByStage: (stageId: OpportunityStageId) => Opportunity[];
}

const props = defineProps<Props>();

const emit = defineEmits<{
  "card-click": [opportunity: Opportunity];
  "card-edit": [opportunity: Opportunity];
  "card-archive": [opportunity: Opportunity];
  "card-moved": [opportunityId: string, toStageId: OpportunityStageId];
  "add-stage": [];
  "stages-reordered": [stages: OpportunityStage[]];
  "delete-stage": [stageId: OpportunityStageId];
  "card-add-comment": [opportunityId: string, text: string];
}>();

// Lista local de etapas para drag and drop
const localStages = ref<OpportunityStage[]>([...props.stages]);

// Sincronizar quando props mudarem
watch(
  () => props.stages,
  (newStages) => {
    localStages.value = [...newStages];
  },
  { deep: true, immediate: true },
);

function getOpportunitiesForStage(stageId: OpportunityStageId): Opportunity[] {
  return props.getOpportunitiesByStage(stageId);
}

function handleCardClick(opportunity: Opportunity) {
  emit("card-click", opportunity);
}

function handleCardEdit(opportunity: Opportunity) {
  emit("card-edit", opportunity);
}

function handleCardArchive(opportunity: Opportunity) {
  emit("card-archive", opportunity);
}

function handleCardAddComment(opportunityId: string, text: string) {
  emit("card-add-comment", opportunityId, text);
}

function handleCardMoved(opportunityId: string, toStageId: OpportunityStageId) {
  emit("card-moved", opportunityId, toStageId);
}

function handleAddStage() {
  emit("add-stage");
}

function handleDeleteStage(stageId: OpportunityStageId) {
  emit("delete-stage", stageId);
}

function handleStagesDragEnd() {
  // Emitir evento com a nova ordem das etapas
  emit("stages-reordered", [...localStages.value]);
  // Sincronizar de volta com props após um pequeno delay
  setTimeout(() => {
    localStages.value = [...props.stages];
  }, 0);
}
</script>

<template>
  <div class="bg-bg show-horizontal-scroll flex-1 overflow-x-auto overflow-y-auto">
    <div class="flex min-w-max items-start gap-4 p-4">
      <draggable
        v-model="localStages"
        item-key="id"
        :animation="200"
        ghost-class="opacity-50"
        drag-class="cursor-grabbing"
        handle=".column-drag-handle"
        :group="{ name: 'columns', pull: false, put: false }"
        class="flex gap-4"
        @end="handleStagesDragEnd"
      >
        <template #item="{ element: stage }">
          <OpportunityColumn
            :stage="stage"
            :opportunities="getOpportunitiesForStage(stage.id)"
            @card-click="handleCardClick"
            @card-edit="handleCardEdit"
            @card-archive="handleCardArchive"
            @card-moved="handleCardMoved"
            @delete-stage="handleDeleteStage"
            @card-add-comment="handleCardAddComment"
          />
        </template>
      </draggable>

      <!-- Botão Adicionar Etapa (não arrastável, fora do draggable) -->
      <div class="w-80 shrink-0">
        <div
          class="border-border hover:border-primary-500 bg-bg flex min-h-[200px] cursor-pointer items-center justify-center rounded-lg border-2 border-dashed transition-colors"
          @click="handleAddStage"
        >
          <div class="p-4 text-center">
            <TorqBtn
              variant="ghost"
              size="md"
              class="mb-2"
            >
              + Adicionar Etapa
            </TorqBtn>
            <p class="text-fg-secondary text-sm">Clique para criar nova etapa</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Scrollbar horizontal */
.overflow-x-auto::-webkit-scrollbar {
  height: 8px;
}

.overflow-x-auto::-webkit-scrollbar-track {
  background: #f1f5f9;
  border-radius: 4px;
}

.overflow-x-auto::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 4px;
}

.dark .overflow-x-auto::-webkit-scrollbar-track {
  background: #1e293b;
}

.dark .overflow-x-auto::-webkit-scrollbar-thumb {
  background: #475569;
}
</style>
