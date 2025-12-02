/**
 * Exports centralizados de utilitários
 * Re-exporta todos os utilitários organizados por domínio
 */

// Helpers genéricos (mantidos na raiz)
export * from "./event-mapper";
export * from "./id-generator";
export * from "./object-path";
export * from "./text-normalize";

// Utilitários por domínio
export * from "./data-table";
export * from "./error";
export * from "./notifications";
export * from "./icons";
