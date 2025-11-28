/**
 * Utilitário para mapeamento e migração de tipos de instruções
 * Converte tipos antigos (abreviados) para novos (completos) e vice-versa
 */

import type { RuleTreeNode } from "./treeNodeLabelParser";

/**
 * Mapeamento de tipos antigos (abreviados) para novos (completos)
 */
const MAPA_TIPOS_ANTIGOS_PARA_NOVOS: Record<string, string> = {
  expressao: "ExpressaoCondicional",
  tabela: "DefinicaoTabela",
  estados: "DefinicaoEstadosPossiveis",
  atribuicao: "Atribuicao",
  restricao: "Restricao",
  iteracao: "Iteracao",
  // bloco não muda, é tipo visual
  bloco: "bloco",
};

/**
 * Mapeamento de tipos novos (completos) para antigos (abreviados)
 */
const MAPA_TIPOS_NOVOS_PARA_ANTIGOS: Record<string, string> = {
  ExpressaoCondicional: "expressao",
  DefinicaoTabela: "tabela",
  DefinicaoEstadosPossiveis: "estados",
  Atribuicao: "atribuicao",
  Restricao: "restricao",
  Iteracao: "iteracao",
  bloco: "bloco",
};

/**
 * Tipos válidos novos (completos)
 */
export const TIPOS_VALIDOS_NOVOS = [
  "ExpressaoCondicional",
  "Atribuicao",
  "Restricao",
  "Iteracao",
  "DefinicaoTabela",
  "DefinicaoEstadosPossiveis",
  "bloco",
] as const;

/**
 * Tipos válidos antigos (abreviados)
 */
export const TIPOS_VALIDOS_ANTIGOS = [
  "expressao",
  "atribuicao",
  "restricao",
  "iteracao",
  "tabela",
  "estados",
  "bloco",
] as const;

/**
 * Mapeia um tipo antigo (abreviado) para o tipo novo (completo)
 * Se o tipo já for novo ou não existir no mapeamento, retorna o próprio tipo
 */
export function mapearTipoAntigoParaNovo(tipo: string): string {
  return MAPA_TIPOS_ANTIGOS_PARA_NOVOS[tipo] || tipo;
}

/**
 * Mapeia um tipo novo (completo) para o tipo antigo (abreviado)
 * Se o tipo já for antigo ou não existir no mapeamento, retorna o próprio tipo
 */
export function mapearTipoNovoParaAntigo(tipo: string): string {
  return MAPA_TIPOS_NOVOS_PARA_ANTIGOS[tipo] || tipo;
}

/**
 * Verifica se um nó precisa de migração (usa tipo antigo)
 */
export function precisaMigracao(nodo: RuleTreeNode): boolean {
  const tipo = nodo.tipo;
  // Se o tipo está na lista de tipos antigos, precisa migração
  return TIPOS_VALIDOS_ANTIGOS.includes(tipo as any);
}

/**
 * Migra um nó individual, convertendo seu tipo de antigo para novo
 * Também migra recursivamente os filhos
 */
export function migrarNo(nodo: RuleTreeNode): RuleTreeNode {
  const tipoMigrado = mapearTipoAntigoParaNovo(nodo.tipo);

  const nodoMigrado: RuleTreeNode = {
    ...nodo,
    tipo: tipoMigrado as any,
  };

  // Migrar filhos recursivamente se existirem
  if (nodo.children && nodo.children.length > 0) {
    nodoMigrado.children = nodo.children.map((filho) => migrarNo(filho));
  }

  return nodoMigrado;
}

/**
 * Migra uma árvore completa de nós, convertendo todos os tipos antigos para novos
 */
export function migrarArvore(arvore: RuleTreeNode[]): RuleTreeNode[] {
  return arvore.map((nodo) => migrarNo(nodo));
}

/**
 * Verifica se uma árvore precisa de migração
 */
export function arvorePrecisaMigracao(arvore: RuleTreeNode[]): boolean {
  return arvore.some((nodo) => precisaMigracao(nodo));
}
