/**
 * Tipos compartilhados para useTorqDataTable
 *
 * Este arquivo centraliza todos os tipos e interfaces usados pelo composable
 * do DataTable, facilitando manutenção e reutilização.
 */

/**
 * Definição de uma coluna do DataTable
 */
export interface DataTableColumn {
  readonly key: string;
  readonly label: string;
  readonly width?: string;
  readonly sortable?: boolean;
  readonly editable?: boolean;
  readonly fixed?: "left" | "right" | false;
  readonly format?: (value: unknown) => string;
  readonly hidden?: boolean;
  readonly headerTooltip?: string;
  readonly filterable?: boolean;
  readonly cellClass?: string | ((row: unknown, value: unknown) => string);
  readonly cellStyle?:
    | string
    | Record<string, string>
    | ((row: unknown, value: unknown) => Record<string, string>);
  readonly footer?: string | ((items: readonly unknown[]) => string);
}

/**
 * Parâmetros para busca de dados do servidor
 */
export interface FetchDataParams {
  page: number;
  itemsPerPage: number;
  sortBy?: string | string[];
  sortOrder?: "asc" | "desc" | ("asc" | "desc")[];
  searchQuery?: string;
  columnFilters?: Record<string, unknown>;
}

/**
 * Resposta de busca de dados do servidor
 */
export interface FetchDataResponse<T> {
  data: T[];
  total: number;
}

/**
 * Função para buscar dados do servidor
 */
export type FetchDataFunction<T> = (
  params: FetchDataParams,
  signal?: globalThis.AbortSignal,
) => Promise<FetchDataResponse<T>>;

/**
 * Opções de cache para dados
 */
export interface CacheOptions {
  enabled?: boolean;
  ttl?: number; // Time to live em ms
  staleWhileRevalidate?: boolean;
}

/**
 * Opções de polling/auto-refresh
 */
export interface PollingOptions {
  enabled?: boolean;
  interval?: number; // ms
  pauseOnFocus?: boolean; // Pausar quando aba não está ativa
}

/**
 * Opções de retry para requisições
 */
export interface RetryOptions {
  retries?: number;
  retryDelay?: number;
  retryOn?: (error: Error) => boolean;
}

/**
 * Estado de erro
 */
export interface ErrorState {
  type: "network" | "server" | "timeout" | "unauthorized" | "unknown";
  message: string;
  retryable: boolean;
  error?: Error;
}

/**
 * Estado de carregamento
 */
export interface LoadingState {
  fetching: boolean;
  sorting: boolean;
  filtering: boolean;
  paginating: boolean;
}
