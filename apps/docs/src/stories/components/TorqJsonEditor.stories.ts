import { expect, userEvent, within } from "@storybook/test";
import type { Meta, StoryObj } from "@storybook/vue3";
import { ref } from "vue";
import { TorqJsonEditor } from "@torq/ds";

const componentDescription = `
# TorqJsonEditor

Editor de JSON acessível, utilizando os componentes do Design System Torq (Toolbar, Card, Buttons e Chips).

## Recursos

- ✅ Formatação automática com indentação configurável
- ✅ Validação imediata com mensagens amigáveis
- ✅ Ações de cópia e reset, integradas ao toolbar
- ✅ Contagem de linhas/caracteres e numeração lateral opcional
- ✅ Suporte aos estados desabilitado e somente leitura

## Uso Básico

\`\`\`vue
<TorqJsonEditor
  v-model="conteudo"
  label="Conteúdo JSON"
  hint="Cole um JSON válido para validar e formatar"
  :indent="2"
/>
\`\`\`
`;

const meta: Meta<typeof TorqJsonEditor> = {
  title: "Components/TorqJsonEditor",
  component: TorqJsonEditor,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: componentDescription,
      },
    },
  },
  argTypes: {
    label: {
      control: { type: "text" },
      description: "Título exibido na toolbar do editor",
    },
    hint: {
      control: { type: "text" },
      description: "Mensagem auxiliar exibida abaixo do título",
    },
    indent: {
      control: { type: "number" },
      description: "Número de espaços usados ao formatar o JSON",
      table: { defaultValue: { summary: 2 } },
    },
    height: {
      control: { type: "number" },
      description: "Altura do editor em pixels",
      table: { defaultValue: { summary: 280 } },
    },
    lineNumbers: {
      control: { type: "boolean" },
      description: "Exibe numeração de linhas na lateral",
      table: { defaultValue: { summary: true } },
    },
    wrapLines: {
      control: { type: "boolean" },
      description: "Define se as linhas devem quebrar automaticamente",
      table: { defaultValue: { summary: false } },
    },
    disabled: {
      control: { type: "boolean" },
      description: "Desabilita a edição",
    },
    readonly: {
      control: { type: "boolean" },
      description: "Mantém conteúdo somente leitura",
    },
    autoValidate: {
      control: { type: "boolean" },
      description: "Executa validação automática a cada digitação",
      table: { defaultValue: { summary: true } },
    },
    validateDebounce: {
      control: { type: "number" },
      description: "Intervalo (ms) entre validações automáticas",
      table: { defaultValue: { summary: 250 } },
    },
    modelValue: {
      control: { type: "text" },
      description: "Valor controlado do editor (v-model)",
      table: { category: "v-model" },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const baseJson = `{
  "codigo": 123,
  "ativo": true,
  "regras": [
    { "id": "A1", "descricao": "Regra de exemplo" }
  ]
}`;

export const Default: Story = {
  args: {
    label: "Conteúdo JSON",
    hint: "Valide, formate e copie o conteúdo rapidamente",
    indent: 2,
  },
  render: (args) => ({
    components: { TorqJsonEditor },
    setup() {
      const value = ref(baseJson);
      return { args, value };
    },
    template: '<TorqJsonEditor v-model="value" v-bind="args" />',
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const textarea = canvas.getByRole("textbox");
    const formatButton = canvas.getByRole("button", { name: /formatar/i });

    await expect(textarea).toBeInTheDocument();
    await expect(formatButton).toBeEnabled();

    // Digita um JSON inválido
    await userEvent.clear(textarea);
    await userEvent.type(textarea, "{ invalid json }");

    // Botão de formatar deve estar desabilitado em caso de erro
    await expect(formatButton).toBeDisabled();
    await expect(canvas.getByText(/json inválido/i)).toBeVisible();

    // Corrige o JSON e formata
    await userEvent.clear(textarea);
    await userEvent.type(textarea, '{"ok":true}');
    await expect(formatButton).toBeEnabled();
    await userEvent.click(formatButton);

    await expect(textarea).toHaveValue(`{
  "ok": true
}`);
  },
};

export const WrappedLines: Story = {
  args: {
    label: "JSON com quebra de linhas",
    wrapLines: true,
    lineNumbers: false,
    height: 200,
  },
  render: (args) => ({
    components: { TorqJsonEditor },
    setup() {
      const value = ref(
        '{"mensagem":"Texto muito longo que demonstra a quebra automática de linhas quando wrapLines está ligado"}',
      );
      return { args, value };
    },
    template: '<TorqJsonEditor v-model="value" v-bind="args" />',
  }),
};

export const Readonly: Story = {
  args: {
    label: "Somente leitura",
    hint: "Ideal para exibir logs ou payloads",
    readonly: true,
    height: 220,
  },
  render: (args) => ({
    components: { TorqJsonEditor },
    setup() {
      const value = ref(baseJson);
      return { args, value };
    },
    template: '<TorqJsonEditor v-model="value" v-bind="args" />',
  }),
};
