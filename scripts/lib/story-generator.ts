import { ComponentInfo } from "./component-analyzer";
import { generateArgTypes, generateDefaultArgs } from "./argtype-generator";

export interface GeneratedStory {
  name: string;
  args: Record<string, any>;
  hasTests?: boolean;
}

/**
 * Gera código completo de uma story do Storybook
 */
export function generateStoryFile(component: ComponentInfo): string {
  const componentName = component.name;
  const argTypes = generateArgTypes(component.props);
  const defaultArgs = generateDefaultArgs(component.props);

  // Detectar variantes comuns
  const variantProp = component.props.find((p) => p.name === "variant" && p.unionTypes);
  const sizeProp = component.props.find((p) => p.name === "size" && p.unionTypes);

  // Detectar props de estado
  const disabledProp = component.props.find((p) => p.name === "disabled");
  const loadingProp = component.props.find((p) => p.name === "loading");
  const readonlyProp = component.props.find((p) => p.name === "readonly");

  // Gerar stories
  const stories = generateStories(component, variantProp, sizeProp, disabledProp, loadingProp, readonlyProp);

  // Gerar código
  const code = generateStoryCode(componentName, argTypes, defaultArgs, stories, component);

  return code;
}

/**
 * Gera lista de stories a serem criadas
 */
