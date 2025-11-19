/**
 * Helper para mapear eventos de composables para emits do Vue
 * Simplifica o padrão repetitivo de mapeamento de eventos
 */

/**
 * Tipo para função de emit do Vue
 */
export type EmitFn = (event: string, ...args: unknown[]) => void;

/**
 * Tipo para função de callback de evento
 */
export type EventCallback = (event: string, ...args: unknown[]) => void;

/**
 * Cria um mapeador de eventos simples que repassa todos os eventos diretamente
 * Útil quando os eventos do composable correspondem exatamente aos emits do componente
 *
 * @param emit - Função de emit do Vue
 * @returns Função callback para passar ao composable
 *
 * @example
 * ```ts
 * const state = useTorqDialog(props, createEventMapper(emit));
 * ```
 */
export function createEventMapper(emit: EmitFn): EventCallback {
  return (event: string, ...args: unknown[]) => {
    emit(event, ...args);
  };
}

/**
 * Cria um mapeador de eventos com validação de tipos
 * Permite especificar quais eventos são válidos e como mapeá-los
 *
 * @param emit - Função de emit do Vue (passada para os handlers)
 * @param eventMap - Mapa de eventos e suas validações/transformações
 * @returns Função callback para passar ao composable
 *
 * @example
 * ```ts
 * const state = useTorqInput(props, createTypedEventMapper(emit, {
 *   "update:modelValue": (emitFn, args) => {
 *     if (typeof args[0] === "string" || typeof args[0] === "number" || args[0] === null) {
 *       emitFn("update:modelValue", args[0]);
 *     }
 *   },
 *   "blur": (emitFn, args) => {
 *     if (args[0] instanceof FocusEvent) {
 *       emitFn("blur", args[0]);
 *     }
 *   }
 * }));
 * ```
 */
export function createTypedEventMapper(
  emit: EmitFn,
  eventMap: Record<string, (emitFn: EmitFn, args: unknown[]) => void>,
): EventCallback {
  return (event: string, ...args: unknown[]) => {
    const handler = eventMap[event];
    if (handler) {
      handler(emit, args);
    }
  };
}

/**
 * Cria um mapeador de eventos com fallback
 * Se o evento não estiver no mapa, repassa diretamente
 *
 * @param emit - Função de emit do Vue
 * @param eventMap - Mapa de eventos customizados
 * @returns Função callback para passar ao composable
 */
export function createEventMapperWithFallback(
  emit: EmitFn,
  eventMap: Record<string, (args: unknown[]) => void>,
): EventCallback {
  return (event: string, ...args: unknown[]) => {
    const handler = eventMap[event];
    if (handler) {
      handler(args);
    } else {
      // Fallback: repassa o evento diretamente
      emit(event, ...args);
    }
  };
}
