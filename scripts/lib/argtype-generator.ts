import { ComponentProp } from "./component-analyzer";

export interface StorybookArgType {
  control?: {
    type: string;
    options?: string[];
    min?: number;
    max?: number;
    step?: number;
  };
  description?: string;
  table?: {
    type?: { summary: string };
    defaultValue?: { summary: string };
    category?: string;
  };
}

/**
 * Gera argTypes do Storybook baseado nas props do componente
 */
export function generateArgTypes(props: ComponentProp[]): Record<string, StorybookArgType> {
  const argTypes: Record<string, StorybookArgType> = {};

  for (const prop of props) {
    const argType: StorybookArgType = {
      description: prop.description || `Propriedade ${prop.name}`,
      table: {
        type: { summary: prop.type },
        ...(prop.defaultValue !== undefined && {
          defaultValue: { summary: formatDefaultValue(prop.defaultValue) },
        }),
      },
    };

    // Mapear tipo para controle do Storybook
    const control = mapTypeToControl(prop);
    if (control) {
      argType.control = control;
    }

    // Categorias especiais
    if (prop.name === "modelValue" || prop.name.startsWith("update:")) {
      argType.table!.category = "v-model";
    }

    // Eventos são tratados separadamente
    if (prop.name.startsWith("on")) {
      argType.table!.category = "events";
    }

    argTypes[prop.name] = argType;
  }

  return argTypes;
}

/**
 * Mapeia tipo TypeScript para controle do Storybook
 */
function mapTypeToControl(prop: ComponentProp): StorybookArgType["control"] | undefined {
  const type = prop.type.toLowerCase();
  const name = prop.name.toLowerCase();

  // Boolean
  if (type === "boolean" || type.includes("boolean")) {
    return { type: "boolean" };
  }

  // Number
  if (type === "number" || type.includes("number")) {
    const control: StorybookArgType["control"] = { type: "number" };

    // Adicionar limites comuns
    if (name.includes("size") || name.includes("height") || name.includes("width")) {
      control.min = 0;
      control.max = 1000;
      control.step = 1;
    } else if (name.includes("opacity")) {
      control.min = 0;
      control.max = 1;
      control.step = 0.1;
    }

    return control;
  }

  // String com union types (select)
  if (prop.unionTypes && prop.unionTypes.length > 0 && prop.unionTypes.length <= 10) {
    return {
      type: "select",
      options: prop.unionTypes.filter((t) => !t.includes("null") && !t.includes("undefined")),
    };
  }

  // String com union types grandes ou complexas (text)
  if (type === "string" || type.includes("string")) {
    // Se tem union types, pode ser select ou text
    if (prop.unionTypes && prop.unionTypes.length > 0 && prop.unionTypes.length <= 10) {
      return {
        type: "select",
        options: prop.unionTypes.filter((t) => !t.includes("null") && !t.includes("undefined")),
      };
    }
    return { type: "text" };
  }

  // Array (pode ser um select se for pequeno)
  if (type.includes("array") || type.includes("[]")) {
    // Arrays complexos não têm controle direto
    return undefined;
  }

  // Object/Record
  if (type.includes("object") || type.includes("record")) {
    return undefined; // Objetos complexos não têm controle direto
  }

  // Date
  if (type.includes("date")) {
    return { type: "date" };
  }

  // Por padrão, não define controle
  return undefined;
}

/**
 * Formata valor padrão para exibição no Storybook
 */
function formatDefaultValue(value: any): string {
  if (value === null || value === undefined) {
    return String(value);
  }

  if (typeof value === "string") {
    return `"${value}"`;
  }

  if (typeof value === "boolean") {
    return String(value);
  }

  if (typeof value === "number") {
    return String(value);
  }

  if (Array.isArray(value)) {
    return `[]`;
  }

  if (typeof value === "object") {
    return `{}`;
  }

  if (typeof value === "function") {
    return `() => {}`;
  }

  return String(value);
}

/**
 * Gera args padrão para uma story baseado nas props
 */
export function generateDefaultArgs(props: ComponentProp[]): Record<string, any> {
  const args: Record<string, any> = {};

  for (const prop of props) {
    // Pula eventos e props internas
    if (prop.name.startsWith("on") || prop.name.startsWith("update:")) {
      continue;
    }

    // Usa valor padrão se existir
    if (prop.defaultValue !== undefined) {
      args[prop.name] = prop.defaultValue;
    } else if (prop.optional) {
      // Prop opcional sem default pode ser undefined
      continue;
    } else {
      // Prop obrigatória sem default - usar valor sensato baseado no tipo
      args[prop.name] = getSensibleDefault(prop);
    }
  }

  return args;
}

/**
 * Retorna um valor padrão sensato baseado no tipo
 */
function getSensibleDefault(prop: ComponentProp): any {
  const type = prop.type.toLowerCase();

  if (type.includes("boolean")) {
    return false;
  }

  if (type.includes("number")) {
    return 0;
  }

  if (type.includes("string")) {
    if (prop.unionTypes && prop.unionTypes.length > 0) {
      return prop.unionTypes[0].replace(/['"]/g, "");
    }
    return "";
  }

  if (type.includes("array")) {
    return [];
  }

  if (type.includes("object") || type.includes("record")) {
    return {};
  }

  return null;
}
