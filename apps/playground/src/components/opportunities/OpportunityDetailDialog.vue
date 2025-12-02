<script setup lang="ts">
import {
  TorqBtn,
  TorqComboField,
  TorqDateField,
  TorqDialog,
  TorqIcon,
  TorqInput,
  TorqTabs,
} from "@torq/ds";
import { computed, ref, watch } from "vue";
import type {
  Opportunity,
  OpportunityHistoryEvent,
  OpportunityStageId,
} from "../../types/opportunities";

defineOptions({
  name: "OpportunityDetailDialog",
});

interface Props {
  modelValue: boolean;
  opportunity: Opportunity | null;
  stages?: Array<{ id: OpportunityStageId; name: string }>;
}

const props = withDefaults(defineProps<Props>(), {
  stages: () => [],
});

const emit = defineEmits<{
  "update:modelValue": [value: boolean];
  edit: [opportunity: Opportunity];
  archive: [opportunity: Opportunity];
  "add-comment": [opportunityId: string, text: string];
  "edit-comment": [opportunityId: string, commentId: string, text: string];
  "delete-comment": [opportunityId: string, commentId: string];
  update: [opportunityId: string, updates: Partial<Opportunity>];
}>();

const showCommentInput = ref(false);
const commentText = ref("");
const activeTab = ref<string | number>("comments");
const isEditing = ref(false);
const editingCommentId = ref<string | null>(null);
const editingCommentText = ref("");
const expandedHistoryEvents = ref<Set<string>>(new Set());

// Formulário de edição
const editForm = ref({
  title: "",
  companyName: "",
  amount: 0,
  stageId: "" as OpportunityStageId,
  ownerName: "",
  nextFollowUp: null as string | null,
  score: 50,
  origin: "",
  campaign: "",
  city: "",
});

// Inicializar formulário quando a oportunidade mudar
watch(
  () => props.opportunity,
  (opportunity: Opportunity | null) => {
    if (opportunity) {
      if (!isEditing.value) {
        editForm.value = {
          title: opportunity.title,
          companyName: opportunity.companyName,
          amount: opportunity.amount,
          stageId: opportunity.stageId,
          ownerName: opportunity.ownerName || "",
          nextFollowUp: opportunity.nextFollowUp,
          score: opportunity.score,
          origin: opportunity.origin || "",
          campaign: opportunity.campaign || "",
          city: opportunity.city || "",
        };
      }
    } else {
      isEditing.value = false;
    }
  },
  { immediate: true },
);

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
    case "note_edited":
      return "mdi:note-edit";
    case "note_deleted":
      return "mdi:note-remove";
    default:
      return "mdi:information";
  }
}

function getHistoryColor(event: OpportunityHistoryEvent): string {
  switch (event.type) {
    case "created":
      return "bg-success-600";
    case "stage_changed":
      return "bg-primary-600";
    case "field_updated":
      return "bg-warning-600";
    case "note_added":
      return "bg-info-600";
    case "note_edited":
      return "bg-warning-600";
    case "note_deleted":
      return "bg-danger-600";
    default:
      return "bg-gray-500";
  }
}

const sortedHistory = computed(() => {
  if (!props.opportunity) return [];
  return [...props.opportunity.history].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
  );
});

function handleEdit() {
  if (props.opportunity) {
    isEditing.value = true;
    // Preencher formulário com dados atuais
    editForm.value = {
      title: props.opportunity.title,
      companyName: props.opportunity.companyName,
      amount: props.opportunity.amount,
      stageId: props.opportunity.stageId,
      ownerName: props.opportunity.ownerName || "",
      nextFollowUp: props.opportunity.nextFollowUp,
      score: props.opportunity.score,
      origin: props.opportunity.origin || "",
      campaign: props.opportunity.campaign || "",
      city: props.opportunity.city || "",
    };
  }
}

function handleSave() {
  if (props.opportunity && editForm.value.title.trim() && editForm.value.companyName.trim()) {
    emit("update", props.opportunity.id, {
      title: editForm.value.title,
      companyName: editForm.value.companyName,
      amount: editForm.value.amount,
      stageId: editForm.value.stageId,
      ownerName: editForm.value.ownerName || undefined,
      nextFollowUp: editForm.value.nextFollowUp,
      score: editForm.value.score,
      origin: editForm.value.origin || undefined,
      campaign: editForm.value.campaign || undefined,
      city: editForm.value.city || undefined,
    });
    isEditing.value = false;
  }
}

function handleCancelEdit() {
  if (props.opportunity) {
    // Restaurar valores originais
    editForm.value = {
      title: props.opportunity.title,
      companyName: props.opportunity.companyName,
      amount: props.opportunity.amount,
      stageId: props.opportunity.stageId,
      ownerName: props.opportunity.ownerName || "",
      nextFollowUp: props.opportunity.nextFollowUp,
      score: props.opportunity.score,
      origin: props.opportunity.origin || "",
      campaign: props.opportunity.campaign || "",
      city: props.opportunity.city || "",
    };
  }
  isEditing.value = false;
}

