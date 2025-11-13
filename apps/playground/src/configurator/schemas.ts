/**
 * Schemas de Exemplo para o Configurador Genérico
 */

import type { ProductSchema } from "@/types/configurator";

export const elevatorSchema: ProductSchema = {
  id: "elevator.v1",
  name: "Elevador — Base",
  components: [
    {
      code: "cabina",
      name: "Cabina",
      attributes: [
        {
          key: "acabamento",
          label: "Acabamento",
          type: "enum",
          enumValues: ["inox", "pintura"],
          default: "inox",
        },
        {
          key: "largura",
          label: "Largura (mm)",
          type: "number",
          min: 800,
          max: 2000,
          default: 1100,
        },
        {
          key: "altura",
          label: "Altura (mm)",
          type: "number",
          min: 2000,
          max: 2600,
          default: 2300,
        },
      ],
    },
    {
      code: "maquina",
      name: "Máquina",
      attributes: [
        {
          key: "capacidade",
          label: "Capacidade (kg)",
          type: "number",
          min: 320,
          max: 2000,
          default: 800,
        },
        {
          key: "velocidade",
          label: "Velocidade (m/s)",
          type: "number",
          min: 0.5,
          max: 3.0,
          default: 1.0,
        },
        {
          key: "tipo",
          label: "Tipo",
          type: "enum",
          enumValues: ["MRL", "Casa de máquinas"],
          default: "MRL",
        },
      ],
      slots: [{ key: "porta", accepts: ["porta"], required: true }],
    },
    {
      code: "porta",
      name: "Porta",
      attributes: [
        {
          key: "material",
          label: "Material",
          type: "enum",
          enumValues: ["inox", "aço pintado"],
          default: "inox",
        },
        {
          key: "abertura",
          label: "Abertura",
          type: "enum",
          enumValues: ["central", "lateral"],
          default: "central",
        },
      ],
    },
    {
      code: "preco",
      name: "Precificação",
      attributes: [
        {
          key: "base",
          label: "Preço base (R$)",
          type: "number",
          readOnly: true,
          default: 0,
        },
        {
          key: "total",
          label: "Preço total (R$)",
          type: "number",
          readOnly: true,
          default: 0,
        },
      ],
    },
  ],
  relations: [
    {
      from: { comp: "maquina", slot: "porta" },
      to: { comp: "porta" },
      rule: 'get("maquina.velocidade") <= 2.5',
    },
  ],
  constraints: [
    {
      kind: "required",
      path: "porta.material",
      msg: "Porta é obrigatória.",
    },
    {
      kind: "range",
      path: "maquina.capacidade",
      min: 320,
      max: 2000,
      msg: "Capacidade fora da faixa.",
    },
    {
      kind: "compatibility",
      expr:
        'get("porta.material") !== "aço pintado" || get("maquina.velocidade") <= 1.75',
      msg: "Aço pintado só até 1.75 m/s.",
    },
  ],
  rules: [
    {
      id: "precificacao-base",
      when: [{ expr: "true" }],
      then: [
        {
          set: {
            path: "preco.base",
            expr:
              " 50000 + (get(\"maquina.capacidade\") * 15) + (get(\"maquina.velocidade\") * 12000) ",
          },
        },
      ],
    },
    {
      id: "precificacao-material",
      when: [{ expr: "true" }],
      then: [
        {
          set: {
            path: "preco.total",
            expr:
              ' get("preco.base") + (get("porta.material") === "inox" ? 8000 : 3000) ',
          },
        },
      ],
    },
  ],
};

export const ebikeSchema: ProductSchema = {
  id: "ebike.v1",
  name: "E‑Bike — Base",
  components: [
    {
      code: "quadro",
      name: "Quadro",
      attributes: [
        {
          key: "tamanho",
          label: "Tamanho",
          type: "enum",
          enumValues: ["P", "M", "G"],
          default: "M",
        },
        {
          key: "material",
          label: "Material",
          type: "enum",
          enumValues: ["alumínio", "carbono"],
          default: "alumínio",
        },
      ],
      slots: [
        { key: "motor", accepts: ["motor"] },
        { key: "bateria", accepts: ["bateria"] },
      ],
    },
    {
      code: "motor",
      name: "Motor",
      attributes: [
        {
          key: "potencia",
          label: "Potência (W)",
          type: "number",
          min: 150,
          max: 750,
          default: 350,
        },
        {
          key: "tensao",
          label: "Tensão (V)",
          type: "enum",
          enumValues: ["24", "36", "48"],
          default: "36",
        },
      ],
    },
    {
      code: "bateria",
      name: "Bateria",
      attributes: [
        {
          key: "tensao",
          label: "Tensão (V)",
          type: "enum",
          enumValues: ["24", "36", "48"],
          default: "36",
        },
        {
          key: "capacidade",
          label: "Capacidade (Wh)",
          type: "number",
          min: 200,
          max: 900,
          default: 500,
        },
      ],
    },
  ],
  relations: [
    { from: { comp: "quadro", slot: "motor" }, to: { comp: "motor" } },
    { from: { comp: "quadro", slot: "bateria" }, to: { comp: "bateria" } },
  ],
  constraints: [
    {
      kind: "compatibility",
      expr: 'get("motor.tensao") === get("bateria.tensao")',
      msg: "Tensão do motor deve casar com a da bateria.",
    },
    {
      kind: "range",
      path: "motor.potencia",
      min: 150,
      max: 750,
      msg: "Potência fora da faixa legal.",
    },
  ],
  rules: [
    {
      id: "autonomia-estimada",
      when: [{ expr: "true" }],
      then: [
        {
          set: {
            path: "meta.autonomiaKm",
            expr:
              ' Math.round( get("bateria.capacidade") / (get("motor.potencia")/100) ) ',
          },
        },
      ],
    },
  ],
};

export const fridgeSchema: ProductSchema = {
  id: "fridge.v1",
  name: "Geladeira — Base",
  components: [
    {
      code: "gabinete",
      name: "Gabinete",
      attributes: [
        {
          key: "litros",
          label: "Capacidade (L)",
          type: "number",
          min: 200,
          max: 700,
          default: 400,
        },
        {
          key: "cor",
          label: "Cor",
          type: "enum",
          enumValues: ["inox", "branco", "preto"],
          default: "inox",
        },
      ],
    },
    {
      code: "compressor",
      name: "Compressor",
      attributes: [
        {
          key: "refrigerante",
          label: "Refrigerante",
          type: "enum",
          enumValues: ["R600a", "R134a"],
          default: "R600a",
        },
        {
          key: "classeEnergetica",
          label: "Classe",
          type: "enum",
          enumValues: ["A", "B", "C"],
          default: "A",
        },
      ],
    },
    {
      code: "preco",
      name: "Preço",
      attributes: [
        {
          key: "total",
          label: "Preço total (R$)",
          type: "number",
          readOnly: true,
          default: 0,
        },
      ],
    },
  ],
  constraints: [
    {
      kind: "range",
      path: "gabinete.litros",
      min: 200,
      max: 700,
      msg: "Capacidade fora do intervalo.",
    },
  ],
  rules: [
    {
      id: "preco-geladeira",
      when: [{ expr: "true" }],
      then: [
        {
          set: {
            path: "preco.total",
            expr:
              ' 1800 + (get("gabinete.litros") * 3) + (get("compressor.classeEnergetica") === "A" ? 600 : 0) ',
          },
        },
      ],
    },
  ],
};

export const schemas = [elevatorSchema, ebikeSchema, fridgeSchema];

