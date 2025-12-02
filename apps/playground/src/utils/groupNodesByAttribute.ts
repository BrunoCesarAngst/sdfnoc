// src/utils/groupNodesByAttribute.ts

/**
 * HELPER: Agrupamento de Nós por Atributo
 *
 * Este arquivo é responsável por criar uma "visão derivada" da árvore de regras,
 * agrupando nós que usam o mesmo atributo.
 *
 * IMPORTANTE: Este helper NÃO modifica a estrutura da árvore original.
 * Ele apenas cria uma nova forma de visualizar os dados existentes.
 */

/**
 * Interface que representa um nó da árvore de regras.
 * Esta interface é compatível com RuleTreeNode do EditorRegrasPage.
 */
export interface RuleTreeNode {
  id: string;
  label: string;
  tipo:
    | "ExpressaoCondicional"
    | "Atribuicao"
    | "Restricao"
    | "Iteracao"
    | "DefinicaoTabela"
    | "DefinicaoEstadosPossiveis"
    | "bloco";
  icon: string;
  comentario?: string | null;
  comentado?: boolean;
  children?: RuleTreeNode[];
  // Metadados de atributo
  atributoId?: number | string;
  atributoNome?: string;
  atributoNome2?: string;
  atributoTipo?: string | null;
  // Outros campos
  valor?: string | { de?: string; ate?: string } | unknown;
  valores?: string[];
  operador?: string;
  estadoPadrao?: string | null;
  condicao?: string;
  tabelaId?: number | string;
  tabelaNome?: string;
  tabelaCodigo?: string | number;
  tabelaReferencia?: string | null;
  de?: string;
  ate?: string;
}

/**
 * Interface que representa um "cluster" de nós agrupados por atributo.
 *
 * Um cluster é um conjunto de todos os nós que usam o mesmo atributo.
 * Por exemplo: todos os nós que usam o atributo "Idade" estarão em um único cluster.
 */
export interface AttributeRuleCluster {
  atributoId: string | number; // ID único do atributo
  atributoNome: string; // Nome do atributo (ex: "Cliente.Idade")
  atributoTipo?: string | null; // Tipo do atributo (ex: "INTEGER", "STRING")
  nodes: RuleTreeNode[]; // Lista de todos os nós que usam esse atributo
}

/**
 * Extrai os atributos associados a um nó específico.
 *
 * EXPLICAÇÃO SIMPLES:
 * Pega um nó e verifica quais atributos ele usa.
 * Hoje, a maioria dos nós usa apenas 1 atributo, mas este código já está preparado
 * para o futuro, caso precisemos suportar nós que usam múltiplos atributos.
 *
 * @param node - O nó a ser analisado
 * @returns Array de atributos encontrados (normalmente 0 ou 1 item)
 */
export function extractAttributesFromNode(
  node: RuleTreeNode,
): { atributoId: string | number; atributoNome: string; atributoTipo?: string | null }[] {
  // Se o nó não tem atributoId nem atributoNome, retorna array vazio
  if (node.atributoId == null && !node.atributoNome) {
    return [];
  }

  // Usa atributoId se existir, senão usa atributoNome como ID
  const id = node.atributoId ?? node.atributoNome ?? "";
  // Usa atributoNome se existir, senão converte o ID para string
  const nome = node.atributoNome ?? String(node.atributoId ?? "");

  // Retorna um array com o atributo encontrado
  return [
    {
      atributoId: id,
      atributoNome: nome,
      atributoTipo: node.atributoTipo ?? null,
    },
  ];
}

/**
 * Agrupa nós da árvore por atributo.
 *
 * EXPLICAÇÃO SIMPLES:
 * Imagine que você tem uma lista de tarefas e quer separar:
 * - Todas as tarefas sobre "compras"
 * - Todas as tarefas sobre "trabalho"
 * - Todas as tarefas sobre "estudos"
 *
 * Este função faz exatamente isso, mas com nós de regras e atributos.
 *
 * COMO FUNCIONA:
 * 1. Percorre toda a árvore (incluindo nós dentro de nós)
 * 2. Para cada nó, verifica qual atributo ele usa
 * 3. Coloca esse nó no "grupo" (cluster) do atributo correspondente
 * 4. Retorna uma lista de grupos ordenados alfabeticamente
 *
 * IMPORTANTE: A árvore original NÃO é modificada. Estamos apenas criando
 * uma nova forma de visualizar os mesmos dados.
 *
 * @param nodes - Array de nós da raiz da árvore
 * @returns Array de clusters (grupos) organizados por atributo
 */
export function groupNodesByAttribute(nodes: RuleTreeNode[]): AttributeRuleCluster[] {
  // Map para armazenar clusters por atributoId
  // Usamos Map porque é mais eficiente para buscar/adicionar items
  const map = new Map<string | number, AttributeRuleCluster>();

  /**
   * Função interna recursiva que percorre todos os nós
   *
   * RECURSIVA significa que ela chama a si mesma para processar nós filhos.
   * É como quando você abre uma gaveta e encontra uma caixa, abre a caixa
   * e encontra outra caixa menor, e assim por diante.
   */
  const visit = (nodeList: RuleTreeNode[]) => {
    for (const node of nodeList) {
      // Extrai atributos deste nó
      const attrs = extractAttributesFromNode(node);

      // Para cada atributo encontrado
      for (const attr of attrs) {
        const key = attr.atributoId;

        // Busca se já existe um cluster para este atributo
        let cluster = map.get(key);

        // Se não existe, cria um novo cluster
        if (!cluster) {
          cluster = {
            atributoId: attr.atributoId,
            atributoNome: attr.atributoNome,
            atributoTipo: attr.atributoTipo ?? null,
            nodes: [],
          };
          map.set(key, cluster);
        }

        // Adiciona o nó atual ao cluster
        cluster.nodes.push(node);
      }

      // Se este nó tem filhos, processa eles também (recursão)
      if (node.children?.length) {
        visit(node.children);
      }
    }
  };

  // Inicia o processamento a partir dos nós raiz
  visit(nodes);

  // Converte o Map para Array e ordena alfabeticamente por nome do atributo
  return Array.from(map.values()).sort((a, b) =>
    String(a.atributoNome).localeCompare(String(b.atributoNome)),
  );
}