function handleArchive() {
  if (props.opportunity) {
    emit("archive", props.opportunity);
  }
}

function handleAddComment() {
  if (props.opportunity && commentText.value.trim()) {
    emit("add-comment", props.opportunity.id, commentText.value);
    commentText.value = "";
    showCommentInput.value = false;
  }
}

function handleCancelComment() {
  commentText.value = "";
  showCommentInput.value = false;
}

function handleEditComment(commentId: string, currentText: string) {
  editingCommentId.value = commentId;
  editingCommentText.value = currentText;
}

function handleSaveEditComment() {
  if (props.opportunity && editingCommentId.value && editingCommentText.value.trim()) {
    emit("edit-comment", props.opportunity.id, editingCommentId.value, editingCommentText.value);
    editingCommentId.value = null;
    editingCommentText.value = "";
  }
}

function handleCancelEditComment() {
  editingCommentId.value = null;
  editingCommentText.value = "";
}

function handleDeleteComment(commentId: string) {
  if (props.opportunity) {
    emit("delete-comment", props.opportunity.id, commentId);
  }
}

// Computed para filtrar comentários deletados
const visibleComments = computed(() => {
  if (!props.opportunity || !props.opportunity.comments) return [];
  return props.opportunity.comments.filter((comment) => !comment.deletedAt);
});

// Funções para expandir/colapsar eventos do histórico
function toggleHistoryEvent(eventId: string) {
  if (expandedHistoryEvents.value.has(eventId)) {
    expandedHistoryEvents.value.delete(eventId);
  } else {
    expandedHistoryEvents.value.add(eventId);
  }
}

function isHistoryEventExpanded(eventId: string): boolean {
  return expandedHistoryEvents.value.has(eventId);
}

// Função para verificar se um texto é grande (mais de 150 caracteres)
function isLongText(text: string | undefined): boolean {
  return text ? text.length > 150 : false;
}
</script>

