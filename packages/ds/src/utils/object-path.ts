/**
 * Obtém um valor de um objeto usando um caminho de propriedades aninhadas
 * Exemplo: getValueByPath(obj, "modulos.mecanicos[0].nome")
 */
export function getValueByPath(obj: unknown, path: string): unknown {
  const keys = path.split(".");
  let value: unknown = obj;

  for (const key of keys) {
    if (value === null || value === undefined) return undefined;

    if (key.includes("[")) {
      const [arrayKey, indexStr] = key.split("[");
      const index = parseInt(indexStr.replace("]", ""), 10);
      value = (value as Record<string, unknown>)[arrayKey];
      if (Array.isArray(value)) {
        value = value[index];
      }
    } else {
      value = (value as Record<string, unknown>)[key];
    }
  }

  return value;
}

/**
 * Define um valor em um objeto usando um caminho de propriedades aninhadas
 * Exemplo: setValueByPath(obj, "modulos.mecanicos[0].nome", "Novo Nome")
 */
export function setValueByPath(obj: Record<string, unknown>, path: string, value: unknown): void {
  const keys = path.split(".");
  let current: Record<string, unknown> = obj;

  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i];

    if (key.includes("[")) {
      const [arrayKey, indexStr] = key.split("[");
      const index = parseInt(indexStr.replace("]", ""), 10);

      if (!current[arrayKey]) {
        current[arrayKey] = [];
      }

      const arr = current[arrayKey] as unknown[];
      if (!arr[index]) {
        arr[index] = {};
      }

      current = arr[index] as Record<string, unknown>;
    } else {
      if (!current[key]) {
        current[key] = {};
      }
      current = current[key] as Record<string, unknown>;
    }
  }

  const lastKey = keys[keys.length - 1];

  if (lastKey.includes("[")) {
    const [arrayKey, indexStr] = lastKey.split("[");
    const index = parseInt(indexStr.replace("]", ""), 10);

    if (!current[arrayKey]) {
      current[arrayKey] = [];
    }

    const arr = current[arrayKey] as unknown[];
    arr[index] = value;
  } else {
    current[lastKey] = value;
  }
}