function generateStories(
  component: ComponentInfo,
  variantProp?: any,
  sizeProp?: any,
  disabledProp?: any,
  loadingProp?: any,
  readonlyProp?: any
): GeneratedStory[] {
  const stories: GeneratedStory[] = [];

  // Story Default sempre existe
  stories.push({
    name: "Default",
    args: {},
    hasTests: true,
  });

  // Stories de variações
  if (variantProp && variantProp.unionTypes) {
    for (const variant of variantProp.unionTypes) {
      if (!variant.includes("null") && !variant.includes("undefined")) {
        const cleanVariant = variant.replace(/['"]/g, "");
        stories.push({
          name: capitalize(cleanVariant),
          args: { variant: cleanVariant },
          hasTests: true,
        });
      }
    }
  }

  // Stories de estados
  if (disabledProp) {
    stories.push({
      name: "Disabled",
      args: { disabled: true },
      hasTests: true,
    });
  }

  if (loadingProp) {
    stories.push({
      name: "Loading",
      args: { loading: true },
      hasTests: true,
    });
  }

  if (readonlyProp) {
    stories.push({
      name: "Readonly",
      args: { readonly: true },
      hasTests: false,
    });
  }

  // Story com todas as variações (se tiver variant)
  if (variantProp && variantProp.unionTypes && variantProp.unionTypes.length > 2) {
    stories.push({
      name: "AllVariants",
      args: {},
      hasTests: false,
    });
  }

  // Story com todos os tamanhos (se tiver size)
  if (sizeProp && sizeProp.unionTypes) {
    stories.push({
      name: "DifferentSizes",
      args: {},
      hasTests: false,
    });
  }

  return stories;
}

/**
 * Gera código TypeScript completo da story
 */
function generateStoryCode(
  componentName: string,
  argTypes: Record<string, any>,
  defaultArgs: Record<string, any>,
  stories: GeneratedStory[],
  component: ComponentInfo
): string {
    const hasModelValue = component.hasModelValue;
  const testId = `torq-${componentName.replace(/^Torq/, "").toLowerCase()}`;

  const argTypesStr = JSON.stringify(argTypes, null, 2).replace(/"([^"]+)":/g, "$1:");
  const componentNameWithoutTorq = componentName.replace(/^Torq/, "");
  const vModelAttr = hasModelValue ? ` v-model="valor"` : "";

  // Importar ref apenas se necessário
  const vueImports = hasModelValue ? "import { ref } from \"vue\";\n" : "";

  let code = `import { expect, within } from "@storybook/test";
import type { Meta, StoryObj } from "@storybook/vue3";
${vueImports}import { ${componentName} } from "@torq/ds";

const meta: Meta<typeof ${componentName}> = {
  title: "Components/${componentName}",
  component: ${componentName},
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: \`
# ${componentName} - Componente do Design System Torq

Componente ${componentNameWithoutTorq} padronizado do Design System Torq.

## Uso

\\\`\\\`\\\`vue
<${componentName}${vModelAttr}>
  Conteúdo
</${componentName}>
\\\`\\\`\\\`
        \`,
      },
    },
  },
  argTypes: ${argTypesStr},
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

`;

  // Gerar cada story
  for (const story of stories) {
    if (story.name === "Default") {
      code += generateDefaultStory(componentName, defaultArgs, hasModelValue, testId);
    } else if (story.name === "AllVariants") {
      code += generateAllVariantsStory(componentName, component, testId);
    } else if (story.name === "DifferentSizes") {
      code += generateSizesStory(componentName, component, testId);
    } else {
      code += generateVariantStory(componentName, story, hasModelValue, testId);
    }
    code += "\n\n";
  }

  return code;
}

/**
 * Gera story Default com testes
 */
function generateDefaultStory(
  componentName: string,
  defaultArgs: Record<string, any>,
  hasModelValue: boolean,
  testId: string
): string {
  const argsStr = Object.entries(defaultArgs)
    .map(([k, v]) => `    ${k}: ${JSON.stringify(v)}`)
    .join(",\n");

  const modelValueDefault = hasModelValue ? JSON.stringify(defaultArgs.modelValue || false) : "false";
  const setupCode = hasModelValue
    ? `\n      const value = ref(${modelValueDefault});\n      return { args, value };`
    : "\n      return { args };";
  const templateCode = hasModelValue
    ? `'<${componentName} v-model="value" v-bind="args">Conteúdo</${componentName}>'`
    : `'<${componentName} v-bind="args">Conteúdo</${componentName}>'`;

  return `// Story básica com testes completos
export const Default: Story = {
  args: {
${argsStr}
  },
  render: (args: Story['args']) => ({
    components: { ${componentName} },
    setup() {${setupCode}
    },
    template: ${templateCode},
  }),
  play: async ({ canvasElement, args }: { canvasElement: HTMLElement; args: Story['args'] }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o componente existe e está visível
    const element = canvas.getByTestId("${testId}");
    await expect(element).toBeInTheDocument();
    await expect(element).toBeVisible();

    // 2. Verificar estado inicial (se aplicável)
    if (args?.disabled) {
      await expect(element).toBeDisabled();
    } else if (args?.disabled !== true) {
      await expect(element).not.toBeDisabled();
    }
  },
};`;
}

/**
 * Gera story de variante
 */
function generateVariantStory(
  componentName: string,
  story: GeneratedStory,
  hasModelValue: boolean,
  testId: string
): string {
  const storyName = story.name;
  const argsStr = Object.entries(story.args)
    .map(([k, v]) => `    ${k}: ${JSON.stringify(v)}`)
    .join(",\n");

  const setupCode = hasModelValue
    ? `\n      const value = ref(false);\n      return { args, value };`
    : "\n      return { args };";
  const templateCode = hasModelValue
    ? `'<${componentName} v-model="value" v-bind="args">${storyName}</${componentName}>'`
    : `'<${componentName} v-bind="args">${storyName}</${componentName}>'`;
  const disabledTest = story.args.disabled ? `\n    await expect(element).toBeDisabled();` : "";

  return `// Variação ${storyName}
export const ${storyName}: Story = {
  args: {
${argsStr}
  },
  render: (args: Story['args']) => ({
    components: { ${componentName} },
    setup() {${setupCode}
    },
    template: ${templateCode},
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);

    const element = canvas.getByTestId("${testId}");
    await expect(element).toBeInTheDocument();
    await expect(element).toBeVisible();${disabledTest}
  },
};`;
}

/**
 * Gera story com todas as variantes
 */
function generateAllVariantsStory(componentName: string, component: ComponentInfo, testId: string): string {
  const variantProp = component.props.find((p) => p.name === "variant" && p.unionTypes);
  if (!variantProp || !variantProp.unionTypes) {
    return "";
  }

  const variants = variantProp.unionTypes
    .filter((v) => !v.includes("null") && !v.includes("undefined"))
    .map((v) => v.replace(/['"]/g, ""));

  const variantComponents = variants
    .map((v) => `<${componentName} variant="${v}">${capitalize(v)}</${componentName}>`)
    .join("\n        ");

  return `// Todos os estados
export const AllVariants: Story = {
  render: () => ({
    components: { ${componentName} },
    template: \`
      <div class="flex gap-4 flex-wrap justify-center">
        ${variantComponents}
      </div>
    \`,
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const elements = canvas.getAllByTestId("${testId}");

    await expect(elements.length).toBeGreaterThan(0);
  },
};`;
}

/**
 * Gera story com diferentes tamanhos
 */
function generateSizesStory(componentName: string, component: ComponentInfo, testId: string): string {
  const sizeProp = component.props.find((p) => p.name === "size" && p.unionTypes);
  if (!sizeProp || !sizeProp.unionTypes) {
    return "";
  }

  const sizes = sizeProp.unionTypes
    .filter((s) => !s.includes("null") && !s.includes("undefined"))
    .map((s) => s.replace(/['"]/g, ""));

  const sizeComponents = sizes
    .map((s) => `<${componentName} size="${s}">${capitalize(s)}</${componentName}>`)
    .join("\n        ");

  return `// Tamanhos diferentes
export const DifferentSizes: Story = {
  render: () => ({
    components: { ${componentName} },
    template: \`
      <div class="flex gap-4 flex-wrap items-center justify-center">
        ${sizeComponents}
      </div>
    \`,
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const elements = canvas.getAllByTestId("${testId}");

    await expect(elements.length).toBeGreaterThan(0);
  },
};`;
}

/**
 * Capitaliza primeira letra
 */
function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
