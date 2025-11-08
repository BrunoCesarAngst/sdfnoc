import { describe, expect, test, beforeEach, afterEach, vi } from "vitest";
import { render, fireEvent, cleanup } from "@testing-library/vue";
import { TorqJsonEditor } from "@torq/ds";

describe("TorqJsonEditor", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    vi.clearAllTimers();
    vi.useRealTimers();
  });

  test("renderiza com label e hint", () => {
    const { getByText } = render(TorqJsonEditor, {
      props: {
        label: "Conteúdo JSON",
        hint: "Forneça um JSON válido",
      },
    });

    expect(getByText("Conteúdo JSON")).toBeInTheDocument();
    expect(getByText("Forneça um JSON válido")).toBeInTheDocument();
  });

  test("formata JSON válido ao clicar no botão", async () => {
    const { getByRole, getByTestId } = render(TorqJsonEditor, {
      props: {
        modelValue: '{"foo":1}',
        validateDebounce: 0,
      },
    });

    const textarea = getByTestId("torq-json-editor-input") as HTMLTextAreaElement;
    expect(textarea.value).toBe('{"foo":1}');

    const formatButton = getByRole("button", { name: /formatar/i });
    expect(formatButton).toBeEnabled();

    await fireEvent.click(formatButton);

    expect(textarea.value).toBe(`{
  "foo": 1
}`);
  });

  test("exibe erro e desabilita formatação quando JSON é inválido", async () => {
    const { getByRole, getByTestId } = render(TorqJsonEditor, {
      props: {
        validateDebounce: 0,
      },
    });

    const textarea = getByTestId("torq-json-editor-input") as HTMLTextAreaElement;
    await fireEvent.update(textarea, "{ invalido }");

    const formatButton = getByRole("button", { name: /formatar/i });
    expect(formatButton).toBeDisabled();

    const wrapper = getByTestId("torq-json-editor-wrapper");
    expect(wrapper).toHaveAttribute("aria-invalid", "true");

    const error = getByTestId("torq-json-editor-error");
    expect(error).toBeVisible();
  });

  test("suporta cópia usando clipboard da plataforma", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    const { getByRole } = render(TorqJsonEditor, {
      props: {
        modelValue: '{"copiar":true}',
        validateDebounce: 0,
      },
    });

    const formatButton = getByRole("button", { name: /formatar/i });
    await fireEvent.click(formatButton);

    const copyButton = getByRole("button", { name: /copiar/i });
    await fireEvent.click(copyButton);

    expect(writeText).toHaveBeenCalledWith(`{
  "copiar": true
}`);
  });

  test("pode ocultar numeração de linhas", () => {
    const { queryByTestId } = render(TorqJsonEditor, {
      props: {
        lineNumbers: false,
      },
    });

    expect(queryByTestId("torq-json-editor-linenumbers")).toBeNull();
  });
});