<template>
  <TorqDialog
    v-model="isOpen"
    titulo="Detalhes da Oportunidade"
    width="1200px"
    :persistent="false"
    :show-actions="false"
    @close="isOpen = false"
  >
    <div
      v-if="opportunity"
      class="dialog-content-wrapper"
    >
      <!-- Header -->
      <div class="border-border flex items-center justify-between border-b pb-3">
        <div class="flex items-center gap-3">
          <h2 class="text-fg text-lg font-semibold">{{ opportunity.title }}</h2>
          <div
            :class="[
              'rounded-full px-2 py-1 text-xs font-medium',
              {
                'bg-danger-100 text-danger-700 dark:bg-danger-900 dark:text-danger-300':
                  opportunity.statusIndicator.color === 'red',
                'bg-warning-100 text-warning-700 dark:bg-warning-900 dark:text-warning-300':
                  opportunity.statusIndicator.color === 'yellow',
                'bg-success-100 text-success-700 dark:bg-success-900 dark:text-success-300':
                  opportunity.statusIndicator.color === 'green',
                'bg-primary-100 text-primary-700 dark:bg-primary-900 dark:text-primary-300':
                  opportunity.statusIndicator.color === 'blue',
              },
            ]"
          >
            {{ opportunity.statusIndicator.reason }}
          </div>
        </div>
        <!-- Informações rápidas no header -->
        <div class="text-fg-secondary flex items-center gap-4 text-xs">
          <div class="flex items-center gap-1">
            <TorqIcon
              icon="mdi:currency-usd"
              size="14"
            />
            <span class="font-medium">{{ formatCurrency(opportunity.amount) }}</span>
          </div>
          <div class="flex items-center gap-1">
            <TorqIcon
              icon="mdi:account"
              size="14"
            />
            <span>{{ opportunity.ownerName || opportunity.ownerId }}</span>
          </div>
        </div>
      </div>

      <!-- Conteúdo Principal -->
      <div class="flex min-h-0 flex-1 gap-4 overflow-hidden">
        <!-- Coluna Esquerda (55%) - Informações Principais -->
        <div class="min-w-0 flex-11 overflow-y-auto pr-3">
          <!-- Informações Principais -->
          <div class="space-y-4">
            <!-- Modo Leitura -->
            <template v-if="!isEditing">
              <!-- Seção Consolidada: Informações Principais -->
              <div class="bg-bg-secondary border-border rounded-lg border p-3">
                <h3
                  class="text-fg mb-3 flex items-center gap-2 text-xs font-semibold tracking-wide uppercase"
                >
                  <TorqIcon
                    icon="mdi:information"
                    size="16"
                    class="text-primary-600"
                  />
                  Informações Principais
                </h3>
                <div class="grid grid-cols-2 gap-x-4 gap-y-3">
                  <div>
                    <label
                      class="text-fg-secondary mb-0.5 block text-[10px] font-medium tracking-wider uppercase"
                      >Empresa</label
                    >
                    <p class="text-fg text-sm font-medium">{{ opportunity.companyName }}</p>
                  </div>
                  <div>
                    <label
                      class="text-fg-secondary mb-0.5 block text-[10px] font-medium tracking-wider uppercase"
                      >Vendedor</label
                    >
                    <p class="text-fg text-sm">
                      {{ opportunity.ownerName || opportunity.ownerId }}
                    </p>
                  </div>
                  <div v-if="opportunity.origin">
                    <label
                      class="text-fg-secondary mb-0.5 block text-[10px] font-medium tracking-wider uppercase"
                      >Origem</label
                    >
                    <p class="text-fg text-sm">{{ opportunity.origin }}</p>
                  </div>
                  <div v-if="opportunity.campaign">
                    <label
                      class="text-fg-secondary mb-0.5 block text-[10px] font-medium tracking-wider uppercase"
                      >Campanha</label
                    >
                    <p class="text-fg text-sm">{{ opportunity.campaign }}</p>
                  </div>
                  <div v-if="opportunity.city">
                    <label
                      class="text-fg-secondary mb-0.5 block text-[10px] font-medium tracking-wider uppercase"
                      >Cidade</label
                    >
                    <p class="text-fg text-sm">{{ opportunity.city }}</p>
                  </div>
                </div>
              </div>

              <!-- Seção Consolidada: Financeiro e Acompanhamento -->
              <div class="bg-bg-secondary border-border rounded-lg border p-3">
                <h3
                  class="text-fg mb-3 flex items-center gap-2 text-xs font-semibold tracking-wide uppercase"
                >
                  <TorqIcon
                    icon="mdi:chart-line"
                    size="16"
                    class="text-success-600"
                  />
                  Métricas e Acompanhamento
                </h3>
                <div class="grid grid-cols-2 gap-x-4 gap-y-3">
                  <div>
                    <label
                      class="text-fg-secondary mb-0.5 block text-[10px] font-medium tracking-wider uppercase"
                      >Valor</label
                    >
                    <p class="text-success-600 text-base font-semibold">
                      {{ formatCurrency(opportunity.amount) }}
                    </p>
                  </div>
                  <div>
                    <label
                      class="text-fg-secondary mb-0.5 block text-[10px] font-medium tracking-wider uppercase"
                      >Probabilidade</label
                    >
                    <p class="text-fg text-base font-semibold">
                      {{ Math.round(opportunity.probability * 100) }}%
                    </p>
                  </div>
                  <div>
                    <label
                      class="text-fg-secondary mb-0.5 block text-[10px] font-medium tracking-wider uppercase"
                      >Próximo Follow-up</label
                    >
                    <p class="text-fg text-sm">
                      {{
                        opportunity.nextFollowUp
                          ? formatDate(opportunity.nextFollowUp)
                          : "Não agendado"
                      }}
                    </p>
                  </div>
                  <div>
                    <label
                      class="text-fg-secondary mb-0.5 block text-[10px] font-medium tracking-wider uppercase"
                      >Score</label
                    >
                    <div class="flex items-center gap-2">
                      <p class="text-fg text-sm font-semibold">{{ opportunity.score }}</p>
                      <div class="bg-bg-tertiary h-1.5 flex-1 overflow-hidden rounded-full">
                        <div
                          class="h-full rounded-full transition-all"
                          :class="{
                            'bg-danger-600': opportunity.score < 30,
                            'bg-warning-600': opportunity.score >= 30 && opportunity.score < 70,
                            'bg-success-600': opportunity.score >= 70,
                          }"
                          :data-width="opportunity.score"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Seção Compacta: Metadados -->
              <div class="bg-bg-secondary border-border rounded-lg border p-3">
                <div class="grid grid-cols-2 gap-x-4 gap-y-2">
                  <div>
                    <label
                      class="text-fg-secondary mb-0.5 block text-[10px] font-medium tracking-wider uppercase"
                      >Criada em</label
                    >
                    <p class="text-fg text-xs">{{ formatDate(opportunity.createdAt) }}</p>
                  </div>
                  <div>
                    <label
                      class="text-fg-secondary mb-0.5 block text-[10px] font-medium tracking-wider uppercase"
                      >Atualizada em</label
                    >
                    <p class="text-fg text-xs">{{ formatDate(opportunity.updatedAt) }}</p>
                  </div>
                </div>
              </div>
            </template>

            <!-- Modo Edição -->
            <template v-else>
              <!-- Seção: Informações Básicas -->
              <div class="bg-bg-secondary border-border rounded-lg border p-3">
                <h3
                  class="text-fg mb-3 flex items-center gap-2 text-xs font-semibold tracking-wide uppercase"
                >
                  <TorqIcon
                    icon="mdi:information"
                    size="16"
                    class="text-primary-600"
                  />
                  Informações Básicas
                </h3>
                <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
                  <div>
                    <TorqInput
                      v-model="editForm.title"
                      label="Nome *"
                      placeholder="Digite o nome"
                    />
                  </div>
                  <div>
                    <TorqInput
                      v-model="editForm.companyName"
                      label="Empresa *"
                      placeholder="Digite o nome da empresa"
                    />
                  </div>
                  <div>
                    <TorqComboField
                      v-model="editForm.stageId"
                      label="Etapa"
                      :itens="props.stages.map((s) => ({ value: s.id, label: s.name }))"
                      item-text="label"
                      item-value="value"
                    />
                  </div>
                  <div>
                    <TorqInput
                      v-model="editForm.ownerName"
                      label="Vendedor"
                      placeholder="Nome do vendedor"
                    />
                  </div>
                  <div v-if="opportunity.origin">
                    <TorqInput
                      v-model="editForm.origin"
                      label="Origem"
                      placeholder="Origem da oportunidade"
                    />
                  </div>
                  <div v-if="opportunity.campaign">
                    <TorqInput
                      v-model="editForm.campaign"
                      label="Campanha"
                      placeholder="Campanha"
                    />
                  </div>
                  <div v-if="opportunity.city">
                    <TorqInput
                      v-model="editForm.city"
                      label="Cidade"
                      placeholder="Cidade"
                    />
                  </div>
                </div>
              </div>

              <!-- Seção: Financeiro -->
              <div class="bg-bg-secondary border-border rounded-lg border p-3">
                <h3
                  class="text-fg mb-3 flex items-center gap-2 text-xs font-semibold tracking-wide uppercase"
                >
                  <TorqIcon
                    icon="mdi:currency-usd"
                    size="16"
                    class="text-success-600"
                  />
                  Financeiro
                </h3>
                <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
                  <div>
                    <TorqInput
                      v-model.number="editForm.amount"
                      type="number"
                      label="Valor (R$)"
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <label
                      class="text-fg-secondary mb-1 block text-xs font-medium tracking-wide uppercase"
                      >Probabilidade</label
                    >
                    <p class="text-fg font-semibold">
                      {{ Math.round(opportunity.probability * 100) }}%
                    </p>
                  </div>
                </div>
              </div>

              <!-- Seção: Acompanhamento -->
              <div class="bg-bg-secondary border-border rounded-lg border p-3">
                <h3
                  class="text-fg mb-3 flex items-center gap-2 text-xs font-semibold tracking-wide uppercase"
                >
                  <TorqIcon
                    icon="mdi:calendar-clock"
                    size="16"
                    class="text-primary-600"
                  />
                  Acompanhamento
                </h3>
                <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
                  <div>
                    <TorqDateField
                      v-model="editForm.nextFollowUp"
                      label="Próximo Follow-up"
                      placeholder="dd/mm/aaaa"
                    />
                  </div>
                  <div>
                    <TorqInput
                      v-model.number="editForm.score"
                      type="number"
                      label="Score (0-100)"
                      placeholder="50"
                      :min="0"
                      :max="100"
                    />
                  </div>
                  <div>
                    <label
                      class="text-fg-secondary mb-1 block text-xs font-medium tracking-wide uppercase"
                      >Status</label
                    >
                    <div class="flex items-center gap-2">
                      <div
                        :class="[
                          'h-3 w-3 rounded-full',
                          {
                            'bg-danger-600': opportunity.statusIndicator.color === 'red',
                            'bg-warning-600': opportunity.statusIndicator.color === 'yellow',
                            'bg-success-600': opportunity.statusIndicator.color === 'green',
                            'bg-primary-600': opportunity.statusIndicator.color === 'blue',
                          },
                        ]"
                      />
                      <span class="text-fg">{{ opportunity.statusIndicator.reason }}</span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Seção: Metadados -->
              <div class="bg-bg-secondary border-border rounded-lg border p-3">
                <h3
                  class="text-fg mb-3 flex items-center gap-2 text-xs font-semibold tracking-wide uppercase"
                >
                  <TorqIcon
                    icon="mdi:clock-outline"
                    size="16"
                    class="text-fg-tertiary"
                  />
                  Informações do Sistema
                </h3>
                <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
                  <div>
                    <label
                      class="text-fg-secondary mb-1 block text-xs font-medium tracking-wide uppercase"
                      >Criada em</label
                    >
                    <p class="text-fg text-sm">{{ formatDate(opportunity.createdAt) }}</p>
                  </div>
                  <div>
                    <label
                      class="text-fg-secondary mb-1 block text-xs font-medium tracking-wide uppercase"
                      >Atualizada em</label
                    >
                    <p class="text-fg text-sm">{{ formatDate(opportunity.updatedAt) }}</p>
                  </div>
                </div>
              </div>
            </template>
          </div>
        </div>

        <!-- Coluna Direita (45%) - Comentários e Histórico em Tabs -->
        <div class="border-border flex min-w-0 flex-[9] flex-col border-l pl-3">
          <!-- Tabs -->
          <TorqTabs
            v-model="activeTab"
            :tabs="[
              {
                id: 'comments',
                label: 'Comentários',
                icon: 'mdi:comment-text-multiple',
                badge: visibleComments.length || undefined,
              },
              {
                id: 'history',
                label: 'Histórico',
                icon: 'mdi:history',
              },
            ]"
            variant="tabs"
            :closable="false"
            :show-close-button="false"
            class="mb-3"
          />

          <!-- Conteúdo das Tabs -->
          <div class="flex-1 overflow-y-auto">
            <!-- Tab Comentários -->
            <div
              v-show="String(activeTab) === 'comments'"
              class="space-y-3"
            >
              <div class="flex justify-end">
                <TorqBtn
                  v-if="!showCommentInput"
                  variant="primary"
                  size="sm"
                  @click="showCommentInput = true"
                >
                  <TorqIcon
                    icon="mdi:comment-plus"
                    size="16"
                    class="mr-1"
                  />
                  Adicionar Comentário
                </TorqBtn>
              </div>

              <!-- Campo de adicionar comentário -->
              <div
                v-if="showCommentInput"
                class="bg-bg-secondary border-border mb-3 rounded-lg border p-3"
              >
                <textarea
                  v-model="commentText"
                  placeholder="Digite seu comentário..."
                  class="border-border bg-bg text-fg placeholder-fg-tertiary focus:ring-primary-500 max-h-[400px] min-h-[100px] w-full resize-y overflow-y-auto rounded border p-3 focus:border-transparent focus:ring-2 focus:outline-none"
                  rows="4"
                  @keydown.enter.ctrl="handleAddComment"
                  @keydown.escape="handleCancelComment"
                />
                <div class="mt-3 flex justify-end gap-2">
                  <TorqBtn
                    variant="secondary"
                    size="sm"
                    @click="handleCancelComment"
                  >
                    Cancelar
                  </TorqBtn>
                  <TorqBtn
                    variant="primary"
                    size="sm"
                    :disabled="!commentText.trim()"
                    @click="handleAddComment"
                  >
                    Adicionar
                  </TorqBtn>
                </div>
              </div>

              <!-- Lista de comentários -->
              <div
                v-if="visibleComments.length === 0"
                class="text-fg-secondary py-12 text-center"
              >
                <TorqIcon
                  icon="mdi:comment-outline"
                  size="64"
                  class="text-fg-tertiary mx-auto mb-3 opacity-50"
                />
                <p class="text-sm">Nenhum comentário adicionado</p>
                <p class="text-fg-tertiary mt-1 text-xs">
                  Adicione o primeiro comentário usando o botão acima
                </p>
              </div>
              <div
                v-else
                class="space-y-2 pr-1"
              >
                <div
                  v-for="comment in visibleComments"
                  :key="comment.id"
                  class="group bg-bg-secondary border-border hover:border-primary-300 rounded-lg border p-3 transition-colors"
                >
                  <!-- Modo de edição -->
                  <div v-if="editingCommentId === comment.id">
                    <textarea
                      v-model="editingCommentText"
                      placeholder="Digite seu comentário..."
                      class="border-border bg-bg text-fg placeholder-fg-tertiary focus:ring-primary-500 mb-3 max-h-[400px] min-h-[100px] w-full resize-y overflow-y-auto rounded border p-3 focus:border-transparent focus:ring-2 focus:outline-none"
                      rows="4"
                      @keydown.enter.ctrl="handleSaveEditComment"
                      @keydown.escape="handleCancelEditComment"
                    />
                    <div class="flex justify-end gap-2">
                      <TorqBtn
                        variant="secondary"
                        size="sm"
                        @click="handleCancelEditComment"
                      >
                        Cancelar
                      </TorqBtn>
                      <TorqBtn
                        variant="primary"
                        size="sm"
                        :disabled="!editingCommentText.trim()"
                        @click="handleSaveEditComment"
                      >
                        Salvar
                      </TorqBtn>
                    </div>
                  </div>

                  <!-- Modo de visualização -->
                  <template v-else>
                    <div class="mb-2 flex items-start gap-2">
                      <div class="min-w-0 flex-1">
                        <div
                          class="text-fg max-h-60 overflow-y-auto pr-2 text-sm leading-relaxed break-words whitespace-pre-wrap"
                        >
                          {{ comment.text }}
                        </div>
                      </div>
                      <div class="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          class="text-fg-tertiary hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded p-1.5 opacity-60 transition-all hover:opacity-100"
                          title="Editar comentário"
                          @click="handleEditComment(comment.id, comment.text)"
                        >
                          <TorqIcon
                            icon="mdi:pencil"
                            size="18"
                          />
                        </button>
                        <button
                          type="button"
                          class="text-fg-tertiary hover:text-danger-600 hover:bg-danger-50 dark:hover:bg-danger-900/20 rounded p-1.5 opacity-60 transition-all hover:opacity-100"
                          title="Deletar comentário"
                          @click="handleDeleteComment(comment.id)"
                        >
                          <TorqIcon
                            icon="mdi:delete"
                            size="18"
                          />
                        </button>
                      </div>
                    </div>
                    <div
                      class="text-fg-secondary border-border flex flex-wrap items-center gap-1.5 border-t pt-1.5 text-[10px]"
                    >
                      <div class="flex items-center gap-1">
                        <TorqIcon
                          icon="mdi:account-circle"
                          size="14"
                          class="text-fg-tertiary"
                        />
                        <span class="font-medium">{{ comment.userName || "Usuário" }}</span>
                      </div>
                      <span class="text-fg-tertiary">•</span>
                      <div class="flex items-center gap-1">
                        <TorqIcon
                          icon="mdi:clock-outline"
                          size="12"
                          class="text-fg-tertiary"
                        />
                        <span>{{ formatDate(comment.createdAt) }}</span>
                      </div>
                      <template v-if="comment.editedAt">
                        <span class="text-fg-tertiary">•</span>
                        <div class="flex items-center gap-1">
                          <TorqIcon
                            icon="mdi:pencil"
                            size="12"
                            class="text-fg-tertiary"
                          />
                          <span>Editado em {{ formatDate(comment.editedAt) }}</span>
                          <span
                            v-if="comment.editedByName"
                            class="text-fg-tertiary"
                          >
                            por {{ comment.editedByName }}
                          </span>
                        </div>
                      </template>
                    </div>
                  </template>
                </div>
              </div>
            </div>

            <!-- Tab Histórico -->
            <div
              v-show="String(activeTab) === 'history'"
              class="pr-1"
            >
              <div
                v-if="sortedHistory.length === 0"
                class="text-fg-secondary py-8 text-center"
              >
                <TorqIcon
                  icon="mdi:history"
                  size="64"
                  class="text-fg-tertiary mx-auto mb-3 opacity-50"
                />
                <p class="text-sm">Nenhum evento registrado</p>
                <p class="text-fg-tertiary mt-1 text-xs">
                  O histórico de alterações aparecerá aqui
                </p>
              </div>
              <div
                v-else
                class="space-y-3"
              >
                <div
                  v-for="event in sortedHistory"
                  :key="event.id"
                  class="relative pl-8"
                >
                  <div
                    :class="[
                      'absolute top-0 left-0 flex h-6 w-6 items-center justify-center rounded-full shadow-sm',
                      getHistoryColor(event),
                    ]"
                  >
                    <TorqIcon
                      :icon="getHistoryIcon(event)"
                      size="14"
                      class="text-white"
                    />
                  </div>
                  <div
                    class="border-border bg-bg-secondary rounded-r-lg border-l-2 p-2.5 pb-3 pl-4"
                  >
                    <div class="mb-1.5 flex items-start justify-between gap-2">
                      <p class="text-fg flex-1 text-xs leading-snug font-semibold break-words">
                        {{ event.description }}
                      </p>
                      <span
                        class="text-fg-secondary flex shrink-0 items-center gap-1 text-[10px] whitespace-nowrap"
                      >
                        <TorqIcon
                          icon="mdi:clock-outline"
                          size="10"
                        />
                        {{ formatDate(event.timestamp) }}
                      </span>
                    </div>
                    <div class="text-fg-secondary mb-1.5 flex items-center gap-1.5 text-[10px]">
                      <TorqIcon
                        icon="mdi:account-circle"
                        size="12"
                      />
                      <span>{{ event.userName || event.userId }}</span>
                    </div>

                    <!-- Informações de Etapa -->
                    <div
                      v-if="event.fromStageId && event.toStageId"
                      class="text-fg-secondary bg-bg-tertiary mt-1.5 inline-block rounded px-1.5 py-0.5 text-[10px]"
                    >
                      <span class="font-medium">Etapa:</span> {{ event.fromStageId }} →
                      {{ event.toStageId }}
                    </div>

                    <!-- Informações de Campo -->
                    <div
                      v-if="event.fieldName"
                      class="text-fg-secondary bg-bg-tertiary mt-1.5 inline-block rounded px-1.5 py-0.5 text-[10px] break-words"
                    >
                      <span class="font-medium">Campo:</span> {{ event.fieldName }}
                      <span v-if="event.oldValue !== undefined && event.newValue !== undefined">
                        ({{ event.oldValue }} → {{ event.newValue }})
                      </span>
                    </div>

                    <!-- Informações de Comentário -->
                    <div
                      v-if="event.commentId"
                      class="text-fg-secondary bg-bg-tertiary mt-1.5 rounded px-2 py-1.5 text-[10px]"
                    >
                      <div class="mb-1 flex items-center justify-between">
                        <span class="font-medium">Comentário ID:</span>
                        <span class="text-fg-tertiary font-mono text-[9px]"
                          >{{ event.commentId.substring(0, 8) }}...</span
                        >
                      </div>

                      <!-- Edição de Comentário -->
                      <template
                        v-if="
                          event.type === 'note_edited' && event.commentOldText && event.commentText
                        "
                      >
                        <div class="mt-1.5 space-y-1.5">
                          <!-- Texto Antes -->
                          <div>
                            <div class="mb-0.5 flex items-center justify-between">
                              <span
                                class="text-warning-600 dark:text-warning-400 text-[10px] font-medium"
                                >Texto Antes:</span
                              >
                              <button
                                v-if="isLongText(event.commentOldText)"
                                type="button"
                                class="text-fg-tertiary hover:text-primary-600 flex items-center gap-0.5 text-[9px]"
                                @click="toggleHistoryEvent(event.id + '-old')"
                              >
                                <TorqIcon
                                  :icon="
                                    isHistoryEventExpanded(event.id + '-old')
                                      ? 'mdi:chevron-up'
                                      : 'mdi:chevron-down'
                                  "
                                  size="10"
                                />
                                {{
                                  isHistoryEventExpanded(event.id + "-old")
                                    ? "Ocultar"
                                    : "Ver completo"
                                }}
                              </button>
                            </div>
                            <div
                              :class="[
                                'text-fg bg-bg border-border rounded border p-1.5 text-[10px] leading-relaxed break-words whitespace-pre-wrap',
                                isLongText(event.commentOldText) &&
                                !isHistoryEventExpanded(event.id + '-old')
                                  ? 'max-h-16 overflow-hidden'
                                  : 'max-h-80 overflow-y-auto',
                              ]"
                            >
                              {{ event.commentOldText }}
                            </div>
                          </div>

                          <!-- Texto Depois -->
                          <div>
                            <div class="mb-0.5 flex items-center justify-between">
                              <span
                                class="text-success-600 dark:text-success-400 text-[10px] font-medium"
                                >Texto Depois:</span
                              >
                              <button
                                v-if="isLongText(event.commentText)"
                                type="button"
                                class="text-fg-tertiary hover:text-primary-600 flex items-center gap-0.5 text-[9px]"
                                @click="toggleHistoryEvent(event.id + '-new')"
                              >
                                <TorqIcon
                                  :icon="
                                    isHistoryEventExpanded(event.id + '-new')
                                      ? 'mdi:chevron-up'
                                      : 'mdi:chevron-down'
                                  "
                                  size="10"
                                />
                                {{
                                  isHistoryEventExpanded(event.id + "-new")
                                    ? "Ocultar"
                                    : "Ver completo"
                                }}
                              </button>
                            </div>
                            <div
                              :class="[
                                'text-fg bg-bg border-border rounded border p-1.5 text-[10px] leading-relaxed break-words whitespace-pre-wrap',
                                isLongText(event.commentText) &&
                                !isHistoryEventExpanded(event.id + '-new')
                                  ? 'max-h-16 overflow-hidden'
                                  : 'max-h-80 overflow-y-auto',
                              ]"
                            >
                              {{ event.commentText }}
                            </div>
                          </div>
                        </div>
                      </template>

                      <!-- Adição ou Deleção de Comentário -->
                      <template v-else-if="event.commentText">
                        <div class="mt-1.5">
                          <div class="mb-0.5 flex items-center justify-between">
                            <span class="text-[10px] font-medium">Texto do Comentário:</span>
                            <button
                              v-if="isLongText(event.commentText)"
                              type="button"
                              class="text-fg-tertiary hover:text-primary-600 flex items-center gap-0.5 text-[9px]"
                              @click="toggleHistoryEvent(event.id + '-text')"
                            >
                              <TorqIcon
                                :icon="
                                  isHistoryEventExpanded(event.id + '-text')
                                    ? 'mdi:chevron-up'
                                    : 'mdi:chevron-down'
                                "
                                size="10"
                              />
                              {{
                                isHistoryEventExpanded(event.id + "-text")
                                  ? "Ocultar"
                                  : "Ver completo"
                              }}
                            </button>
                          </div>
                          <div
                            :class="[
                              'text-fg bg-bg border-border rounded border p-1.5 text-[10px] leading-relaxed break-words whitespace-pre-wrap',
                              isLongText(event.commentText) &&
                              !isHistoryEventExpanded(event.id + '-text')
                                ? 'max-h-16 overflow-hidden'
                                : 'max-h-80 overflow-y-auto',
                            ]"
                          >
                            {{ event.commentText }}
                          </div>
                        </div>
                      </template>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Footer com Botões de Ação -->
    <template #footer>
      <div class="flex items-center justify-end gap-2 py-2">
        <template v-if="!isEditing">
          <TorqBtn
            variant="secondary"
            size="sm"
            @click="isOpen = false"
          >
            <TorqIcon
              icon="mdi:close"
              size="16"
              class="mr-1"
            />
            Fechar
          </TorqBtn>
          <TorqBtn
            variant="primary"
            size="sm"
            @click="handleEdit"
          >
            <TorqIcon
              icon="mdi:pencil"
              size="16"
              class="mr-1"
            />
            Editar
          </TorqBtn>
          <TorqBtn
            variant="warning"
            size="sm"
            @click="handleArchive"
          >
            <TorqIcon
              icon="mdi:archive"
              size="16"
              class="mr-1"
            />
            Arquivar
          </TorqBtn>
        </template>
        <template v-else>
          <TorqBtn
            variant="secondary"
            size="sm"
            @click="handleCancelEdit"
          >
            <TorqIcon
              icon="mdi:close"
              size="16"
              class="mr-1"
            />
            Cancelar
          </TorqBtn>
          <TorqBtn
            variant="primary"
            size="sm"
            @click="handleSave"
          >
            <TorqIcon
              icon="mdi:check"
              size="16"
              class="mr-1"
            />
            Salvar
          </TorqBtn>
        </template>
      </div>
    </template>
  </TorqDialog>
