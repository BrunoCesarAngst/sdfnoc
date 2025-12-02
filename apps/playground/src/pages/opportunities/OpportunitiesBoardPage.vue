<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { useOpportunitiesBoard } from "../../composables/useOpportunitiesBoard";
import type { Opportunity, OpportunityStageId, OpportunityStage } from "../../types/opportunities";
import { TorqBtn, TorqDialog, TorqInput, TorqComboField, TorqDateField, TorqIcon } from "@torq/ds";
import OpportunityBoard from "../../components/opportunities/OpportunityBoard.vue";
import OpportunityFilters from "../../components/opportunities/OpportunityFilters.vue";
import OpportunityStatusLegend from "../../components/opportunities/OpportunityStatusLegend.vue";
import OpportunityDetailDialog from "../../components/opportunities/OpportunityDetailDialog.vue";

defineOptions({
  name: "OpportunitiesBoardPage",
});

const {
  stages,
  opportunities,
  filters,
  archivedOpportunities,
  loadMockData,
  createOpportunity,
  updateOpportunity,
  moveOpportunityToStage,
  addStage,
  deleteStage,
  reorderStages,
  archiveOpportunity,
  unarchiveOpportunity,
  deleteArchivedOpportunity,
  getOpportunitiesByStage,
  addComment,
  editComment,
  deleteComment,
} = useOpportunitiesBoard();

// Estado da UI
const showDetailDialog = ref(false);
const selectedOpportunity = ref<Opportunity | null>(null);
const showNewOpportunityDialog = ref(false);
const showEditOpportunityDialog = ref(false);
const showAddStageDialog = ref(false);
const showImportDialog = ref(false);
const showFilters = ref(false);
const showArchivedDialog = ref(false);

// Formulário de nova oportunidade
const newOpportunityForm = ref({
  title: "",
  companyName: "",
  amount: 0,
  stageId: "prospection" as OpportunityStageId,
  ownerId: "vendedor-1",
  ownerName: "Vendedor 1",
  nextFollowUp: null as string | null,
  score: 50,
});

// Formulário de edição de oportunidade
const editOpportunityForm = ref({
  id: "",
  title: "",
  companyName: "",
  amount: 0,
  stageId: "prospection" as OpportunityStageId,
  ownerId: "",
  ownerName: "",
  nextFollowUp: null as string | null,
  score: 50,
  origin: "",
  campaign: "",
  city: "",
});

// Formulário de nova etapa
const newStageForm = ref({
  name: "",
});

// Computed para vendedores únicos
const uniqueOwners = computed(() => {
  const ownersMap = new Map<string, string>();
  opportunities.value.forEach((opp: Opportunity) => {
    if (opp.ownerId && opp.ownerName) {
      ownersMap.set(opp.ownerId, opp.ownerName);
    }
  });
  return Array.from(ownersMap.entries()).map(([id, name]) => ({ id, name }));
});

// Computed para origens únicas
const uniqueOrigins = computed(() => {
  const origins = new Set<string>();
  opportunities.value.forEach((opp: Opportunity) => {
    if (opp.origin) origins.add(opp.origin);
  });
  return Array.from(origins).sort();
});

// Computed para campanhas únicas
const uniqueCampaigns = computed(() => {
  const campaigns = new Set<string>();
  opportunities.value.forEach((opp: Opportunity) => {
    if (opp.campaign) campaigns.add(opp.campaign);
  });
  return Array.from(campaigns).sort();
});

// Computed para cidades únicas
const uniqueCities = computed(() => {
  const cities = new Set<string>();
  opportunities.value.forEach((opp: Opportunity) => {
    if (opp.city) cities.add(opp.city);
  });
  return Array.from(cities).sort();
});

// Computed para converter stageId (string) em objeto para TorqComboField
const newOpportunityStage = computed({
  get: () => {
    const stageId = newOpportunityForm.value.stageId;
    const stage = stages.value.find((s: OpportunityStage) => s.id === stageId);
    return stage ? { value: stage.id, label: stage.name } : null;
  },
  set: (value: { value: OpportunityStageId; label: string } | null) => {
    if (value) {
      newOpportunityForm.value.stageId = value.value;
    }
  },
});

const editOpportunityStage = computed({
  get: () => {
    const stageId = editOpportunityForm.value.stageId;
    const stage = stages.value.find((s: OpportunityStage) => s.id === stageId);
    return stage ? { value: stage.id, label: stage.name } : null;
  },
  set: (value: { value: OpportunityStageId; label: string } | null) => {
    if (value) {
      editOpportunityForm.value.stageId = value.value;
    }
  },
});

