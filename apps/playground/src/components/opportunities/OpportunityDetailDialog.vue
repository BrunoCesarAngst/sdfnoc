<script setup lang="ts">
import { computed, ref, watch } from "vue";
import type {
  Opportunity,
  OpportunityHistoryEvent,
  OpportunityStageId,
} from "../../types/opportunities";
import {
  TorqDialog,
  TorqIcon,
  TorqBtn,
  TorqInput,
  TorqComboField,
  TorqDateField,
  TorqTabs,
} from "@torq/ds";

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
  update: [opportunityId: string, updates: Partial<Opportunity>];
}>();

const showCommentInput = ref(false);
const commentText = ref("");
const activeTab = ref<string | number>("comments");
const isEditing = ref(false);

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
  (opportunity) => {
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
</script>

<template>
  <TorqDialog
    v-model="isOpen"
    titulo="Detalhes da Oportunidade"
    width="1200px"
    height="90vh"
    :persistent="false"
    :show-actions="false"
    @close="isOpen = false"
  >
    <div
      v-if="opportunity"
      class="-my-4 flex flex-col gap-6 pb-0"
    >
      <!-- Header com Botões de Ação -->
      <div class="border-border flex items-center justify-between border-b pb-4">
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
        <div class="flex items-center gap-2">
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
      </div>

      <!-- Conteúdo Principal -->
      <div class="flex min-h-0 flex-1 gap-6">
        <!-- Coluna Esquerda (60%) - Informações Principais -->
        <div class="min-w-0 flex-[3] overflow-y-auto pr-4">
          <!-- Informações Principais -->
          <div class="space-y-6">
            <!-- Modo Leitura -->
            <template v-if="!isEditing">
              <!-- Seção: Informações Básicas -->
              <div class="bg-bg-secondary border-border rounded-lg border p-4">
                <h3 class="text-fg mb-4 flex items-center gap-2 text-sm font-semibold">
                  <TorqIcon
                    icon="mdi:information"
                    size="18"
                    class="text-primary-600"
                  />
                  Informações Básicas
                </h3>
                <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <label
                      class="text-fg-secondary mb-1 block text-xs font-medium tracking-wide uppercase"
                      >Empresa</label>
                    <p class="text-fg font-medium">{{ opportunity.companyName }}</p>
                  </div>
                  <div>
                    <label
                      class="text-fg-secondary mb-1 block text-xs font-medium tracking-wide uppercase"
                      >Vendedor</label>
                    <p class="text-fg">{{ opportunity.ownerName || opportunity.ownerId }}</p>
                  </div>
                  <div v-if="opportunity.origin">
                    <label
                      class="text-fg-secondary mb-1 block text-xs font-medium tracking-wide uppercase"
                      >Origem</label>
                    <p class="text-fg">{{ opportunity.origin }}</p>
                  </div>
                  <div v-if="opportunity.campaign">
                    <label
                      class="text-fg-secondary mb-1 block text-xs font-medium tracking-wide uppercase"
                      >Campanha</label>
                    <p class="text-fg">{{ opportunity.campaign }}</p>
                  </div>
                  <div v-if="opportunity.city">
                    <label
                      class="text-fg-secondary mb-1 block text-xs font-medium tracking-wide uppercase"
                      >Cidade</label>
                    <p class="text-fg">{{ opportunity.city }}</p>
                  </div>
                </div>
              </div>

              <!-- Seção: Financeiro -->
              <div class="bg-bg-secondary border-border rounded-lg border p-4">
                <h3 class="text-fg mb-4 flex items-center gap-2 text-sm font-semibold">
                  <TorqIcon
                    icon="mdi:currency-usd"
                    size="18"
                    class="text-success-600"
                  />
                  Financeiro
                </h3>
                <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <label
                      class="text-fg-secondary mb-1 block text-xs font-medium tracking-wide uppercase"
                      >Valor</label>
                    <p class="text-success-600 text-lg font-semibold">
                      {{ formatCurrency(opportunity.amount) }}
                    </p>
                  </div>
                  <div>
                    <label
                      class="text-fg-secondary mb-1 block text-xs font-medium tracking-wide uppercase"
                      >Probabilidade</label>
                    <p class="text-fg font-semibold">
                      {{ Math.round(opportunity.probability * 100) }}%
                    </p>
                  </div>
                </div>
              </div>

              <!-- Seção: Acompanhamento -->
              <div class="bg-bg-secondary border-border rounded-lg border p-4">
                <h3 class="text-fg mb-4 flex items-center gap-2 text-sm font-semibold">
                  <TorqIcon
                    icon="mdi:calendar-clock"
                    size="18"
                    class="text-primary-600"
                  />
                  Acompanhamento
                </h3>
                <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <label
                      class="text-fg-secondary mb-1 block text-xs font-medium tracking-wide uppercase"
                      >Próximo Follow-up</label>
                    <p class="text-fg">
                      {{
                        opportunity.nextFollowUp
                          ? formatDate(opportunity.nextFollowUp)
                          : "Não agendado"
                      }}
                    </p>
                  </div>
                  <div>
                    <label
                      class="text-fg-secondary mb-1 block text-xs font-medium tracking-wide uppercase"
                      >Score</label>
                    <div class="flex items-center gap-2">
                      <p class="text-fg font-semibold">{{ opportunity.score }}</p>
                      <div class="bg-bg-tertiary h-2 flex-1 overflow-hidden rounded-full">
                        <div
                          class="h-full rounded-full transition-all"
                          :class="{
                            'bg-danger-600': opportunity.score < 30,
                            'bg-warning-600': opportunity.score >= 30 && opportunity.score < 70,
                            'bg-success-600': opportunity.score >= 70,
                          }"
                          :style="{ width: `${opportunity.score}%` }"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Seção: Metadados -->
              <div class="bg-bg-secondary border-border rounded-lg border p-4">
                <h3 class="text-fg mb-4 flex items-center gap-2 text-sm font-semibold">
                  <TorqIcon
                    icon="mdi:clock-outline"
                    size="18"
                    class="text-fg-tertiary"
                  />
                  Informações do Sistema
                </h3>
                <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <label
                      class="text-fg-secondary mb-1 block text-xs font-medium tracking-wide uppercase"
                      >Criada em</label>
                    <p class="text-fg text-sm">{{ formatDate(opportunity.createdAt) }}</p>
                  </div>
                  <div>
                    <label
                      class="text-fg-secondary mb-1 block text-xs font-medium tracking-wide uppercase"
                      >Atualizada em</label>
                    <p class="text-fg text-sm">{{ formatDate(opportunity.updatedAt) }}</p>
                  </div>
                </div>
              </div>
            </template>

            <!-- Modo Edição -->
            <template v-else>
              <!-- Seção: Informações Básicas -->
              <div class="bg-bg-secondary border-border rounded-lg border p-4">
                <h3 class="text-fg mb-4 flex items-center gap-2 text-sm font-semibold">
                  <TorqIcon
                    icon="mdi:information"
                    size="18"
                    class="text-primary-600"
                  />
                  Informações Básicas
                </h3>
                <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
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
              <div class="bg-bg-secondary border-border rounded-lg border p-4">
                <h3 class="text-fg mb-4 flex items-center gap-2 text-sm font-semibold">
                  <TorqIcon
                    icon="mdi:currency-usd"
                    size="18"
                    class="text-success-600"
                  />
                  Financeiro
                </h3>
                <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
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
                      >Probabilidade</label>
                    <p class="text-fg font-semibold">
                      {{ Math.round(opportunity.probability * 100) }}%
                    </p>
                  </div>
                </div>
              </div>

              <!-- Seção: Acompanhamento -->
              <div class="bg-bg-secondary border-border rounded-lg border p-4">
                <h3 class="text-fg mb-4 flex items-center gap-2 text-sm font-semibold">
                  <TorqIcon
                    icon="mdi:calendar-clock"
                    size="18"
                    class="text-primary-600"
                  />
                  Acompanhamento
                </h3>
                <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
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
                      >Status</label>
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
              <div class="bg-bg-secondary border-border rounded-lg border p-4">
                <h3 class="text-fg mb-4 flex items-center gap-2 text-sm font-semibold">
                  <TorqIcon
                    icon="mdi:clock-outline"
                    size="18"
                    class="text-fg-tertiary"
                  />
                  Informações do Sistema
                </h3>
                <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <label
                      class="text-fg-secondary mb-1 block text-xs font-medium tracking-wide uppercase"
                      >Criada em</label>
                    <p class="text-fg text-sm">{{ formatDate(opportunity.createdAt) }}</p>
                  </div>
                  <div>
                    <label
                      class="text-fg-secondary mb-1 block text-xs font-medium tracking-wide uppercase"
                      >Atualizada em</label>
                    <p class="text-fg text-sm">{{ formatDate(opportunity.updatedAt) }}</p>
                  </div>
                </div>
              </div>
            </template>
          </div>
        </div>

        <!-- Coluna Direita (40%) - Comentários e Histórico em Tabs -->
        <div class="border-border flex min-w-0 flex-[2] flex-col border-l pl-4">
          <!-- Tabs -->
          <TorqTabs
            v-model="activeTab"
            :tabs="[
              {
                id: 'comments',
                label: 'Comentários',
                icon: 'mdi:comment-text-multiple',
                badge: opportunity?.comments?.length || undefined,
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
            class="mb-4"
          />

          <!-- Conteúdo das Tabs -->
          <div class="flex-1 overflow-y-auto">
            <!-- Tab Comentários -->
            <div
              v-show="String(activeTab) === 'comments'"
              class="space-y-4"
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
                class="bg-bg-secondary border-border mb-4 rounded-lg border p-4"
              >
                <textarea
                  v-model="commentText"
                  placeholder="Digite seu comentário..."
                  class="border-border bg-bg text-fg placeholder-fg-tertiary focus:ring-primary-500 w-full resize-none rounded border p-3 focus:border-transparent focus:ring-2 focus:outline-none"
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
                v-if="!opportunity.comments || opportunity.comments.length === 0"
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
                class="space-y-3 pr-2"
              >
                <div
                  v-for="comment in opportunity.comments"
                  :key="comment.id"
                  class="bg-bg-secondary border-border hover:border-primary-300 rounded-lg border p-4 transition-colors"
                >
                  <p class="text-fg mb-3 text-sm leading-relaxed whitespace-pre-wrap">
                    {{ comment.text }}
                  </p>
                  <div
                    class="text-fg-secondary border-border flex items-center gap-2 border-t pt-2 text-xs"
                  >
                    <TorqIcon
                      icon="mdi:account-circle"
                      size="14"
                      class="text-fg-tertiary"
                    />
                    <span class="font-medium">{{ comment.userName || "Usuário" }}</span>
                    <span class="text-fg-tertiary">•</span>
                    <TorqIcon
                      icon="mdi:clock-outline"
                      size="12"
                      class="text-fg-tertiary"
                    />
                    <span>{{ formatDate(comment.createdAt) }}</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Tab Histórico -->
            <div
              v-show="String(activeTab) === 'history'"
              class="pr-2"
            >
              <div
                v-if="sortedHistory.length === 0"
                class="text-fg-secondary py-12 text-center"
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
                class="space-y-4"
              >
                <div
                  v-for="event in sortedHistory"
                  :key="event.id"
                  class="relative pl-10"
                >
                  <div
                    :class="[
                      'absolute top-0 left-0 flex h-8 w-8 items-center justify-center rounded-full shadow-sm',
                      getHistoryColor(event),
                    ]"
                  >
                    <TorqIcon
                      :icon="getHistoryIcon(event)"
                      size="16"
                      class="text-white"
                    />
                  </div>
                  <div class="border-border bg-bg-secondary rounded-r-lg border-l-2 p-3 pb-4 pl-5">
                    <div class="mb-2 flex items-start justify-between">
                      <p class="text-fg text-sm leading-snug font-semibold">
                        {{ event.description }}
                      </p>
                      <span
                        class="text-fg-secondary ml-4 flex items-center gap-1 text-xs whitespace-nowrap"
                      >
                        <TorqIcon
                          icon="mdi:clock-outline"
                          size="12"
                        />
                        {{ formatDate(event.timestamp) }}
                      </span>
                    </div>
                    <div class="text-fg-secondary mb-2 flex items-center gap-2 text-xs">
                      <TorqIcon
                        icon="mdi:account-circle"
                        size="12"
                      />
                      <span>{{ event.userName || event.userId }}</span>
                    </div>
                    <div
                      v-if="event.fromStageId && event.toStageId"
                      class="text-fg-secondary bg-bg-tertiary mt-2 inline-block rounded px-2 py-1 text-xs"
                    >
                      <span class="font-medium">Etapa:</span> {{ event.fromStageId }} →
                      {{ event.toStageId }}
                    </div>
                    <div
                      v-if="event.fieldName"
                      class="text-fg-secondary bg-bg-tertiary mt-2 inline-block rounded px-2 py-1 text-xs"
                    >
                      <span class="font-medium">Campo:</span> {{ event.fieldName }}
                      <span v-if="event.oldValue !== undefined && event.newValue !== undefined">
                        ({{ event.oldValue }} → {{ event.newValue }})
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </TorqDialog>
</template>

<style scoped>
/* Remover padding padrão do TorqDialog e ajustar altura */
:deep([data-testid="torq-dialog-content"]) {
  max-height: calc(90vh - 120px) !important;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  padding: 0 !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
}

:deep([data-testid="torq-dialog-content"] > *) {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding-top: 1.25rem !important;
  padding-left: 1.5rem !important;
  padding-right: 1.5rem !important;
  padding-bottom: 0 !important;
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
</style>
