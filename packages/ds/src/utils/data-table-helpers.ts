/**
 * Helpers opcionais para facilitar integração do TorqDataTable com diferentes backends.
 *
 * **IMPORTANTE**: Estes helpers são opcionais e não são obrigatórios para usar o componente.
 * O TorqDataTable é totalmente agnóstico ao backend e funciona com qualquer formato de resposta.
 * Use estes helpers apenas se quiser facilitar a integração com backends específicos.
 */

import type { FetchDataParams, FetchDataResponse } from "../composables/useTorqDataTable";

/**
 * Normaliza resposta do formato Quarkus/Panache para o formato esperado.
 *
 * Quarkus com Panache geralmente retorna:
 * ```json
 * {
 *   "content": [...],
 *   "totalElements": 100,
 *   "totalPages": 10,
 *   "page": 0,
 *   "size": 10
 * }
 * ```
 *
 * @param response - Resposta do Quarkus/Panache
 * @returns Resposta normalizada
 */
export function normalizeQuarkusResponse<T>(
  response: unknown
): FetchDataResponse<T> {
  const data = response as {
    content?: T[];
    totalElements?: number;
    totalPages?: number;
    page?: number;
    size?: number;
  };

  return {
    data: (data.content || []) as T[],
    total: data.totalElements || 0,
  };
}

/**
 * Normaliza resposta do formato Spring Data para o formato esperado.
 *
 * Spring Data geralmente retorna:
 * ```json
 * {
 *   "content": [...],
 *   "totalElements": 100,
 *   "totalPages": 10,
 *   "number": 0,
 *   "size": 10
 * }
 * ```
 *
 * @param response - Resposta do Spring Data
 * @returns Resposta normalizada
 */
export function normalizeSpringResponse<T>(
  response: unknown
): FetchDataResponse<T> {
  const data = response as {
    content?: T[];
    totalElements?: number;
    totalPages?: number;
    number?: number;
    size?: number;
  };

  return {
    data: (data.content || []) as T[],
    total: data.totalElements || 0,
  };
}

/**
 * Normaliza resposta do formato Django REST Framework para o formato esperado.
 *
 * Django REST Framework geralmente retorna:
 * ```json
 * {
 *   "results": [...],
 *   "count": 100,
 *   "next": "...",
 *   "previous": "..."
 * }
 * ```
 *
 * @param response - Resposta do Django REST Framework
 * @returns Resposta normalizada
 */
export function normalizeDjangoResponse<T>(
  response: unknown
): FetchDataResponse<T> {
  const data = response as {
    results?: T[];
    count?: number;
    next?: string | null;
    previous?: string | null;
  };

  return {
    data: (data.results || []) as T[],
    total: data.count || 0,
  };
}

/**
 * Normaliza resposta do formato Node.js/Express comum para o formato esperado.
 *
 * Formato comum:
 * ```json
 * {
 *   "items": [...],
 *   "total": 100,
 *   "page": 1,
 *   "limit": 10
 * }
 * ```
 *
 * @param response - Resposta da API Node.js/Express
 * @returns Resposta normalizada
 */
export function normalizeNodeResponse<T>(
  response: unknown
): FetchDataResponse<T> {
  const data = response as {
    items?: T[];
    data?: T[];
    total?: number;
    count?: number;
    page?: number;
    limit?: number;
  };

  return {
    data: (data.items || data.data || []) as T[],
    total: data.total || data.count || 0,
  };
}

/**
 * Constrói query parameters no formato Quarkus/Panache.
 *
 * Quarkus usa:
 * - `page` (0-based)
 * - `size`
 * - `sort=field,asc` ou múltiplos `sort=field1,asc&sort=field2,desc`
 *
 * @param params - Parâmetros do TorqDataTable
 * @returns URLSearchParams formatado para Quarkus
 */
export function buildQuarkusQueryParams(
  params: FetchDataParams
): URLSearchParams {
  const searchParams = new URLSearchParams();

  // Paginação (Quarkus usa 0-based, componente usa 1-based)
  searchParams.set("page", String((params.page || 1) - 1));
  searchParams.set("size", String(params.itemsPerPage || 50));

  // Sorting (formato Quarkus: sort=field,asc&sort=field2,desc)
  if (params.sortBy) {
    if (Array.isArray(params.sortBy) && Array.isArray(params.sortOrder)) {
      params.sortBy.forEach((field, index) => {
        const order = params.sortOrder?.[index] || "asc";
        searchParams.append("sort", `${field},${order}`);
      });
    } else if (typeof params.sortBy === "string") {
      const order = (params.sortOrder as string) || "asc";
      searchParams.set("sort", `${params.sortBy},${order}`);
    }
  }

  // Busca global
  if (params.searchQuery) {
    searchParams.set("q", params.searchQuery);
  }

  // Filtros por coluna
  if (params.columnFilters) {
    Object.entries(params.columnFilters).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== "") {
        searchParams.set(key, String(value));
      }
    });
  }

  return searchParams;
}