// Carregar dados ao montar
onMounted(() => {
  loadMockData();
});

// Handlers
function handleCardClick(opportunity: Opportunity) {
  selectedOpportunity.value = opportunity;
  showDetailDialog.value = true;
}

function handleCardEdit(opportunity: Opportunity) {
  // Preencher formulário de edição com dados da oportunidade
  editOpportunityForm.value = {
    id: opportunity.id,
    title: opportunity.title,
    companyName: opportunity.companyName,
    amount: opportunity.amount,
    stageId: opportunity.stageId,
    ownerId: opportunity.ownerId,
    ownerName: opportunity.ownerName || "",
    nextFollowUp: opportunity.nextFollowUp,
    score: opportunity.score,
    origin: opportunity.origin || "",
    campaign: opportunity.campaign || "",
    city: opportunity.city || "",
  };
  showEditOpportunityDialog.value = true;
}

function handleCardMoved(opportunityId: string, toStageId: OpportunityStageId) {
  moveOpportunityToStage(opportunityId, toStageId);
}

function handleAddStageClick() {
  showAddStageDialog.value = true;
}

function handleCreateStage() {
  if (newStageForm.value.name.trim()) {
    addStage(newStageForm.value.name);
    newStageForm.value.name = "";
    showAddStageDialog.value = false;
  }
}

function handleCreateOpportunity() {
  if (newOpportunityForm.value.title.trim() && newOpportunityForm.value.companyName.trim()) {
    createOpportunity({
      title: newOpportunityForm.value.title,
      companyName: newOpportunityForm.value.companyName,
      amount: newOpportunityForm.value.amount,
      stageId: newOpportunityForm.value.stageId,
      ownerId: newOpportunityForm.value.ownerId,
      ownerName: newOpportunityForm.value.ownerName,
      nextFollowUp: newOpportunityForm.value.nextFollowUp,
      score: newOpportunityForm.value.score,
    });
    // Reset form
    newOpportunityForm.value = {
      title: "",
      companyName: "",
      amount: 0,
      stageId: "prospection" as OpportunityStageId,
      ownerId: "vendedor-1",
      ownerName: "Vendedor 1",
      nextFollowUp: null,
      score: 50,
    };
    showNewOpportunityDialog.value = false;
  }
}

function handleUpdateOpportunity() {
  if (editOpportunityForm.value.title.trim() && editOpportunityForm.value.companyName.trim()) {
    updateOpportunity(editOpportunityForm.value.id, {
      title: editOpportunityForm.value.title,
      companyName: editOpportunityForm.value.companyName,
      amount: editOpportunityForm.value.amount,
      stageId: editOpportunityForm.value.stageId,
      ownerId: editOpportunityForm.value.ownerId,
      ownerName: editOpportunityForm.value.ownerName,
      nextFollowUp: editOpportunityForm.value.nextFollowUp,
      score: editOpportunityForm.value.score,
      origin: editOpportunityForm.value.origin || undefined,
      campaign: editOpportunityForm.value.campaign || undefined,
      city: editOpportunityForm.value.city || undefined,
    });
    showEditOpportunityDialog.value = false;
  }
}

function handleImport() {
  // Simular importação
  alert("Funcionalidade de importação será implementada no futuro");
  showImportDialog.value = false;
}

function handleFilter() {
  // Filtros são aplicados automaticamente via computed filteredOpportunities
}

function handleStagesReordered(newStages: OpportunityStage[]) {
  reorderStages(newStages);
}

function handleDeleteStage(stageId: OpportunityStageId) {
  const stage = stages.value.find((s: OpportunityStage) => s.id === stageId);
  if (!stage) return;

  // Confirmar antes de deletar
  if (
    confirm(
      `Tem certeza que deseja deletar a etapa "${stage.name}"?\n\nTodas as oportunidades nesta etapa serão movidas para a última etapa do histórico.`,
    )
  ) {
    const success = deleteStage(stageId);
    if (!success) {
      alert("Não é possível deletar etapas padrão do sistema.");
    }
  }
}

function handleCardArchive(opportunity: Opportunity) {
  if (
    confirm(
      `Tem certeza que deseja arquivar a oportunidade "${opportunity.title}"?\n\nEla será movida para o arquivo e poderá ser recuperada depois.`,
    )
  ) {
    archiveOpportunity(opportunity.id);
  }
}

