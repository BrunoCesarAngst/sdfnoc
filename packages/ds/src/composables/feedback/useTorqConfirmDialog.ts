import { computed, type ComputedRef } from "vue";
import { useI18n } from "@/i18n";

export type DialogType = "simNao" | "okCancelar" | "somenteOk";

export interface UseTorqConfirmDialogOptions {
  /** Título padrão do diálogo */
  defaultTitle?: string;
  /** Largura padrão do diálogo */
  defaultWidth?: string;
  /** Props controladas para tornar o componente stateless */
  dialogOpen?: boolean;
  dialogMessage?: string;
  dialogTitle?: string;
  dialogType?: DialogType;
  dialogWidth?: string;
  resolvePromise?: ((value: boolean | null) => void) | null;
  onUpdateDialogOpen?: (value: boolean) => void;
  onUpdateDialogMessage?: (value: string) => void;
  onUpdateDialogTitle?: (value: string) => void;
  onUpdateDialogType?: (value: DialogType) => void;
  onUpdateDialogWidth?: (value: string) => void;
  onUpdateResolvePromise?: (value: ((value: boolean | null) => void) | null) => void;
}

export interface UseTorqConfirmDialogReturn {
  /** Se o diálogo está aberto (controlado) */
  dialogOpen: ComputedRef<boolean>;
  /** Mensagem do diálogo (controlada) */
  dialogMessage: ComputedRef<string>;
  /** Título do diálogo (controlado) */
  dialogTitle: ComputedRef<string>;
  /** Tipo do diálogo atual (controlado) */
  dialogType: ComputedRef<DialogType>;
  /** Largura do diálogo (controlada) */
  dialogWidth: ComputedRef<string>;
  /** Resolver promise atual (controlado) */
  resolvePromise: ComputedRef<((value: boolean | null) => void) | null>;
  /** Abrir diálogo Sim/Não */
  abrirGeneralDialog: (message: string, title?: string) => Promise<boolean | null>;
  /** Abrir diálogo somente OK */
  abrirOkDialog: (message: string, title?: string) => Promise<boolean | null>;
  /** Abrir diálogo OK/Cancelar */
  abrirOkCancelarDialog: (message: string, title?: string) => Promise<boolean | null>;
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
  options: UseTorqConfirmDialogOptions = {},
): UseTorqConfirmDialogReturn {
  const {
    defaultTitle = "",
    defaultWidth = "500px",
    onUpdateDialogOpen,
    onUpdateDialogMessage,
    onUpdateDialogTitle,
    onUpdateDialogType,
    onUpdateDialogWidth,
    onUpdateResolvePromise,
  } = options;
  const { t } = useI18n();

  // ===== estado controlado (stateless pattern) =====
  const dialogOpen = computed({
    get: () => options.dialogOpen ?? false,
    set: (value) => onUpdateDialogOpen?.(value),
  });

  const dialogMessage = computed({
    get: () => options.dialogMessage ?? "",
    set: (value) => onUpdateDialogMessage?.(value),
  });

  const dialogTitle = computed({
    get: () => options.dialogTitle ?? defaultTitle,
    set: (value) => onUpdateDialogTitle?.(value),
  });

  const dialogType = computed({
    get: () => options.dialogType ?? "simNao",
    set: (value) => onUpdateDialogType?.(value),
  });

  const dialogWidth = computed({
    get: () => options.dialogWidth ?? defaultWidth,
    set: (value) => onUpdateDialogWidth?.(value),
  });

  const resolvePromise = computed({
    get: () => options.resolvePromise ?? null,
    set: (value) => onUpdateResolvePromise?.(value),
  });

  // ===== métodos =====
  const abrirGeneralDialog = (message: string, title?: string): Promise<boolean | null> => {
    onUpdateDialogType?.("simNao");
    onUpdateDialogMessage?.(message);
    onUpdateDialogTitle?.(title || defaultTitle || t("dialog.confirm"));
    onUpdateDialogWidth?.(defaultWidth);

    return new Promise<boolean | null>((resolve) => {
      onUpdateResolvePromise?.(resolve);
      onUpdateDialogOpen?.(true);
    });
  };

  const abrirOkDialog = (message: string, title?: string): Promise<boolean | null> => {
    onUpdateDialogType?.("somenteOk");
    onUpdateDialogMessage?.(message);
    onUpdateDialogTitle?.(title || defaultTitle || t("dialog.alert"));
    onUpdateDialogWidth?.(defaultWidth);

    return new Promise<boolean | null>((resolve) => {
      onUpdateResolvePromise?.(resolve);
      onUpdateDialogOpen?.(true);
    });
  };

  const abrirOkCancelarDialog = (message: string, title?: string): Promise<boolean | null> => {
    onUpdateDialogType?.("okCancelar");
    onUpdateDialogMessage?.(message);
    onUpdateDialogTitle?.(title || defaultTitle || t("dialog.confirm"));
    onUpdateDialogWidth?.(defaultWidth);

    return new Promise<boolean | null>((resolve) => {
      onUpdateResolvePromise?.(resolve);
      onUpdateDialogOpen?.(true);
    });
  };

  const responderSim = (): void => {
    if (resolvePromise.value) {
      resolvePromise.value(true);
      onUpdateResolvePromise?.(null);
    }
    onUpdateDialogOpen?.(false);
  };

  const responderNao = (): void => {
    if (resolvePromise.value) {
      resolvePromise.value(false);
      onUpdateResolvePromise?.(null);
    }
    onUpdateDialogOpen?.(false);
  };

  const responderOk = (): void => {
    if (resolvePromise.value) {
      resolvePromise.value(true);
      onUpdateResolvePromise?.(null);
    }
    onUpdateDialogOpen?.(false);
  };

  const responderCancelar = (): void => {
    if (resolvePromise.value) {
      resolvePromise.value(null);
      onUpdateResolvePromise?.(null);
    }
    onUpdateDialogOpen?.(false);
  };

  const fecharDialogo = (): void => {
    if (resolvePromise.value) {
      resolvePromise.value(null);
      onUpdateResolvePromise?.(null);
    }
    onUpdateDialogOpen?.(false);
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
