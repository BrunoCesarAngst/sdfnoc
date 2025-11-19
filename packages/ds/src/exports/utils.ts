/**
 * Exports de utilitários
 * Funções utilitárias e helpers do Design System
 */

// Helpers de DataTable
export {
  normalizeQuarkusResponse,
  normalizeSpringResponse,
  normalizeDjangoResponse,
  normalizeNodeResponse,
  buildQuarkusQueryParams,
  buildSpringQueryParams,
  buildDjangoQueryParams,
  buildNodeQueryParams,
} from "../utils/data-table";

// Sistema de ícones
export { iconRegistry } from "../utils/icons";
export type { IconName, IconPath } from "../utils/icons";

// Sistema de logging
export { logger } from "../utils/error";
export type { LogLevel, LoggerConfig } from "../utils/error";

// Sistema de tratamento de erros
export { errorHandler } from "../utils/error";
export type { HandledError, ErrorContext, ErrorCategory } from "../utils/error";

// Sistema de notificações
export { getGlobalNotifications, resetGlobalNotifications } from "../utils/notifications";

// Gerador de IDs
export { generateId, resetIdCounter, getIdCounter } from "../utils/id-generator";

// Mapeador de eventos
export {
  createEventMapper,
  createTypedEventMapper,
  createEventMapperWithFallback,
  type EmitFn,
  type EventCallback,
} from "../utils/event-mapper";
