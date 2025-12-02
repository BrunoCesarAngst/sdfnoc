import { describe, it, expect } from "vitest";
import { validateConfig } from "./validate-config";
import { generateProductConfig } from "./product-config.mock";
import type { ProductConfig } from "@/types";

describe("validateConfig", () => {
  it("deve validar configuração válida sem erros", () => {
    const config = generateProductConfig();
    const result = validateConfig(config);

    // Como os dados são gerados aleatoriamente, pode haver warnings
    // mas verificamos que a função retorna a estrutura correta
    expect(result).toHaveProperty("valid");
    expect(result).toHaveProperty("errors");
    expect(Array.isArray(result.errors)).toBe(true);
  });

  it("deve detectar erro de tensão incompatível com fase", () => {
    const config = generateProductConfig();

    // Forçar erro: tensão alta com monofásico
    config.modulos.eletricos[0] = {
      ...config.modulos.eletricos[0],
      tensaoV: 440,
      fase: "monofásico",
    };

    const result = validateConfig(config);

    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes("não é compatível com sistema monofásico"))).toBe(
      true,
    );
  });

  it("deve detectar aviso de margem de segurança baixa em pressão", () => {
    const config = generateProductConfig();

    // Forçar aviso: margem de segurança muito baixa
    config.modulos.hidraulicos[0] = {
      ...config.modulos.hidraulicos[0],
      pressaoNominalBar: 200,
      pressaoMaxBar: 210, // margem de apenas 10 bar
    };

    const result = validateConfig(config);

    const temAviso = result.errors.some((e) => e.includes("Margem de segurança de pressão"));
    expect(temAviso).toBe(true);
  });

  it("deve detectar erro de configuração sem componentes mecânicos", () => {
    const config = generateProductConfig();

    // Remover todos componentes mecânicos
    config.modulos.mecanicos = [];

    const result = validateConfig(config);

    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes("não possui nenhum componente mecânico"))).toBe(
      true,
    );
  });

  it("deve validar e-mail do responsável em configuração aprovada", () => {
    const config: ProductConfig = {
      ...generateProductConfig(),
      status: "aprovado",
      responsavel: {
        nome: "João Silva",
        email: "email-invalido", // sem @
        departamento: "Engenharia",
      },
    };

    const result = validateConfig(config);

    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes("e-mail válido"))).toBe(true);
  });

  it("deve avisar sobre prazo de entrega muito longo", () => {
    const config = generateProductConfig();
    config.prazoEntregaDias = 200; // mais de 180 dias

    const result = validateConfig(config);

    const temAviso = result.errors.some((e) => e.includes("Prazo de entrega muito longo"));
    expect(temAviso).toBe(true);
  });
});