function handleUnarchiveOpportunity(opportunityId: string) {
  unarchiveOpportunity(opportunityId);
}

function handleDeleteArchivedOpportunity(opportunityId: string) {
  const opportunity = archivedOpportunities.value.find(
    (opp: Opportunity) => opp.id === opportunityId,
  );
  if (!opportunity) return;

  if (
    confirm(
      `Tem certeza que deseja deletar permanentemente a oportunidade "${opportunity.title}"?\n\nEsta ação não pode ser desfeita.`,
    )
  ) {
    const success = deleteArchivedOpportunity(opportunityId);
    if (!success) {
      alert("Apenas oportunidades arquivadas podem ser deletadas permanentemente.");
    }
  }
}

function handleCardAddComment(opportunityId: string, text: string) {
  addComment(opportunityId, text);
}

function handleCardEditComment(opportunityId: string, commentId: string, text: string) {
  editComment(opportunityId, commentId, text);
}

function handleCardDeleteComment(opportunityId: string, commentId: string) {
  if (confirm("Tem certeza que deseja deletar este comentário?")) {
    deleteComment(opportunityId, commentId);
  }
}

function handleUpdateOpportunityInline(opportunityId: string, updates: Partial<Opportunity>) {
  updateOpportunity(opportunityId, updates);
}
</script>

