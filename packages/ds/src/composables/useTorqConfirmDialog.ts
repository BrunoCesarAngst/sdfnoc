import { ref, type Ref } from "vue";
import { useI18n } from "../i18n";

export type DialogType = "simNao" | "okCancelar" | "somenteOk";

export interface UseTorqConfirmDialogOptions {
  /** Título padrão do diálogo */
  defaultTitle?: string;
  /** Largura padrão do diálogo */
  defaultWidth?: string;
}

export interface UseTorqConfirmDialogReturn {
  /** Se o diálogo está aberto */
  dialogOpen: Ref<boolean>;
  /** Mensagem do diálogo */
  dialogMessage: Ref<string>;
  /** Título do diálogo */
  dialogTitle: Ref<string>;
  /** Tipo do diálogo atual */
  dialogType: Ref<DialogType>;
  /** Largura do diálogo */
  dialogWidth: Ref<string>;
  /** Resolver promise atual */
  resolvePromise: Ref<((value: boolean | null) => void) | null>;
  /** Abrir diálogo Sim/Não */
  abrirGeneralDialog: (mensagem: string, titulo?: string) => Promise<boolean | null>;
  /** Abrir diálogo somente OK */
  abrirOkDialog: (mensagem: string, titulo?: string) => Promise<boolean | null>;
  /** Abrir diálogo OK/Cancelar */
  abrirOkCancelarDialog: (mensagem: string, titulo?: string) => Promise<boolean | null>;
  /** Responder Sim */
  responderSim: () => void;
  /** Responder Não */
  responderNao: () => void;
  /** Responder OK */
  responderOk: () => void;
  /** Responder Cancelar */
  responderCancelar: () => void;
  /** Fechar diálogo */
  fecharDialogo: () => void;
}

/**
 * Composable para gerenciar diálogos de confirmação (equivalente ao GeneralDialoglMixin)
 *
 * @example
 * ```vue
 * <script setup>
 * import { useTorqConfirmDialog } from '@torq/ds';
 *
 * const {
 *   dialogOpen,
 *   dialogMessage,
 *   dialogType,
 *   abrirGeneralDialog,
 *   responderSim,
 *   responderNao,
 *   responderOk,
 *   responderCancelar
 * } = useTorqConfirmDialog();
 *
 * async function confirmarAcao() {
 *   const resposta = await abrirGeneralDialog('Tem certeza?');
 *   if (resposta === true) {
 *     // Usuário clicou em Sim
 *   }
 * }
 * </script>
 * ```
 */
export function useTorqConfirmDialog(
  options: UseTorqConfirmDialogOptions = {}
): UseTorqConfirmDialogReturn {
  const { defaultTitle = "", defaultWidth = "500px" } = options;
  const { t } = useI18n();

  const dialogOpen = ref(false);
  const dialogMessage = ref("");
  const dialogTitle = ref(defaultTitle);
  const dialogType = ref<DialogType>("simNao");
  const dialogWidth = ref(defaultWidth);
  const resolvePromise = ref<((value: boolean | null) => void) | null>(null);

  // Abrir diálogo Sim/Não
  const abrirGeneralDialog = (mensagem: string, titulo?: string): Promise<boolean | null> => {
    dialogType.value = "simNao";
    dialogMessage.value = mensagem;
    dialogTitle.value = titulo || defaultTitle || t("dialog.confirm");
    dialogWidth.value = defaultWidth;

    return new Promise<boolean | null>((resolve) => {
      resolvePromise.value = resolve;
      dialogOpen.value = true;
    });
  };

  // Abrir diálogo somente OK
  const abrirOkDialog = (mensagem: string, titulo?: string): Promise<boolean | null> => {
    dialogType.value = "somenteOk";
    dialogMessage.value = mensagem;
    dialogTitle.value = titulo || defaultTitle || t("dialog.alert");
    dialogWidth.value = defaultWidth;

    return new Promise<boolean | null>((resolve) => {
      resolvePromise.value = resolve;
      dialogOpen.value = true;
    });
  };

  // Abrir diálogo OK/Cancelar
  const abrirOkCancelarDialog = (mensagem: string, titulo?: string): Promise<boolean | null> => {
    dialogType.value = "okCancelar";
    dialogMessage.value = mensagem;
    dialogTitle.value = titulo || defaultTitle || t("dialog.confirm");
    dialogWidth.value = defaultWidth;

    return new Promise<boolean | null>((resolve) => {
      resolvePromise.value = resolve;
      dialogOpen.value = true;
    });
  };

  // Responder Sim
  const responderSim = (): void => {
    if (resolvePromise.value) {
      resolvePromise.value(true);
      resolvePromise.value = null;
    }
    dialogOpen.value = false;
  };

  // Responder Não
  const responderNao = (): void => {
    if (resolvePromise.value) {
      resolvePromise.value(false);
      resolvePromise.value = null;
    }
    dialogOpen.value = false;
  };

  // Responder OK
  const responderOk = (): void => {
    if (resolvePromise.value) {
      resolvePromise.value(true);
      resolvePromise.value = null;
    }
    dialogOpen.value = false;
  };

  // Responder Cancelar
  const responderCancelar = (): void => {
    if (resolvePromise.value) {
      resolvePromise.value(null);
      resolvePromise.value = null;
    }
    dialogOpen.value = false;
  };

  // Fechar diálogo
  const fecharDialogo = (): void => {
    if (resolvePromise.value) {
      resolvePromise.value(null);
      resolvePromise.value = null;
    }
    dialogOpen.value = false;
  };

  return {
    dialogOpen,
    dialogMessage,
    dialogTitle,
    dialogType,
    dialogWidth,
    resolvePromise,
    abrirGeneralDialog,
    abrirOkDialog,
    abrirOkCancelarDialog,
    responderSim,
    responderNao,
    responderOk,
    responderCancelar,
    fecharDialogo,
  };
}
