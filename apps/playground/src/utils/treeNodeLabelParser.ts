/**
 * Utilitário para parsing e construção de labels de nós da árvore de regras
 * Suporta edição inline segmentada para diferentes tipos de nós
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
  // Metadados extras
  atributoId?: number | string;
  atributoNome?: string;
  atributoNome2?: string; // Segundo atributo opcional para restrição
  atributoTipo?: string | null;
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

export interface ParsedFields {
  atributoNome?: string;
  atributoNome2?: string; // Segundo atributo opcional para restrição
  operador?: string;
  valor?: string;
  valores?: string[];
  de?: string;
  ate?: string;
}

/**
 * Operadores permitidos por tipo de nó
 */
export const OPERADORES_POR_TIPO: Record<string, string[]> = {
  ExpressaoCondicional: ["==", "!=", ">", "<", ">=", "<=", "IN", "NOT IN"],
  Restricao: ["=", "!=", ">", "<", ">=", "<=", "IN", "NIN"],
  DefinicaoEstadosPossiveis: ["=", "+"],
};

/**
 * Verifica se um tipo de nó suporta edição segmentada
 */
export function isSegmentedEditable(tipo: RuleTreeNode["tipo"]): boolean {
  return [
    "Atribuicao",
    "ExpressaoCondicional",
    "Restricao",
    "DefinicaoEstadosPossiveis",
    "Iteracao",
  ].includes(tipo);
}

/**
 * Retorna quais campos são editáveis para um tipo de nó
 */
export function getEditableFields(tipo: RuleTreeNode["tipo"]): string[] {
  switch (tipo) {
    case "Atribuicao":
      return ["atributoNome", "valor"];
    case "ExpressaoCondicional":
      return ["atributoNome", "operador", "valor"];
    case "Restricao":
      return ["atributoNome", "operador", "atributoNome2", "valor"];
    case "DefinicaoEstadosPossiveis":
      return ["atributoNome", "operador", "valores"];
    case "Iteracao":
      return ["de", "ate"];
    default:
      return [];
  }
}

/**
 * Extrai campos editáveis de um nó, priorizando campos diretos sobre parsing do label
 */