/**
 * Constrói query parameters no formato Spring Data.
 *
 * Spring Data usa:
 * - `page` (0-based)
 * - `size`
 * - `sort=field,asc` ou múltiplos `sort=field1,asc&sort=field2,desc`
 *
 * @param params - Parâmetros do TorqDataTable
 * @returns URLSearchParams formatado para Spring Data
 */
export function buildSpringQueryParams(
  params: FetchDataParams
): URLSearchParams {
  const searchParams = new URLSearchParams();

  // Paginação (Spring usa 0-based, componente usa 1-based)
  searchParams.set("page", String((params.page || 1) - 1));
  searchParams.set("size", String(params.itemsPerPage || 50));

  // Sorting (formato Spring: sort=field,asc&sort=field2,desc)
  if (params.sortBy) {
    if (Array.isArray(params.sortBy) && Array.isArray(params.sortOrder)) {
      params.sortBy.forEach((field, index) => {
        const order = params.sortOrder?.[index] || "asc";
        searchParams.append("sort", `${field},${order}`);
      });
    } else if (typeof params.sortBy === "string") {
      const order = (params.sortOrder as string) || "asc";
      searchParams.set("sort", `${params.sortBy},${order}`);
    }
  }

  // Busca global
  if (params.searchQuery) {
    searchParams.set("search", params.searchQuery);
  }

  // Filtros por coluna
  if (params.columnFilters) {
    Object.entries(params.columnFilters).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== "") {
        searchParams.set(key, String(value));
      }
    });
  }

  return searchParams;
}

/**
 * Constrói query parameters no formato Django REST Framework.
 *
 * Django REST Framework usa:
 * - `page` (1-based)
 * - `page_size`
 * - `ordering=field` ou `ordering=-field` (desc)
 *
 * @param params - Parâmetros do TorqDataTable
 * @returns URLSearchParams formatado para Django REST Framework
 */
export function buildDjangoQueryParams(
  params: FetchDataParams
): URLSearchParams {
  const searchParams = new URLSearchParams();

  // Paginação (Django usa 1-based, igual ao componente)
  searchParams.set("page", String(params.page || 1));
  searchParams.set("page_size", String(params.itemsPerPage || 50));

  // Sorting (formato Django: ordering=field ou ordering=-field para desc)
  if (params.sortBy) {
    if (Array.isArray(params.sortBy) && Array.isArray(params.sortOrder)) {
      const ordering = params.sortBy
        .map((field, index) => {
          const order = params.sortOrder?.[index] || "asc";
          return order === "desc" ? `-${field}` : field;
        })
        .join(",");
      searchParams.set("ordering", ordering);
    } else if (typeof params.sortBy === "string") {
      const order = (params.sortOrder as string) || "asc";
      const ordering = order === "desc" ? `-${params.sortBy}` : params.sortBy;
      searchParams.set("ordering", ordering);
    }
  }

  // Busca global
  if (params.searchQuery) {
    searchParams.set("search", params.searchQuery);
  }

  // Filtros por coluna
  if (params.columnFilters) {
    Object.entries(params.columnFilters).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== "") {
        searchParams.set(key, String(value));
      }
    });
  }

  return searchParams;
}

/**
 * Constrói query parameters no formato genérico Node.js/Express.
 *
 * Formato comum:
 * - `page` (1-based)
 * - `limit`
 * - `sort=field` ou `sort=-field` (desc)
 *
 * @param params - Parâmetros do TorqDataTable
 * @returns URLSearchParams formatado para Node.js/Express
 */
export function buildNodeQueryParams(
  params: FetchDataParams
): URLSearchParams {
  const searchParams = new URLSearchParams();

  // Paginação (Node.js geralmente usa 1-based)
  searchParams.set("page", String(params.page || 1));
  searchParams.set("limit", String(params.itemsPerPage || 50));

  // Sorting (formato comum: sort=field ou sort=-field para desc)
  if (params.sortBy) {
    if (Array.isArray(params.sortBy) && Array.isArray(params.sortOrder)) {
      const sort = params.sortBy
        .map((field, index) => {
          const order = params.sortOrder?.[index] || "asc";
          return order === "desc" ? `-${field}` : field;
        })
        .join(",");
      searchParams.set("sort", sort);
    } else if (typeof params.sortBy === "string") {
      const order = (params.sortOrder as string) || "asc";
      const sort = order === "desc" ? `-${params.sortBy}` : params.sortBy;
      searchParams.set("sort", sort);
    }
  }

  // Busca global
  if (params.searchQuery) {
    searchParams.set("q", params.searchQuery);
  }

  // Filtros por coluna
  if (params.columnFilters) {
    Object.entries(params.columnFilters).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== "") {
        searchParams.set(key, String(value));
      }
    });
  }

  return searchParams;
}

