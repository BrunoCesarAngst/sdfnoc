import { ref, computed } from "vue";
import type {
  Opportunity,
  OpportunityStage,
  OpportunityStageId,
  OpportunityStatusIndicator,
  OpportunityStatusColor,
  OpportunityDotSize,
  OpportunityHistoryEvent,
  OpportunityHistoryEventType,
  OpportunityFilters,
} from "../types/opportunities";

const CURRENT_USER_ID = "currentUserId";
const CURRENT_USER_NAME = "Usuário Atual";

export function useOpportunitiesBoard() {
  // Estado reativo
  const stages = ref<OpportunityStage[]>([]);
  const opportunities = ref<Opportunity[]>([]);
  const filters = ref<OpportunityFilters>({});

  // Função para calcular o indicador de status (cor e tamanho)
  function calculateStatusIndicator(
    nextFollowUp: string | null,
    amount: number,
    score: number,
  ): OpportunityStatusIndicator {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let color: OpportunityStatusColor;
    let reason: string;

    if (!nextFollowUp) {
      color = "yellow";
      reason = "Sem tarefa agendada";
    } else {
      const followUpDate = new Date(nextFollowUp);
      followUpDate.setHours(0, 0, 0, 0);
      const diffTime = followUpDate.getTime() - today.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays < 0) {
        color = "red";
        reason = "Tarefa atrasada";
      } else if (diffDays === 0) {
        color = "green";
        reason = "Agendada para hoje";
      } else {
        color = "blue";
        reason = "Tarefa no futuro";
      }
    }

    // Calcular tamanho baseado em amount e score
    let size: OpportunityDotSize;
    if (amount >= 20000 || score >= 70) {
      size = "lg";
    } else if (amount >= 5000 || score >= 30) {
      size = "md";
    } else {
      size = "sm";
    }

    return { color, size, reason };
  }

  // Calcular métricas de uma etapa
  function calculateStageMetrics(stageId: OpportunityStageId) {
    const stageOpportunities = opportunities.value.filter(
      (opp: Opportunity) => opp.stageId === stageId,
    );
    const leadsCount = stageOpportunities.length;
    const expectedRevenue = stageOpportunities.reduce(
      (sum: number, opp: Opportunity) => sum + opp.amount,
      0,
    );

    return { leadsCount, expectedRevenue };
  }

  // Atualizar métricas de todas as etapas
  function updateStageMetrics() {
    stages.value.forEach((stage: OpportunityStage) => {
      const metrics = calculateStageMetrics(stage.id);
      stage.leadsCount = metrics.leadsCount;
      stage.expectedRevenue = metrics.expectedRevenue;
    });
  }

  // Filtrar oportunidades
  const filteredOpportunities = computed(() => {
    // Primeiro, filtrar apenas oportunidades não arquivadas
    let result = opportunities.value.filter((opp: Opportunity) => !opp.archived);

    // Filtro por etapa
    if (filters.value.stageId && filters.value.stageId !== "all") {
      result = result.filter((opp: Opportunity) => opp.stageId === filters.value.stageId);
    }

    // Filtro por vendedor
    if (filters.value.ownerId && filters.value.ownerId !== "all") {
      result = result.filter((opp) => opp.ownerId === filters.value.ownerId);
    }

    // Filtro por origem
    if (filters.value.origin && filters.value.origin !== "all") {
      result = result.filter((opp) => opp.origin === filters.value.origin);
    }

    // Filtro por campanha
    if (filters.value.campaign && filters.value.campaign !== "all") {
      result = result.filter((opp) => opp.campaign === filters.value.campaign);
    }

    // Filtro por nome
    if (filters.value.name) {
      result = result.filter((opp) =>
        opp.title.toLowerCase().includes(filters.value.name!.toLowerCase()),
      );
    }

    // Filtro por cidade
    if (filters.value.city && filters.value.city !== "all") {
      result = result.filter((opp) => opp.city === filters.value.city);
    }

    // Filtro por empresa (busca parcial)
    if (filters.value.company) {
      result = result.filter((opp) =>
        opp.companyName.toLowerCase().includes(filters.value.company!.toLowerCase()),
      );
    }

    // Filtro por status (cor do indicador)
    if (filters.value.status && filters.value.status !== "all") {
      result = result.filter((opp) => opp.statusIndicator.color === filters.value.status);
    }

    // Filtro por data
    if (filters.value.dateFrom || filters.value.dateTo) {
      result = result.filter((opp) => {
        if (!opp.nextFollowUp) return false;
        const oppDate = new Date(opp.nextFollowUp);
        oppDate.setHours(0, 0, 0, 0);

        if (filters.value.dateFrom) {
          const fromDate = new Date(filters.value.dateFrom);
          fromDate.setHours(0, 0, 0, 0);
          if (oppDate < fromDate) return false;
        }

        if (filters.value.dateTo) {
          const toDate = new Date(filters.value.dateTo);
          toDate.setHours(23, 59, 59, 999);
          if (oppDate > toDate) return false;
        }

        return true;
      });
    }

    return result;
  });

  // Logar evento de histórico
  function logHistoryEvent(
    opportunityId: string,
    type: OpportunityHistoryEventType,
    description: string,
    metadata?: {
      fromStageId?: OpportunityStageId | null;
      toStageId?: OpportunityStageId | null;
      fieldName?: string;
      oldValue?: unknown;
      newValue?: unknown;
      commentId?: string;
      commentText?: string;
      commentOldText?: string;
    },
  ): void {
    const opportunity = opportunities.value.find((opp) => opp.id === opportunityId);
    if (!opportunity) return;

    const event: OpportunityHistoryEvent = {
      id: `event-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      opportunityId,
      type,
      timestamp: new Date().toISOString(),
      userId: CURRENT_USER_ID,
      userName: CURRENT_USER_NAME,
      description,
      ...metadata,
    };

    opportunity.history.unshift(event);
    opportunity.updatedAt = new Date().toISOString();
  }

  // Criar oportunidade
  function createOpportunity(data: {
    title: string;
    companyName: string;
    amount: number;
    stageId: OpportunityStageId;
    ownerId: string;
    ownerName?: string;
    nextFollowUp?: string | null;
    probability?: number;
    score?: number;
    origin?: string;
    campaign?: string;
    city?: string;
  }): Opportunity {
    const now = new Date().toISOString();
    const statusIndicator = calculateStatusIndicator(
      data.nextFollowUp || null,
      data.amount,
      data.score || 50,
    );

    const opportunity: Opportunity = {
      id: `opp-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      title: data.title,
      companyName: data.companyName,
      amount: data.amount,
      currency: "BRL",
      nextFollowUp: data.nextFollowUp || null,
      stageId: data.stageId,
      ownerId: data.ownerId,
      ownerName: data.ownerName,
      probability: data.probability || 0.5,
      score: data.score || 50,
      statusIndicator,
      createdAt: now,
      updatedAt: now,
      history: [],
      comments: [],
      origin: data.origin,
      campaign: data.campaign,
      city: data.city,
    };

    // Logar evento de criação
    logHistoryEvent(opportunity.id, "created", `Oportunidade "${data.title}" criada`);

    opportunities.value.push(opportunity);
    updateStageMetrics();

    return opportunity;
  }

  // Mover oportunidade para outra etapa
  function moveOpportunityToStage(opportunityId: string, toStageId: OpportunityStageId): void {
    const opportunity = opportunities.value.find((opp) => opp.id === opportunityId);
    if (!opportunity) return;

    const fromStageId = opportunity.stageId;
    const fromStage = stages.value.find((s) => s.id === fromStageId);
    const toStage = stages.value.find((s) => s.id === toStageId);

    if (!toStage) return;

    opportunity.stageId = toStageId;
    opportunity.updatedAt = new Date().toISOString();

    // Recalcular status indicator (pode mudar se nextFollowUp mudar)
    opportunity.statusIndicator = calculateStatusIndicator(
      opportunity.nextFollowUp,
      opportunity.amount,
      opportunity.score,
    );

    // Logar evento
    const description = `Oportunidade movida de ${fromStage?.name || fromStageId} para ${toStage.name}`;
    logHistoryEvent(opportunityId, "stage_changed", description, {
      fromStageId,
      toStageId,
    });

    updateStageMetrics();
  }

  // Atualizar oportunidade
  function updateOpportunity(
    opportunityId: string,
    updates: Partial<Omit<Opportunity, "id" | "createdAt" | "history">>,
  ): void {
    const opportunity = opportunities.value.find((opp) => opp.id === opportunityId);
    if (!opportunity) return;

    // Registrar mudanças de campos
    Object.keys(updates).forEach((key) => {
      const fieldName = key as keyof typeof updates;
      const oldValue = opportunity[fieldName];
      const newValue = updates[fieldName];

      if (oldValue !== newValue && fieldName !== "updatedAt") {
        logHistoryEvent(opportunityId, "field_updated", `Campo "${fieldName}" atualizado`, {
          fieldName,
          oldValue,
          newValue,
        });
      }
    });

    // Aplicar atualizações
    Object.assign(opportunity, updates);
    opportunity.updatedAt = new Date().toISOString();

    // Recalcular status indicator se campos relevantes mudaram
    if (
      updates.nextFollowUp !== undefined ||
      updates.amount !== undefined ||
      updates.score !== undefined
    ) {
      opportunity.statusIndicator = calculateStatusIndicator(
        opportunity.nextFollowUp,
        opportunity.amount,
        opportunity.score,
      );
    }

    updateStageMetrics();
  }

  // Adicionar nova etapa
  function addStage(name: string, order?: number): OpportunityStage {
    const maxOrder = stages.value.length > 0 ? Math.max(...stages.value.map((s) => s.order)) : -1;

    const newOrder = order !== undefined ? order : maxOrder + 1;

    const stage: OpportunityStage = {
      id: `stage-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      name,
      order: newOrder,
      expectedRevenue: 0,
      leadsCount: 0,
      isUserCreated: true, // Marcar como criada pelo usuário
    };

    stages.value.push(stage);
    // Ordenar etapas por order
    stages.value.sort((a, b) => a.order - b.order);

    // Registrar no histórico de todas as oportunidades (opcional - pode ser removido se não necessário)
    // Por enquanto, não vamos registrar criação de etapa no histórico de oportunidades

    return stage;
  }

  // Deletar etapa (apenas se foi criada pelo usuário)
  function deleteStage(stageId: OpportunityStageId): boolean {
    const stage = stages.value.find((s) => s.id === stageId);

    // Verificar se a etapa existe e foi criada pelo usuário
    if (!stage || !stage.isUserCreated) {
      return false; // Não pode deletar etapas padrão
    }

    // Encontrar todas as oportunidades nesta etapa
    const opportunitiesInStage = opportunities.value.filter((opp) => opp.stageId === stageId);

    // Para cada oportunidade, encontrar a última etapa do histórico e mover para lá
    opportunitiesInStage.forEach((opp) => {
      // Buscar a última etapa que aparece no histórico (mais recente)
      // Ordenar histórico por timestamp (mais recente primeiro)
      const stageChangedEvents = opp.history
        .filter((event) => event.type === "stage_changed" && event.toStageId)
        .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

      let lastStageId: OpportunityStageId | null = null;

      // Procurar a primeira etapa válida no histórico (que ainda existe e não é a que está sendo deletada)
      for (const event of stageChangedEvents) {
        if (event.toStageId && event.toStageId !== stageId) {
          const targetStage = stages.value.find((s) => s.id === event.toStageId);
          if (targetStage) {
            lastStageId = event.toStageId;
            break;
          }
        }
      }

      // Se não encontrou no histórico, usar a primeira etapa padrão disponível
      if (!lastStageId) {
        const defaultStages = stages.value
          .filter((s) => !s.isUserCreated && s.id !== stageId)
          .sort((a, b) => a.order - b.order);

        if (defaultStages.length > 0) {
          lastStageId = defaultStages[0].id;
        } else {
          // Se não há etapas padrão, usar a primeira etapa disponível (que não seja a que está sendo deletada)
          const availableStages = stages.value
            .filter((s) => s.id !== stageId)
            .sort((a, b) => a.order - b.order);

          if (availableStages.length > 0) {
            lastStageId = availableStages[0].id;
          }
        }
      }

      // Mover a oportunidade para a última etapa do histórico
      if (lastStageId) {
        const fromStageId = opp.stageId;
        // Atualizar diretamente para evitar duplicação de eventos
        opp.stageId = lastStageId;
        opp.updatedAt = new Date().toISOString();

        // Recalcular status indicator (caso necessário)
        opp.statusIndicator = calculateStatusIndicator(opp.nextFollowUp, opp.amount, opp.score);

        // Registrar evento específico de remoção de etapa
        logHistoryEvent(
          opp.id,
          "stage_changed",
          `Etapa "${stage.name}" foi removida. Oportunidade movida automaticamente para "${stages.value.find((s) => s.id === lastStageId)?.name || lastStageId}"`,
          {
            fromStageId: fromStageId,
            toStageId: lastStageId,
          },
        );
      }
    });

    // Remover a etapa (após mover todas as oportunidades)
    const index = stages.value.findIndex((s) => s.id === stageId);
    if (index !== -1) {
      stages.value.splice(index, 1);
    }

    // Atualizar métricas de todas as etapas
    updateStageMetrics();

    return true;
  }

  // Carregar dados mockados
  function loadMockData(): void {
    // Etapas padrão (não criadas pelo usuário)
    stages.value = [
      {
        id: "prospection",
        name: "PROSPECÇÃO",
        order: 0,
        expectedRevenue: 0,
        leadsCount: 0,
        isUserCreated: false,
      },
      {
        id: "research",
        name: "PESQUISA",
        order: 1,
        expectedRevenue: 0,
        leadsCount: 0,
        isUserCreated: false,
      },
      {
        id: "contact",
        name: "CONTATO",
        order: 2,
        expectedRevenue: 0,
        leadsCount: 0,
        isUserCreated: false,
      },
      {
        id: "proposal",
        name: "PROPOSTA",
        order: 3,
        expectedRevenue: 0,
        leadsCount: 0,
        isUserCreated: false,
      },
      {
        id: "negotiation",
        name: "NEGOCIAÇÃO",
        order: 4,
        expectedRevenue: 0,
        leadsCount: 0,
        isUserCreated: false,
      },
    ];

    // Oportunidades baseadas na imagem
    const mockOpportunities: Array<{
      title: string;
      companyName: string;
      amount: number;
      stageId: OpportunityStageId;
      nextFollowUp: string | null;
      ownerName: string;
      score: number;
      origin?: string;
      campaign?: string;
      city?: string;
    }> = [
      // PROSPECÇÃO
      {
        title: "Ana Maria Souza",
        companyName: "Microsul Equipamento de Informática LTDA",
        amount: 1200,
        stageId: "prospection",
        nextFollowUp: new Date(2015, 1, 10).toISOString().split("T")[0],
        ownerName: "Vendedor 1",
        score: 40,
        origin: "Website",
        campaign: "Black Friday 2024",
        city: "São Paulo",
      },
      {
        title: "Cássio Amaral",
        companyName: "Miramax Studio",
        amount: 650,
        stageId: "prospection",
        nextFollowUp: null,
        ownerName: "Vendedor 1",
        score: 25,
        origin: "Indicação",
        campaign: "Natal 2024",
        city: "Rio de Janeiro",
      },
      {
        title: "Fátima Souza",
        companyName: "Snow Brindes",
        amount: 1300,
        stageId: "prospection",
        nextFollowUp: null,
        ownerName: "Vendedor 2",
        score: 35,
        origin: "LinkedIn",
        campaign: "Black Friday 2024",
        city: "Belo Horizonte",
      },
      {
        title: "Andréa Mazutti",
        companyName: "Pecoraro Arquitetura",
        amount: 1100,
        stageId: "prospection",
        nextFollowUp: new Date(2015, 2, 2, 10, 30).toISOString(),
        ownerName: "Vendedor 1",
        score: 45,
        origin: "Email Marketing",
        campaign: "Natal 2024",
        city: "São Paulo",
      },
      // PESQUISA
      {
        title: "Ana Paula",
        companyName: "Track Foods",
        amount: 1000,
        stageId: "research",
        nextFollowUp: new Date(2015, 1, 1).toISOString(),
        ownerName: "Vendedor 2",
        score: 50,
        origin: "Website",
        campaign: "Aniversário 2024",
        city: "Curitiba",
      },
      {
        title: "Marcio Antunes",
        companyName: "Studio Paralelo",
        amount: 800,
        stageId: "research",
        nextFollowUp: new Date(2015, 1, 28, 8, 0).toISOString(),
        ownerName: "Vendedor 1",
        score: 55,
        origin: "Indicação",
        campaign: "Black Friday 2024",
        city: "Porto Alegre",
      },
      {
        title: "Marcos Borges",
        companyName: "Central Cases",
        amount: 1350,
        stageId: "research",
        nextFollowUp: new Date(2015, 3, 15, 8, 0).toISOString(),
        ownerName: "Vendedor 2",
        score: 75,
        origin: "LinkedIn",
        campaign: "Aniversário 2024",
        city: "São Paulo",
      },
      // CONTATO
      {
        title: "Cliede Stein",
        companyName: "Body Corp",
        amount: 1000,
        stageId: "contact",
        nextFollowUp: new Date(2015, 1, 10, 15, 0).toISOString(),
        ownerName: "Vendedor 1",
        score: 60,
        origin: "Email Marketing",
        campaign: "Natal 2024",
        city: "Rio de Janeiro",
      },
      {
        title: "Roberto Faria",
        companyName: "Cabos Farias",
        amount: 600,
        stageId: "contact",
        nextFollowUp: new Date(2015, 3, 3, 10, 0).toISOString(),
        ownerName: "Vendedor 2",
        score: 50,
        origin: "Website",
        campaign: "Aniversário 2024",
        city: "Belo Horizonte",
      },
      // PROPOSTA
      {
        title: "Diego Macan",
        companyName: "Neocortex",
        amount: 900,
        stageId: "proposal",
        nextFollowUp: new Date(2015, 3, 1, 9, 30).toISOString(),
        ownerName: "Vendedor 1",
        score: 65,
        origin: "Indicação",
        campaign: "Black Friday 2024",
        city: "Curitiba",
      },
      {
        title: "Heber Mazutti",
        companyName: "ERPNOW Software",
        amount: 1600,
        stageId: "proposal",
        nextFollowUp: new Date(2015, 3, 1, 14, 0).toISOString(),
        ownerName: "Vendedor 2",
        score: 80,
        origin: "LinkedIn",
        campaign: "Natal 2024",
        city: "Porto Alegre",
      },
      // NEGOCIAÇÃO
      {
        title: "Maria Martins",
        companyName: "Sacarias Martins",
        amount: 500,
        stageId: "negotiation",
        nextFollowUp: new Date(2015, 2, 10, 10, 0).toISOString(),
        ownerName: "Vendedor 1",
        score: 70,
        origin: "Email Marketing",
        campaign: "Aniversário 2024",
        city: "São Paulo",
      },
    ];

    // Criar oportunidades
    opportunities.value = [];
    mockOpportunities.forEach((mock) => {
      const opp = createOpportunity({
        title: mock.title,
        companyName: mock.companyName,
        amount: mock.amount,
        stageId: mock.stageId,
        ownerId: mock.ownerName.toLowerCase().replace(/\s+/g, "-"),
        ownerName: mock.ownerName,
        nextFollowUp: mock.nextFollowUp,
        score: mock.score,
        origin: mock.origin,
        campaign: mock.campaign,
        city: mock.city,
      });

      // Adicionar alguns eventos de histórico simulados
      if (opp.history.length > 0) {
        // Adicionar evento de mudança de etapa se não for a primeira
        if (opp.stageId !== "prospection") {
          const previousStages = stages.value
            .filter((s) => s.order < stages.value.find((s) => s.id === opp.stageId)!.order)
            .map((s) => s.id);
          if (previousStages.length > 0) {
            const fromStage = previousStages[previousStages.length - 1];
            logHistoryEvent(
              opp.id,
              "stage_changed",
              `Oportunidade movida de ${stages.value.find((s) => s.id === fromStage)?.name || fromStage} para ${stages.value.find((s) => s.id === opp.stageId)?.name || opp.stageId}`,
              {
                fromStageId: fromStage,
                toStageId: opp.stageId,
              },
            );
          }
        }
      }
    });

    updateStageMetrics();
  }

  // Obter oportunidades de uma etapa
  function getOpportunitiesByStage(stageId: OpportunityStageId): Opportunity[] {
    return filteredOpportunities.value
      .filter((opp) => opp.stageId === stageId)
      .sort((a, b) => {
        // Ordenar por nextFollowUp (mais próximas primeiro) ou por valor
        if (a.nextFollowUp && b.nextFollowUp) {
          return new Date(a.nextFollowUp).getTime() - new Date(b.nextFollowUp).getTime();
        }
        if (a.nextFollowUp) return -1;
        if (b.nextFollowUp) return 1;
        return b.amount - a.amount; // Maior valor primeiro se não houver follow-up
      });
  }

  // Reordenar etapas
  function reorderStages(newOrder: OpportunityStage[]): void {
    // Registrar mudança de ordem no histórico (opcional - pode ser removido se não necessário)
    // Por enquanto, não vamos registrar reordenação no histórico de oportunidades

    // Atualizar a ordem de cada etapa baseado na nova ordem
    newOrder.forEach((stage: OpportunityStage, index: number) => {
      const existingStage = stages.value.find((s: OpportunityStage) => s.id === stage.id);
      if (existingStage) {
        existingStage.order = index;
      }
    });
    // Reordenar o array de etapas
    stages.value.sort((a: OpportunityStage, b: OpportunityStage) => a.order - b.order);
  }

  // Arquivar oportunidade
  function archiveOpportunity(opportunityId: string): void {
    const opportunity = opportunities.value.find((opp: Opportunity) => opp.id === opportunityId);
    if (!opportunity) return;

    opportunity.archived = true;
    opportunity.archivedAt = new Date().toISOString();
    opportunity.updatedAt = new Date().toISOString();

    // Registrar evento no histórico
    logHistoryEvent(opportunityId, "archived", `Oportunidade "${opportunity.title}" foi arquivada`);

    // Atualizar métricas das etapas
    updateStageMetrics();
  }

  // Recuperar oportunidade arquivada
  function unarchiveOpportunity(opportunityId: string): void {
    const opportunity = opportunities.value.find((opp: Opportunity) => opp.id === opportunityId);
    if (!opportunity) return;

    opportunity.archived = false;
    opportunity.archivedAt = undefined;
    opportunity.updatedAt = new Date().toISOString();

    // Registrar evento no histórico
    logHistoryEvent(
      opportunityId,
      "unarchived",
      `Oportunidade "${opportunity.title}" foi recuperada do arquivo`,
    );

    // Atualizar métricas das etapas
    updateStageMetrics();
  }

  // Deletar permanentemente oportunidade arquivada
  function deleteArchivedOpportunity(opportunityId: string): boolean {
    const opportunity = opportunities.value.find((opp: Opportunity) => opp.id === opportunityId);
    if (!opportunity || !opportunity.archived) {
      return false; // Só pode deletar oportunidades arquivadas
    }

    // Registrar evento no histórico antes de deletar
    logHistoryEvent(
      opportunityId,
      "deleted",
      `Oportunidade "${opportunity.title}" foi deletada permanentemente`,
    );

    // Remover da lista
    const index = opportunities.value.findIndex((opp: Opportunity) => opp.id === opportunityId);
    if (index !== -1) {
      opportunities.value.splice(index, 1);
    }

    return true;
  }

  // Obter oportunidades arquivadas
  const archivedOpportunities = computed(() => {
    return opportunities.value
      .filter((opp: Opportunity) => opp.archived === true)
      .sort((a: Opportunity, b: Opportunity) => {
        // Ordenar por data de arquivamento (mais recentes primeiro)
        if (a.archivedAt && b.archivedAt) {
          return new Date(b.archivedAt).getTime() - new Date(a.archivedAt).getTime();
        }
        if (a.archivedAt) return -1;
        if (b.archivedAt) return 1;
        return 0;
      });
  });

  // Adicionar comentário a uma oportunidade
  function addComment(opportunityId: string, text: string): void {
    const opportunity = opportunities.value.find((opp: Opportunity) => opp.id === opportunityId);
    if (!opportunity) return;

    // Garantir que o array de comentários existe
    if (!opportunity.comments) {
      opportunity.comments = [];
    }

    const comment = {
      id: `comment-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      text: text.trim(),
      userId: CURRENT_USER_ID,
      userName: CURRENT_USER_NAME,
      createdAt: new Date().toISOString(),
    };

    opportunity.comments.push(comment);
    opportunity.updatedAt = new Date().toISOString();

    // Registrar evento no histórico
    logHistoryEvent(
      opportunityId,
      "note_added",
      `Comentário adicionado: "${text.substring(0, 50)}${text.length > 50 ? "..." : ""}"`,
      {
        commentId: comment.id,
        commentText: text.trim(),
      },
    );
  }

  // Editar comentário de uma oportunidade
  function editComment(opportunityId: string, commentId: string, newText: string): void {
    const opportunity = opportunities.value.find((opp: Opportunity) => opp.id === opportunityId);
    if (!opportunity || !opportunity.comments) return;

    const comment = opportunity.comments.find((c) => c.id === commentId);
    if (!comment) return;

    // Salvar texto original se for a primeira edição
    if (!comment.originalText) {
      comment.originalText = comment.text;
    }

    const oldText = comment.text;
    comment.text = newText.trim();
    comment.editedAt = new Date().toISOString();
    comment.editedBy = CURRENT_USER_ID;
    comment.editedByName = CURRENT_USER_NAME;
    opportunity.updatedAt = new Date().toISOString();

    // Registrar evento no histórico
    logHistoryEvent(
      opportunityId,
      "note_edited",
      `Comentário editado: "${newText.substring(0, 50)}${newText.length > 50 ? "..." : ""}"`,
      {
        commentId: comment.id,
        commentText: newText.trim(),
        commentOldText: oldText,
      },
    );
  }

  // Deletar comentário de uma oportunidade (soft delete)
  function deleteComment(opportunityId: string, commentId: string): void {
    const opportunity = opportunities.value.find((opp: Opportunity) => opp.id === opportunityId);
    if (!opportunity || !opportunity.comments) return;

    const comment = opportunity.comments.find((c) => c.id === commentId);
    if (!comment) return;

    // Soft delete: marcar como deletado mas manter no array
    comment.deletedAt = new Date().toISOString();
    comment.deletedBy = CURRENT_USER_ID;
    comment.deletedByName = CURRENT_USER_NAME;
    opportunity.updatedAt = new Date().toISOString();

    // Registrar evento no histórico
    logHistoryEvent(
      opportunityId,
      "note_deleted",
      `Comentário deletado: "${comment.text.substring(0, 50)}${comment.text.length > 50 ? "..." : ""}"`,
      {
        commentId: comment.id,
        commentText: comment.text,
      },
    );
  }

  return {
    // Estado
    stages,
    opportunities,
    filters,
    filteredOpportunities,

    // Funções
    loadMockData,
    createOpportunity,
    moveOpportunityToStage,
    updateOpportunity,
    addStage,
    deleteStage,
    reorderStages,
    archiveOpportunity,
    unarchiveOpportunity,
    deleteArchivedOpportunity,
    archivedOpportunities,
    addComment,
    editComment,
    deleteComment,
    logHistoryEvent,
    calculateStatusIndicator,
    getOpportunitiesByStage,
    updateStageMetrics,
  };
}