export function parseNodeLabel(node: RuleTreeNode): ParsedFields {
  const fields: ParsedFields = {};

  switch (node.tipo) {
    case "Atribuicao": {
      // Priorizar campos diretos do nó
      if (node.atributoNome !== undefined) {
        fields.atributoNome = node.atributoNome;
      }
      if (node.valor !== undefined && typeof node.valor === "string") {
        fields.valor = node.valor;
      }

      // Fallback: parsing do label se campos não estiverem disponíveis
      if (!fields.atributoNome || !fields.valor) {
        const match = node.label.match(/^(.+?)\s*=\s*(.+)$/);
        if (match) {
          fields.atributoNome = fields.atributoNome || match[1].trim();
          fields.valor = fields.valor || match[2].trim();
        }
      }
      break;
    }

    case "ExpressaoCondicional": {
      // Priorizar campos diretos
      if (node.atributoNome !== undefined) {
        fields.atributoNome = node.atributoNome;
      }
      if (node.operador !== undefined) {
        fields.operador = node.operador;
      }
      if (node.valor !== undefined && typeof node.valor === "string") {
        fields.valor = node.valor;
      }

      // Fallback: parsing do label
      if (!fields.atributoNome || !fields.operador || !fields.valor) {
        // Remove "Se " do início se presente
        const labelText = node.label.replace(/^Se\s+/, "").trim();

        // Tenta encontrar padrão: atributo operador valor
        const operadores = OPERADORES_POR_TIPO.ExpressaoCondicional;
        for (const op of operadores) {
          const regex = new RegExp(
            `^(.+?)\\s+${op.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s+(.+)$`,
          );
          const match = labelText.match(regex);
          if (match) {
            fields.atributoNome = fields.atributoNome || match[1].trim();
            fields.operador = fields.operador || op;
            fields.valor = fields.valor || match[2].trim();
            break;
          }
        }

        // Se não encontrou padrão, assume que é apenas valor (sem atributo)
        if (!fields.valor) {
          fields.valor = labelText;
        }
      }
      break;
    }

    case "Restricao": {
      // Priorizar campos diretos
      if (node.atributoNome !== undefined) {
        fields.atributoNome = node.atributoNome;
      }
      if (node.atributoNome2 !== undefined) {
        fields.atributoNome2 = node.atributoNome2;
      }
      if (node.operador !== undefined) {
        fields.operador = node.operador;
      }
      if (node.valor !== undefined && typeof node.valor === "string") {
        fields.valor = node.valor;
      }

      // Fallback: parsing do label apenas se campos essenciais estiverem faltando
      // Se já temos atributoNome2 definido, não fazer parsing do valor (pode estar vazio)
      const temAtributoNome2 = fields.atributoNome2 || node.atributoNome2;

      // Se já temos todos os campos necessários (incluindo atributoNome2 quando presente), não fazer parsing
      if (temAtributoNome2 && fields.atributoNome && fields.operador) {
        // Já temos tudo necessário, não fazer parsing - valor pode estar vazio quando há atributoNome2
      } else if (!fields.atributoNome || !fields.operador || (!temAtributoNome2 && !fields.valor)) {
        const operadores = OPERADORES_POR_TIPO.Restricao;
        for (const op of operadores) {
          // Tenta primeiro o formato com segundo atributo: atributo1 op atributo2 [valor]
          const regexComSegundoAtributo = new RegExp(
            `^(.+?)\\s+${op.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s+(.+?)(?:\\s+(.+))?$`,
          );
          const matchComSegundo = node.label.match(regexComSegundoAtributo);
          if (matchComSegundo && matchComSegundo[3]) {
            // Tem 3 grupos: atributo1, atributo2, valor
            fields.atributoNome = fields.atributoNome || matchComSegundo[1].trim();
            fields.operador = fields.operador || op;
            const segundoGrupo = matchComSegundo[2].trim();
            const terceiroGrupo = matchComSegundo[3].trim();
            // Se parece com um atributo (contém colchetes ou é um nome), é atributoNome2
            if (segundoGrupo.match(/\[.*\]/) || segundoGrupo.match(/^[A-Za-z_][A-Za-z0-9_]*$/)) {
              fields.atributoNome2 = fields.atributoNome2 || segundoGrupo;
              fields.valor = fields.valor || terceiroGrupo;
            } else {
              fields.valor = fields.valor || segundoGrupo;
            }
            break;
          } else if (matchComSegundo && !matchComSegundo[3]) {
            // Tem apenas 2 grupos: atributo1, atributo2 (sem valor)
            fields.atributoNome = fields.atributoNome || matchComSegundo[1].trim();
            fields.operador = fields.operador || op;
            const segundoGrupo = matchComSegundo[2].trim();
            // Se parece com um atributo, é atributoNome2 (sem valor)
            if (segundoGrupo.match(/\[.*\]/) || segundoGrupo.match(/^[A-Za-z_][A-Za-z0-9_]*$/)) {
              fields.atributoNome2 = fields.atributoNome2 || segundoGrupo;
              // Não definir valor se for atributoNome2
            } else {
              // Se não parece atributo, é valor (formato simples)
              fields.valor = fields.valor || segundoGrupo;
            }
            break;
          }

          // Formato simples: atributo1 op valor
          // Só usar este formato se NÃO tiver atributoNome2 definido
          if (!temAtributoNome2) {
            const regex = new RegExp(
              `^(.+?)\\s+${op.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s+(.+)$`,
            );
            const match = node.label.match(regex);
            if (match) {
              fields.atributoNome = fields.atributoNome || match[1].trim();
              fields.operador = fields.operador || op;
              fields.valor = fields.valor || match[2].trim();
              break;
            }
          }
        }
      }
      break;
    }

    case "DefinicaoEstadosPossiveis": {
      // Priorizar campos diretos
      if (node.atributoNome !== undefined) {
        fields.atributoNome = node.atributoNome;
      }
      if (node.operador !== undefined) {
        fields.operador = node.operador;
      }
      if (node.valores !== undefined && Array.isArray(node.valores)) {
        fields.valores = node.valores;
      }

      // Fallback: parsing do label
      if (!fields.atributoNome || !fields.operador || !fields.valores) {
        const operadores = OPERADORES_POR_TIPO.DefinicaoEstadosPossiveis;
        for (const op of operadores) {
          const regex = new RegExp(
            `^(.+?)\\s+${op.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s+(.+)$`,
          );
          const match = node.label.match(regex);
          if (match) {
            fields.atributoNome = fields.atributoNome || match[1].trim();
            fields.operador = fields.operador || op;
            // Valores são separados por vírgula
            fields.valores =
              fields.valores ||
              match[2]
                .split(",")
                .map((v) => v.trim())
                .filter(Boolean);
            break;
          }
        }
      }
      break;
    }

    case "Iteracao": {
      // Priorizar campos diretos
      if (node.de !== undefined) {
        fields.de = node.de;
      }
      if (node.ate !== undefined) {
        fields.ate = node.ate;
      }

      // Fallback: parsing do label "Iterar de X até Y"
      if (!fields.de || !fields.ate) {
        const match = node.label.match(/^Iterar\s+de\s+(.+?)\s+até\s+(.+)$/i);
        if (match) {
          fields.de = fields.de || match[1].trim();
          fields.ate = fields.ate || match[2].trim();
        }
      }
      break;
    }
  }

  return fields;
}

