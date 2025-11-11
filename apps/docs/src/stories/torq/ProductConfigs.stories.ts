import type { Meta, StoryObj } from "@storybook/vue3";
import { http, HttpResponse } from "msw";
import { generateProductConfigs } from "../../../../playground/src/mocks/product-config.mock";
import { validateConfig } from "../../../../playground/src/mocks/validate-config";
import ConfigsPreview from "../../../../playground/src/pages/ConfigsPreview.vue";

const meta = {
  title: "Torq/ProductConfigs",
  component: ConfigsPreview,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    msw: {
      handlers: [
        http.get("/api/configs", () => {
          return HttpResponse.json(generateProductConfigs(10));
        }),
        http.post("/api/validate", async ({ request }) => {
          const body = await request.json();
          const result = validateConfig(body);
          return HttpResponse.json(result);
        }),
      ],
    },
  },
} satisfies Meta<typeof ConfigsPreview>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Visualização padrão com 10 configurações de produtos
 */
export const Default: Story = {
  args: {},
};

/**
 * Visualização com mais dados (20 configurações)
 */
export const ComDados: Story = {
  args: {},
  parameters: {
    msw: {
      handlers: [
        http.get("/api/configs", () => {
          return HttpResponse.json(generateProductConfigs(20));
        }),
        http.post("/api/validate", async ({ request }) => {
          const body = await request.json();
          const result = validateConfig(body);
          return HttpResponse.json(result);
        }),
      ],
    },
  },
};