</template>

<style scoped>
/* Estrutura limpa do dialog usando flexbox */
:deep([data-testid="torq-dialog"]) {
  display: flex !important;
  flex-direction: column !important;
  max-height: 90vh !important;
  overflow: hidden !important;
}

:deep([data-testid="torq-dialog-content"]) {
  flex: 1 1 auto !important;
  min-height: 0 !important;
  max-height: none !important; /* Remove o max-height: 60dvh inline */
  overflow-y: auto !important;
  overflow-x: hidden !important;
  padding: 1rem 1.5rem !important;
  display: flex !important;
  flex-direction: column !important;
}

/* Footer sem padding extra - seleciona a última div filha (footer) */
:deep([data-testid="torq-dialog"] > div:last-of-type) {
  padding-top: 0.75rem !important;
  padding-bottom: 0.75rem !important;
  flex-shrink: 0 !important;
}

/* Wrapper do conteúdo principal */
.dialog-content-wrapper {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-height: 0;
  gap: 1rem;
  overflow: hidden;
}

/* Garantir que o conteúdo principal ocupe o espaço disponível */
.dialog-content-wrapper > div:nth-child(2) {
  flex: 1 1 auto;
  min-height: 0;
  overflow: hidden;
}

/* Remover espaçamento extra do grid */
.grid {
  align-content: start;
}

