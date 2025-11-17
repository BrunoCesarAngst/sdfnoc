export type OpportunityStageId =
  | "prospection"
  | "research"
  | "contact"
  | "proposal"
  | "negotiation"
  | string; // permitir etapas novas

export type OpportunityStatusColor = "red" | "yellow" | "green" | "blue";

export type OpportunityDotSize = "sm" | "md" | "lg";

export interface OpportunityStatusIndicator {
  color: OpportunityStatusColor;
  size: OpportunityDotSize;
  reason: string; // por que está com essa cor e tamanho
}

export interface OpportunityComment {
  id: string;
  text: string;
  userId: string;
  userName?: string; // nome do usuário (para exibição)
  createdAt: string;
  editedAt?: string; // data da última edição
  deletedAt?: string; // data de exclusão (soft delete)
  originalText?: string; // texto original antes da edição
  editedBy?: string; // ID do usuário que editou
  editedByName?: string; // nome do usuário que editou
  deletedBy?: string; // ID do usuário que deletou
  deletedByName?: string; // nome do usuário que deletou
}

export interface Opportunity {
  id: string;
  title: string; // ex.: nome da pessoa
  companyName: string;
  amount: number;
  currency: "BRL";
  nextFollowUp: string | null; // ISO date
  stageId: OpportunityStageId;
  ownerId: string; // vendedor responsável
  ownerName?: string; // nome do vendedor (para exibição)
  probability: number; // 0 a 1
  score: number; // 0 a 100
  statusIndicator: OpportunityStatusIndicator;
  createdAt: string;
  updatedAt: string;
  history: OpportunityHistoryEvent[];
  comments: OpportunityComment[]; // comentários do card
  origin?: string; // origem da oportunidade
  campaign?: string; // campanha
  city?: string; // cidade
  archived?: boolean; // true se está arquivada
  archivedAt?: string; // data de arquivamento (ISO date)
}

export interface OpportunityStage {
  id: OpportunityStageId;
  name: string; // ex.: "Prospecção"
  order: number;
  expectedRevenue: number;
  leadsCount: number;
  isUserCreated?: boolean; // true se foi criada pelo usuário, false/undefined se é padrão
}

export type OpportunityHistoryEventType =
  | "created"
  | "stage_changed"
  | "field_updated"
  | "note_added"
  | "note_edited"
  | "note_deleted"
  | "archived"
  | "unarchived"
  | "deleted";

export interface OpportunityHistoryEvent {
  id: string;
  opportunityId: string;
  type: OpportunityHistoryEventType;
  timestamp: string;
  userId: string;
  userName?: string; // nome do usuário (para exibição)
  description: string;
  fromStageId?: OpportunityStageId | null;
  toStageId?: OpportunityStageId | null;
  fieldName?: string;
  oldValue?: unknown;
  newValue?: unknown;
  commentId?: string; // ID do comentário editado/deletado
  commentText?: string; // texto do comentário (para edição: novo texto, para deleção: texto deletado)
  commentOldText?: string; // texto anterior do comentário (apenas para edição)
}

export interface OpportunityFilters {
  stageId?: OpportunityStageId | "all";
  ownerId?: string | "all";
  status?: OpportunityStatusColor | "all";
  origin?: string | "all";
  campaign?: string | "all";
  name?: string;
  city?: string | "all";
  company?: string;
  dateFrom?: string;
  dateTo?: string;
}