/**
 * Reconstrói o label de um nó a partir dos campos editados
 */
export function buildNodeLabel(node: RuleTreeNode, fields: ParsedFields): string {
  switch (node.tipo) {
    case "Atribuicao": {
      const atributoNome = fields.atributoNome || node.atributoNome || "";
      const valor = fields.valor || (typeof node.valor === "string" ? node.valor : "");
      return `${atributoNome} = ${valor}`;
    }

    case "ExpressaoCondicional": {
      const atributoNome = fields.atributoNome || node.atributoNome;
      const operador = fields.operador || node.operador || "==";
      const valor = fields.valor || (typeof node.valor === "string" ? node.valor : "");

      if (atributoNome) {
        const trecho = `${atributoNome} ${operador} ${valor}`;
        return trecho.startsWith("Se") ? trecho : `Se ${trecho}`;
      } else {
        // Sem atributo, apenas valor
        const trecho = valor;
        return trecho.startsWith("Se") ? trecho : `Se ${trecho}`;
      }
    }

    case "Restricao": {
      const atributoNome = fields.atributoNome || node.atributoNome || "";
      const operador = fields.operador || node.operador || "=";
      const atributoNome2 = fields.atributoNome2;
      const valor = fields.valor || (typeof node.valor === "string" ? node.valor : "");

      // Se tiver segundo atributo, inclui no label
      if (atributoNome2) {
        // Se houver valor, inclui; caso contrário, apenas atributoNome operador atributoNome2
        if (valor) {
          return `${atributoNome} ${operador} ${atributoNome2} ${valor}`;
        }
        return `${atributoNome} ${operador} ${atributoNome2}`;
      }
      return `${atributoNome} ${operador} ${valor}`;
    }

    case "DefinicaoEstadosPossiveis": {
      const atributoNome = fields.atributoNome || node.atributoNome || "";
      const operador = fields.operador || node.operador || "=";
      const valores = fields.valores || node.valores || [];
      return `${atributoNome} ${operador} ${valores.join(", ")}`;
    }

    case "Iteracao": {
      const de = fields.de || node.de || "";
      const ate = fields.ate || node.ate || "";
      return `Iterar de ${de} até ${ate}`;
    }

    default:
      return node.label;
  }
}

/**
 * Valida um campo específico para um tipo de nó
 */
