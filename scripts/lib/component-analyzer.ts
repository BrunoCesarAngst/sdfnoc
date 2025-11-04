import { parse as parseSFC, type SFCDescriptor } from "@vue/compiler-sfc";
import { readFileSync, existsSync, readdirSync } from "fs";
import { resolve, dirname, basename } from "path";
import * as ts from "typescript";

export interface ComponentProp {
  name: string;
  type: string;
  optional: boolean;
  defaultValue?: any;
  description?: string;
  unionTypes?: string[];
}

export interface ComponentEmit {
  name: string;
  args?: string[];
}

export interface ComponentInfo {
  name: string;
  filePath: string;
  props: ComponentProp[];
  emits: ComponentEmit[];
  hasModelValue: boolean;
}

/**
 * Analisa um componente Vue e extrai informações sobre props, emits e tipos
 */
export function analyzeComponent(filePath: string): ComponentInfo | null {
  if (!existsSync(filePath)) {
    return null;
  }

  const content = readFileSync(filePath, "utf-8");
  const { descriptor, errors } = parseSFC(content);

  if (errors.length > 0) {
    console.warn(`Erros ao analisar ${filePath}:`, errors);
    return null;
  }

  const componentName = basename(filePath, ".vue");
  const scriptSetup = descriptor.scriptSetup?.content || "";
  const script = descriptor.script?.content || "";

  // Prioriza scriptSetup sobre script
  const scriptContent = scriptSetup || script;

  if (!scriptContent) {
    return null;
  }

  // Extrair props
  const props = extractProps(scriptContent, filePath);

  // Extrair emits
  const emits = extractEmits(scriptContent);

  // Verificar se tem v-model (modelValue)
  const hasModelValue = props.some((p) => p.name === "modelValue");

  return {
    name: componentName,
    filePath,
    props,
    emits,
    hasModelValue,
  };
}

/**
 * Extrai props do script do componente
 */
function extractProps(scriptContent: string, filePath: string): ComponentProp[] {
  const props: ComponentProp[] = [];

  // Procurar por defineProps ou withDefaults(defineProps
  const propsMatch =
    scriptContent.match(/withDefaults\s*\(\s*defineProps\s*<([^>]+)>\s*\(\s*\)\s*,\s*({[^}]+})\s*\)/s) ||
    scriptContent.match(/defineProps\s*<([^>]+)>\s*\(\s*\)/s) ||
    scriptContent.match(/defineProps\s*<({[^}]+})>\s*\(\s*\)/s);

  if (!propsMatch) {
    return props;
  }

  // Extrair defaults se existirem
  const defaultsMatch = scriptContent.match(/withDefaults\s*\([^,]+,?\s*({[^}]+})\s*\)/s);
  const defaultsStr = defaultsMatch ? defaultsMatch[1] : "{}";

  // Extrair interface/tipo de props
  const propsTypeStr = propsMatch[1] || propsMatch[0];

  // Parsear defaults
  const defaults: Record<string, any> = {};
  try {
    // Tenta extrair defaults de forma mais robusta
    const defaultsRegex = /(\w+):\s*([^,\n}]+)/g;
    let match;
    while ((match = defaultsRegex.exec(defaultsStr)) !== null) {
      const key = match[1].trim();
      let value = match[2].trim();

      // Remove vírgulas finais
      value = value.replace(/,$/, "");

      // Tenta parsear valores
      if (value === "true") defaults[key] = true;
      else if (value === "false") defaults[key] = false;
      else if (value === "null" || value === "undefined") defaults[key] = null;
      else if (/^\d+$/.test(value)) defaults[key] = Number(value);
      else if (/^['"](.*)['"]$/.test(value)) {
        defaults[key] = value.slice(1, -1); // Remove aspas
      } else if (value.startsWith("()")) {
        defaults[key] = []; // Função que retorna array vazio
      } else {
        defaults[key] = value;
      }
    }
  } catch (e) {
    // Ignora erros de parsing
  }

  // Extrair propriedades da interface
  const propMatches = propsTypeStr.matchAll(/(\w+)\s*\??\s*:\s*([^;,\n}]+)/g);

  for (const match of propMatches) {
    const name = match[1].trim();
    let typeStr = match[2].trim();
    const optional = match[0].includes("?");
    const commentMatch = scriptContent.match(
      new RegExp(`/\\*\\*\\s*\\*?\\s*([^\\*]+)\\s*\\*/[^]*?(?:${name}\\s*[?:])`, "s")
    );

    let description = "";
    if (commentMatch) {
      description = commentMatch[1].trim();
    }

    // Detectar union types
    let unionTypes: string[] | undefined;
    if (typeStr.includes("|")) {
      unionTypes = typeStr
        .split("|")
        .map((t) => t.trim().replace(/['"]/g, ""))
        .filter((t) => t);
    }

    // Normalizar tipo
    if (unionTypes && unionTypes.length > 0) {
      typeStr = unionTypes.join(" | ");
    }

    // Mapear tipos TypeScript para tipos mais simples
    let normalizedType = typeStr
      .replace(/\s+/g, " ")
      .replace(/Array<([^>]+)>/g, "Array<$1>")
      .replace(/Record<[^>]+>/g, "object")
      .trim();

    props.push({
      name,
      type: normalizedType,
      optional,
      defaultValue: defaults[name],
      description,
      unionTypes,
    });
  }

  return props;
}

/**
 * Extrai emits do script do componente
 */
function extractEmits(scriptContent: string): ComponentEmit[] {
  const emits: ComponentEmit[] = [];

  // Procurar por defineEmits
  const emitsMatch = scriptContent.match(/defineEmits\s*<\s*\{([^}]+)\}\s*>/s);

  if (!emitsMatch) {
    return emits;
  }

  const emitsContent = emitsMatch[1];

  // Extrair cada emit: (e: 'eventName', ...args)
  const emitRegex = /\([^)]*['"]([^'"]+)['"][^)]*\)/g;
  let match;

  while ((match = emitRegex.exec(emitsContent)) !== null) {
    const eventName = match[1];
    emits.push({
      name: eventName,
    });
  }

  return emits;
}

/**
 * Escaneia diretório de componentes e retorna informações de todos
 */
export function scanComponents(componentsDir: string): ComponentInfo[] {
  const components: ComponentInfo[] = [];

  if (!existsSync(componentsDir)) {
    return components;
  }

  const files = readdirSync(componentsDir);

  for (const file of files) {
    if (!file.endsWith(".vue")) continue;

    const filePath = resolve(componentsDir, file);
    const info = analyzeComponent(filePath);

    if (info) {
      components.push(info);
    }
  }

  return components;
}
