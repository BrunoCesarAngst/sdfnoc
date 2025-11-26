import { ref, type Ref } from "vue";
import { logger } from "../utils/error/logger";
import { useTorqNotifications } from "./useTorqNotifications";
import { useTorqConfirmDialog } from "./useTorqConfirmDialog";
import { useI18n } from "../i18n";

export interface AllocationError {
  alocacao?: boolean;
  outraAbaAlocada?: boolean;
  usuario?: string;
  mensagem?: string;
  response?: {
    data?: {
      message?: string;
    };
  };
  message?: string;
}

export interface AllocationOptions {
  /** Função de alocação customizada */
  allocateFn: (uuid: string, sobrescrever?: boolean) => Promise<unknown>;
  /** Função para atualizar após alocação (opcional) */
  onSuccess?: () => Promise<void> | void;
  /** Função para resetar edição em caso de erro (opcional) */
  onError?: () => void;
  /** Função para mostrar mensagem de erro customizada (opcional) */
  showErrorMessage?: (error: unknown) => void;
  /** Chave de tradução para "alocando" (padrão: "common.allocating") */
  allocatingKey?: string;
  /** Chave de tradução para mensagens de erro */
  errorKeys?: {
    alreadyAllocated?: string;
    forceAllocation?: string;
    forceAllocationCurrentTab?: string;
  };
}

export interface UseTorqAllocationReturn {
  /** Se está alocando */
  allocating: Ref<boolean>;
  /** Informações do diálogo de alocação */
  allocationDialog: Ref<{ alocacao: boolean; usuario: string }>;
  /** Estado do diálogo de confirmação (para usar com TorqConfirmDialog) */
  confirmDialog: ReturnType<typeof useTorqConfirmDialog>;
  /** Alocar recurso */
  alocar: (
    uuid: string,
    sobrescrever?: boolean,
    options?: Partial<AllocationOptions>,
  ) => Promise<void>;
  /** Tratar erro de alocação */
  tratarErro: (
    err: AllocationError,
    uuid: string,
    funcaoForcarAlocacao: (uuid: string, sobrescrever: boolean) => Promise<void>,
  ) => Promise<void>;
  /** Mostrar mensagem de erro */
  mostraMensagemErro: (err: unknown) => void;
}

/**
 * Composable para gerenciar alocação de recursos (equivalente ao AlocacaoUsuarioServiceMixin)
 *
 * Gerencia a lógica de alocação de recursos para usuários, incluindo:
 * - Alocação de recursos (negócios, propostas, equipamentos, etc.)
 * - Tratamento de erros de concorrência
 * - Diálogos de confirmação para force-checkout
 * - Notificações de sucesso/erro
 *
 * @example
 * ```vue
 * <script setup>
 * import { useTorqAllocation } from '@torq/ds';
 * import { alocarNegocio } from '@/services/negocio/NegocioService';
 *
 * const { alocar, allocating } = useTorqAllocation({
 *   allocateFn: async (uuid, sobrescrever) => {
 *     return await alocarNegocio('/api/negocio', uuid, sobrescrever);
 *   },
 *   onSuccess: async () => {
 *     await atualizarFinanciamentoNegocio();
 *   },
 *   onError: () => {
 *     resetEditar();
 *   }
 * });
 *
 * async function alocarRecurso() {
 *   await alocar(negocioUuid);
 * }
 * </script>
 * ```
 */
export function useTorqAllocation(options: AllocationOptions): UseTorqAllocationReturn {
  const {
    onError,
    showErrorMessage,
    allocatingKey = "common.allocating",
    errorKeys = {},
  } = options;

  const { t } = useI18n();
  const notifications = useTorqNotifications();
  const confirmDialog = useTorqConfirmDialog();

  const allocating = ref(false);
  const allocationDialog = ref({ alocacao: false, usuario: "" });

  // Chaves de tradução padrão
  const defaultErrorKeys = {
    alreadyAllocated: errorKeys.alreadyAllocated || "Este negócio já está alocado para o usuário",
    forceAllocation: errorKeys.forceAllocation || "Você pode forçar a alocação para outro usuário",
    forceAllocationCurrentTab:
      errorKeys.forceAllocationCurrentTab || "Você pode forçar a alocação para a aba atual",
  };

  // Mostrar mensagem de erro
  const mostraMensagemErro = (err: unknown): void => {
    if (!err) {
      logger.error("Ocorreu um erro indefinido!");
      return;
    }

    const error = err as AllocationError;

    if (error.response?.data?.message) {
      notifications.error(
        t(error.response.data.message as any) || error.response.data.message,
        "Erro",
      );
    } else if (typeof error === "string" || error instanceof String) {
      notifications.error(t(error as any) || String(error), "Erro");
    } else if (error.message) {
      notifications.error(t(error.message as any) || error.message, "Erro");
    } else if (showErrorMessage) {
      showErrorMessage(err);
    } else {
      notifications.error("Erro ao processar alocação", "Erro");
    }
  };

  // Tratar erro de alocação
  const tratarErro = async (
    err: AllocationError,
    uuid: string,
    funcaoForcarAlocacao: (uuid: string, sobrescrever: boolean) => Promise<void>,
  ): Promise<void> => {
    if (err?.alocacao) {
      if (!err.outraAbaAlocada) {
        // Recurso já alocado para outro usuário
        const mensagem = `${defaultErrorKeys.alreadyAllocated}<br/><b>${err.usuario || ""}</b><br/>${defaultErrorKeys.forceAllocation}`;
        const resposta = await confirmDialog.abrirGeneralDialog(mensagem);
        if (resposta === true) {
          // Usuário quer forçar alocação
          await funcaoForcarAlocacao(uuid, true);
        } else {
          // Usuário cancelou
          if (onError) onError();
        }
      } else {
        // Recurso alocado em outra aba
        const mensagem = `${err.mensagem || ""} ${defaultErrorKeys.forceAllocationCurrentTab}`;
        const resposta = await confirmDialog.abrirGeneralDialog(mensagem);
        if (resposta === true) {
          // Usuário quer forçar alocação
          await funcaoForcarAlocacao(uuid, true);
        } else {
          // Usuário cancelou
          if (onError) onError();
        }
      }
    } else {
      // Outro tipo de erro
      mostraMensagemErro(err);
      if (onError) onError();
    }
  };

  // Alocar recurso
  const alocar = async (
    uuid: string,
    sobrescrever = false,
    customOptions?: Partial<AllocationOptions>,
  ): Promise<void> => {
    const finalOptions = { ...options, ...customOptions };
    const finalAllocateFn = customOptions?.allocateFn || finalOptions.allocateFn;
    const finalOnSuccess = customOptions?.onSuccess || finalOptions.onSuccess;

    allocating.value = true;
    notifications.info(t(allocatingKey as any) || "Alocando...", "Processando");

    try {
      await finalAllocateFn(uuid, sobrescrever);
      notifications.success("Recurso alocado com sucesso", "Sucesso");

      if (finalOnSuccess) {
        await finalOnSuccess();
      }
    } catch (error) {
      const err = error as AllocationError;
      await tratarErro(err, uuid, (uuid, sobrescrever) =>
        alocar(uuid, sobrescrever, customOptions),
      );
    } finally {
      allocating.value = false;
    }
  };

  return {
    allocating,
    allocationDialog,
    confirmDialog,
    alocar,
    tratarErro,
    mostraMensagemErro,
  };
}