export function validateField(
  node: RuleTreeNode,
  field: string,
  value: string | string[] | undefined,
): { valid: boolean; message?: string } {
  const tipo = node.tipo;

  // Validação de operador
  if (field === "operador" && typeof value === "string") {
    const operadoresPermitidos = OPERADORES_POR_TIPO[tipo];
    if (operadoresPermitidos && !operadoresPermitidos.includes(value)) {
      return {
        valid: false,
        message: `Operador "${value}" não é permitido. Use: ${operadoresPermitidos.join(", ")}`,
      };
    }
  }

  // Validação de campos obrigatórios
  switch (tipo) {
    case "Atribuicao":
      if (field === "atributoNome" && (!value || (typeof value === "string" && !value.trim()))) {
        return { valid: false, message: "Atributo nome é obrigatório" };
      }
      if (field === "valor" && (!value || (typeof value === "string" && !value.trim()))) {
        return { valid: false, message: "Valor é obrigatório" };
      }
      break;

    case "ExpressaoCondicional":
      if (field === "operador" && (!value || (typeof value === "string" && !value.trim()))) {
        return { valid: false, message: "Operador é obrigatório" };
      }
      if (field === "valor" && (!value || (typeof value === "string" && !value.trim()))) {
        return { valid: false, message: "Valor é obrigatório" };
      }
      // atributoNome é opcional para expressão
      break;

    case "Restricao":
      if (field === "atributoNome" && (!value || (typeof value === "string" && !value.trim()))) {
        return { valid: false, message: "Atributo nome é obrigatório" };
      }
      if (field === "operador" && (!value || (typeof value === "string" && !value.trim()))) {
        return { valid: false, message: "Operador é obrigatório" };
      }
      // Valor é obrigatório apenas se não houver atributoNome2
      // Se houver atributoNome2, o valor pode ser vazio (formato: atributo1 op atributo2)
      if (field === "valor") {
        // Verificar se há atributoNome2 no contexto (precisamos passar o nó completo ou os campos)
        // Por enquanto, vamos tornar valor opcional quando há atributoNome2
        // A validação completa será feita em validateAllFields
      }
      break;

    case "DefinicaoEstadosPossiveis":
      if (field === "atributoNome" && (!value || (typeof value === "string" && !value.trim()))) {
        return { valid: false, message: "Atributo nome é obrigatório" };
      }
      if (field === "operador" && (!value || (typeof value === "string" && !value.trim()))) {
        return { valid: false, message: "Operador é obrigatório" };
      }
      if (field === "valores" && (!Array.isArray(value) || value.length === 0)) {
        return { valid: false, message: "Pelo menos um valor é obrigatório" };
      }
      break;

    case "Iteracao":
      if (field === "de" && (!value || (typeof value === "string" && !value.trim()))) {
        return { valid: false, message: "Valor inicial é obrigatório" };
      }
      if (field === "ate" && (!value || (typeof value === "string" && !value.trim()))) {
        return { valid: false, message: "Valor final é obrigatório" };
      }
      break;
  }

  return { valid: true };
}

/**
 * Valida todos os campos editáveis de um nó
 */
export function validateAllFields(
  node: RuleTreeNode,
  fields: ParsedFields,
): {
  valid: boolean;
  errors: Record<string, string>;
} {
  const errors: Record<string, string> = {};
  const editableFields = getEditableFields(node.tipo);

  // Validação especial para restrição: valor é opcional se houver atributoNome2
  if (node.tipo === "Restricao") {
    // Validar atributoNome (obrigatório)
    if (!fields.atributoNome || !fields.atributoNome.trim()) {
      errors.atributoNome = "Atributo nome é obrigatório";
    }

    // Validar operador (obrigatório)
    if (!fields.operador || !fields.operador.trim()) {
      errors.operador = "Operador é obrigatório";
    }

    // Validar valor: obrigatório apenas se NÃO houver atributoNome2
    // Se houver atributoNome2, o valor pode ser vazio (formato: atributo1 op atributo2)
    if (!fields.atributoNome2 || !fields.atributoNome2.trim()) {
      // Sem atributoNome2, valor é obrigatório
      if (!fields.valor || !fields.valor.trim()) {
        errors.valor = "Valor é obrigatório";
      }
    }
    // Se houver atributoNome2, valor é opcional (pode estar vazio)

    // Validar operador está na lista permitida
    if (fields.operador) {
      const operadoresPermitidos = OPERADORES_POR_TIPO.Restricao;
      if (!operadoresPermitidos.includes(fields.operador)) {
        errors.operador = `Operador "${fields.operador}" não é permitido. Use: ${operadoresPermitidos.join(", ")}`;
      }
    }
  } else {
    // Validação padrão para outros tipos
    for (const field of editableFields) {
      const value = fields[field as keyof ParsedFields];
      const validation = validateField(node, field, value as string | string[] | undefined);
      if (!validation.valid && validation.message) {
        errors[field] = validation.message;
      }
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