.grid > *:last-child {
  margin-bottom: 0;
}

/* Garantir que não haja espaço extra no final */
.grid > div:last-child {
  margin-bottom: 0;
  padding-bottom: 0;
}

/* Scrollbar customizado para comentários */
.max-h-60::-webkit-scrollbar {
  width: 6px;
}

.max-h-60::-webkit-scrollbar-track {
  background: transparent;
  border-radius: 3px;
}

.max-h-60::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 3px;
}

.max-h-60::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}

.dark .max-h-60::-webkit-scrollbar-thumb {
  background: #475569;
}

.dark .max-h-60::-webkit-scrollbar-thumb:hover {
  background: #64748b;
}

/* Scrollbar customizado para textareas */
textarea::-webkit-scrollbar {
  width: 8px;
}

textarea::-webkit-scrollbar-track {
  background: transparent;
  border-radius: 4px;
}

textarea::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 4px;
}

textarea::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}

.dark textarea::-webkit-scrollbar-thumb {
  background: #475569;
}

.dark textarea::-webkit-scrollbar-thumb:hover {
  background: #64748b;
}

/* Scrollbar customizado para textos do histórico */
.max-h-96::-webkit-scrollbar {
  width: 6px;
}

.max-h-96::-webkit-scrollbar-track {
  background: transparent;
  border-radius: 3px;
}