<template>
  <div class="flex h-full flex-col bg-gray-50 dark:bg-gray-900">
    <!-- Header -->
    <div
      class="shrink-0 border-b border-gray-200 bg-white px-4 py-3 dark:border-gray-700 dark:bg-gray-800"
    >
      <div class="flex items-center justify-between gap-4">
        <h1 class="text-fg text-2xl font-bold">OPORTUNIDADES DE NEGÓCIO</h1>
        <div class="flex items-center gap-2">
          <TorqBtn
            variant="success"
            size="sm"
            @click="showNewOpportunityDialog = true"
          >
            Nova Oportunidade
          </TorqBtn>
          <TorqBtn
            variant="success"
            size="sm"
            @click="showImportDialog = true"
          >
            Importar Oportunidades
          </TorqBtn>
          <TorqBtn
            variant="secondary"
            size="sm"
            @click="showArchivedDialog = true"
          >
            <TorqIcon
              icon="mdi:archive"
              size="18"
              class="mr-1"
            />
            Arquivados
            <span
              v-if="archivedOpportunities.length > 0"
              class="bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 ml-1 rounded-full px-1.5 py-0.5 text-xs"
            >
              {{ archivedOpportunities.length }}
            </span>
          </TorqBtn>
        </div>
      </div>
    </div>

    <!-- Barra de Filtros e Legenda -->
    <div
      class="shrink-0 border-b border-gray-200 bg-white px-4 py-2 dark:border-gray-700 dark:bg-gray-800"
    >
      <div class="flex items-center justify-between gap-4">
        <!-- Legenda de Status -->
        <div class="flex-1">
          <OpportunityStatusLegend />
        </div>

        <!-- Botão de Filtros -->
        <div class="shrink-0">
          <TorqBtn
            variant="primary"
            size="sm"
            @click="showFilters = !showFilters"
          >
            <TorqIcon
              :icon="showFilters ? 'mdi:filter-remove' : 'mdi:filter'"
              size="18"
              class="mr-1"
            />
            {{ showFilters ? "Ocultar" : "Filtros" }}
          </TorqBtn>
        </div>
      </div>

      <!-- Painel de Filtros (colapsável) -->
      <div
        v-if="showFilters"
        class="mt-3 border-t border-gray-200 pt-3 dark:border-gray-700"
      >
        <OpportunityFilters
          v-model="filters"
          :stages="stages"
          :owners="uniqueOwners"
          :origins="uniqueOrigins"
          :campaigns="uniqueCampaigns"
          :cities="uniqueCities"
          @filter="handleFilter"
        />
      </div>
    </div>

    <!-- Board (Destaque Principal) -->
    <div class="min-h-0 flex-1 overflow-hidden">
      <OpportunityBoard
        :stages="stages"
        :get-opportunities-by-stage="getOpportunitiesByStage"
        @card-click="handleCardClick"
        @card-edit="handleCardEdit"
        @card-archive="handleCardArchive"
        @card-moved="handleCardMoved"
        @add-stage="handleAddStageClick"
        @stages-reordered="handleStagesReordered"
        @delete-stage="handleDeleteStage"
        @card-add-comment="handleCardAddComment"
      />
    </div>

    <!-- Dialog de Detalhes -->
    <OpportunityDetailDialog
      v-model="showDetailDialog"
      :opportunity="selectedOpportunity"
      :stages="stages.map((s: OpportunityStage) => ({ id: s.id, name: s.name }))"
      @edit="handleCardEdit"
      @archive="handleCardArchive"
      @add-comment="handleCardAddComment"
      @edit-comment="handleCardEditComment"
      @delete-comment="handleCardDeleteComment"
      @update="handleUpdateOpportunityInline"
    />

    <!-- Dialog Nova Oportunidade -->
    <TorqDialog
      v-model="showNewOpportunityDialog"
      titulo="Nova Oportunidade"
      width="600px"
      @close="showNewOpportunityDialog = false"
    >
      <div class="space-y-4">
        <TorqInput
          v-model="newOpportunityForm.title"
          label="Nome *"
          placeholder="Digite o nome"
        />
        <TorqInput
          v-model="newOpportunityForm.companyName"
          label="Empresa *"
          placeholder="Digite o nome da empresa"
        />
        <TorqInput
          v-model.number="newOpportunityForm.amount"
          type="number"
          label="Valor (R$)"
          placeholder="0"
        />
        <TorqComboField
          v-model="newOpportunityStage"
          label="Etapa"
          :itens="
            stages.map((s: { id: OpportunityStageId; name: string }) => ({
              value: s.id,
              label: s.name,
            }))
          "
          item-text="label"
          item-value="value"
        />
        <TorqInput
          v-model="newOpportunityForm.ownerName"
          label="Vendedor"
          placeholder="Nome do vendedor"
        />
        <TorqInput
          v-model.number="newOpportunityForm.score"
          type="number"
          label="Score (0-100)"
          placeholder="50"
          :min="0"
          :max="100"
        />
      </div>
      <template #footer>
        <div class="flex justify-end gap-2">
          <TorqBtn
            variant="secondary"
            @click="showNewOpportunityDialog = false"
          >
            Cancelar
          </TorqBtn>
          <TorqBtn
            variant="primary"
            @click="handleCreateOpportunity"
          >
            Criar
          </TorqBtn>
        </div>
      </template>
    </TorqDialog>

    <!-- Dialog Editar Oportunidade -->
    <TorqDialog
      v-model="showEditOpportunityDialog"
      titulo="Editar Oportunidade"
      width="600px"
      @close="showEditOpportunityDialog = false"
    >
      <div class="space-y-4">
        <TorqInput
          v-model="editOpportunityForm.title"
          label="Nome *"
          placeholder="Digite o nome"
        />
        <TorqInput
          v-model="editOpportunityForm.companyName"
          label="Empresa *"
          placeholder="Digite o nome da empresa"
        />
        <TorqInput
          v-model.number="editOpportunityForm.amount"
          type="number"
          label="Valor (R$)"
          placeholder="0"
        />
        <TorqComboField
          v-model="editOpportunityStage"
          label="Etapa"
          :itens="
            stages.map((s: { id: OpportunityStageId; name: string }) => ({
              value: s.id,
              label: s.name,
            }))
          "
          item-text="label"
          item-value="value"
        />
        <TorqInput
          v-model="editOpportunityForm.ownerName"
          label="Vendedor"
          placeholder="Nome do vendedor"
        />
        <TorqInput
          v-model.number="editOpportunityForm.score"
          type="number"
          label="Score (0-100)"
          placeholder="50"
          :min="0"
          :max="100"
        />
        <TorqDateField
          v-model="editOpportunityForm.nextFollowUp"
          label="Próximo Follow-up"
          placeholder="dd/mm/aaaa"
        />
        <TorqInput
          v-model="editOpportunityForm.origin"
          label="Origem"
          placeholder="Origem da oportunidade"
        />
        <TorqInput
          v-model="editOpportunityForm.campaign"
          label="Campanha"
          placeholder="Campanha"
        />
        <TorqInput
          v-model="editOpportunityForm.city"
          label="Cidade"
          placeholder="Cidade"
        />
      </div>
      <template #footer>
        <div class="flex justify-end gap-2">
          <TorqBtn
            variant="secondary"
            @click="showEditOpportunityDialog = false"
          >
            Cancelar
          </TorqBtn>
          <TorqBtn
            variant="primary"
            @click="handleUpdateOpportunity"
          >
            Salvar
          </TorqBtn>
        </div>
      </template>
    </TorqDialog>

    <!-- Dialog Adicionar Etapa -->
    <TorqDialog
      v-model="showAddStageDialog"
      titulo="Adicionar Nova Etapa"
      width="500px"
      @close="showAddStageDialog = false"
    >
      <div class="space-y-4">
        <TorqInput
          v-model="newStageForm.name"
          label="Nome da Etapa *"
          placeholder="Digite o nome da etapa"
        />
      </div>
      <template #footer>
        <div class="flex justify-end gap-2">
          <TorqBtn
            variant="secondary"
            @click="showAddStageDialog = false"
          >
            Cancelar
          </TorqBtn>
          <TorqBtn
            variant="primary"
            @click="handleCreateStage"
          >
            Adicionar
          </TorqBtn>
        </div>
      </template>
    </TorqDialog>

    <!-- Dialog Importar -->
    <TorqDialog
      v-model="showImportDialog"
      titulo="Importar Oportunidades"
      width="500px"
      @close="showImportDialog = false"
    >
      <div class="space-y-4">
        <p class="text-fg-secondary">
          Funcionalidade de importação será implementada no futuro. Por enquanto, use o botão "Nova
          Oportunidade" para adicionar oportunidades manualmente.
        </p>
      </div>
      <template #footer>
        <div class="flex justify-end">
          <TorqBtn
            variant="primary"
            @click="handleImport"
          >
            OK
          </TorqBtn>
        </div>
      </template>
    </TorqDialog>

    <!-- Dialog Oportunidades Arquivadas -->
    <TorqDialog
      v-model="showArchivedDialog"
      titulo="Oportunidades Arquivadas"
      width="900px"
      @close="showArchivedDialog = false"
    >
      <div class="space-y-4">
        <div
          v-if="archivedOpportunities.length === 0"
          class="py-8 text-center"
        >
          <TorqIcon
            icon="mdi:archive-outline"
            size="48"
            class="mx-auto mb-4 text-gray-400"
          />
          <p class="text-fg-secondary">Nenhuma oportunidade arquivada</p>
        </div>

        <div
          v-else
          class="max-h-[60vh] space-y-2 overflow-y-auto"
        >
          <div
            v-for="opportunity in archivedOpportunities"
            :key="opportunity.id"
            class="flex items-center justify-between rounded-lg border border-gray-200 p-3 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800"
          >
            <div class="min-w-0 flex-1">
              <h4 class="text-fg mb-1 text-sm font-semibold">{{ opportunity.title }}</h4>
              <p class="text-fg-secondary mb-1 truncate text-xs">{{ opportunity.companyName }}</p>
              <div class="text-fg-secondary flex items-center gap-4 text-xs">
                <span
                  >Etapa:
                  {{
                    stages.find((s: OpportunityStage) => s.id === opportunity.stageId)?.name ||
                    opportunity.stageId
                  }}</span
                >
                <span
                  >Arquivado em:
                  {{
                    opportunity.archivedAt
                      ? new Date(opportunity.archivedAt).toLocaleDateString("pt-BR")
                      : "---"
                  }}</span
                >
              </div>
            </div>
            <div class="ml-4 flex shrink-0 items-center gap-2">
              <TorqBtn
                variant="primary"
                size="sm"
                @click="handleUnarchiveOpportunity(opportunity.id)"
              >
                <TorqIcon
                  icon="mdi:archive-arrow-up"
                  size="16"
                  class="mr-1"
                />
                Recuperar
              </TorqBtn>
              <TorqBtn
                variant="danger"
                size="sm"
                @click="handleDeleteArchivedOpportunity(opportunity.id)"
              >
                <TorqIcon
                  icon="mdi:delete"
                  size="16"
                  class="mr-1"
                />
                Deletar
              </TorqBtn>
            </div>
          </div>
        </div>
      </div>
      <template #footer>
        <div class="flex justify-end">
          <TorqBtn
            variant="secondary"
            @click="showArchivedDialog = false"
          >
            Fechar
          </TorqBtn>
        </div>
      </template>
    </TorqDialog>
  </div>
</template>

<style scoped>
/* Garantir que a página ocupe 100% da altura */
:deep(.torq-section) {
  flex-shrink: 0;
}
</style>
