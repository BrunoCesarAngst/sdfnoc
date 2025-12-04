import { computed, type ComputedRef } from "vue";
import { logger } from "@/utils/error/logger";
import { useTorqNotifications } from "@/composables/feedback/useTorqNotifications";
import { useTorqConfirmDialog } from "@/composables/feedback/useTorqConfirmDialog";
import { useI18n } from "@/i18n";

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
  allocateFn: (uuid: string, sobrescrever?: boolean) => Promise<unknown>;
  onSuccess?: () => Promise<void> | void;
  onError?: () => void;
  showErrorMessage?: (error: unknown) => void;
  allocatingKey?: string;
  errorKeys?: {
    alreadyAllocated?: string;
    forceAllocation?: string;
    forceAllocationCurrentTab?: string;
  };
  /** Props controladas para tornar o componente stateless */
  allocating?: boolean;
  allocationDialog?: { alocacao: boolean; usuario: string };
  onUpdateAllocating?: (value: boolean) => void;
  onUpdateAllocationDialog?: (value: { alocacao: boolean; usuario: string }) => void;
}

export interface UseTorqAllocationReturn {
  allocating: ComputedRef<boolean>;
  allocationDialog: ComputedRef<{ alocacao: boolean; usuario: string }>;
  confirmDialog: ReturnType<typeof useTorqConfirmDialog>;
  alocar: (
    uuid: string,
    sobrescrever?: boolean,
    options?: Partial<AllocationOptions>,
  ) => Promise<void>;
  tratarErro: (
    err: AllocationError,
    uuid: string,
    funcaoForcarAlocacao: (uuid: string, sobrescrever: boolean) => Promise<void>,
  ) => Promise<void>;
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

  // ===== estado controlado (stateless pattern) =====
  const allocating = computed({
    get: () => options.allocating ?? false,
    set: (v) => options.onUpdateAllocating?.(v),
  });

  const allocationDialog = computed({
    get: () => options.allocationDialog ?? { alocacao: false, usuario: "" },
    set: (v) => options.onUpdateAllocationDialog?.(v),
  });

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

    options.onUpdateAllocating?.(true);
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
      options.onUpdateAllocating?.(false);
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