.max-h-96::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 3px;
}

.max-h-96::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}

.dark .max-h-96::-webkit-scrollbar-thumb {
  background: #475569;
}

.dark .max-h-96::-webkit-scrollbar-thumb:hover {
  background: #64748b;
}

/* Score bar width based on data-width attribute */
div[data-width] {
  width: calc(var(--score-width, 0) * 1%);
}

div[data-width="0"] {
  width: 0%;
}
div[data-width="1"] {
  width: 1%;
}
div[data-width="2"] {
  width: 2%;
}
div[data-width="3"] {
  width: 3%;
}
div[data-width="4"] {
  width: 4%;
}
div[data-width="5"] {
  width: 5%;
}
div[data-width="6"] {
  width: 6%;
}
div[data-width="7"] {
  width: 7%;
}
div[data-width="8"] {
  width: 8%;
}
div[data-width="9"] {
  width: 9%;
}
div[data-width="10"] {
  width: 10%;
}
div[data-width="20"] {
  width: 20%;
}
div[data-width="30"] {
  width: 30%;
}
div[data-width="40"] {
  width: 40%;
}
div[data-width="50"] {
  width: 50%;
}
div[data-width="60"] {
  width: 60%;
}
div[data-width="70"] {
  width: 70%;
}
div[data-width="80"] {
  width: 80%;
}
div[data-width="90"] {
  width: 90%;
}
div[data-width="100"] {
  width: 100%;
}
</style>
