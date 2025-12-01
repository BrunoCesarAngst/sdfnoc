import { http, HttpResponse, passthrough } from "msw";

import { EntidadeServiceMock } from "./entidadeService";
import { OpcionalServiceMock } from "./opcionalService";
import { generateProductConfig, generateProductConfigs } from "./product-config.mock";
import { RegraServiceMock } from "./regraService";
import { ServicoServiceMock } from "./servicoService";
import type { Entidade, Opcional, ProductConfig, Regra, Servico } from "./types";
import { validateConfig } from "./validate-config";

const opcSvc = new OpcionalServiceMock();
const svcSvc = new ServicoServiceMock();
const entSvc = new EntidadeServiceMock();
const regSvc = new RegraServiceMock();

const notFound = () => new HttpResponse(null, { status: 404 });
const badRequest = (message = "Parâmetro inválido") =>
  HttpResponse.json({ message }, { status: 400 });

const toNumber = (value: unknown): number | null => {
  const parsed = typeof value === "string" ? Number(value) : NaN;
  return Number.isFinite(parsed) ? parsed : null;
};

export const handlers = [
  // Handlers para fazer bypass de recursos do Vite e estáticos
  // IMPORTANTE: Estes handlers devem estar ANTES de todos os outros handlers
  // para garantir que recursos do Vite não sejam interceptados

  // Recursos do Vite (HMR, client, módulos)
  http.get("/@*", () => passthrough()),
  http.get("/src/*", () => passthrough()),
  http.get("/*.ts", () => passthrough()),
  http.get("/*.tsx", () => passthrough()),
  http.get("/*.vue", () => passthrough()),
  http.get("/*.js", () => passthrough()),
  http.get("/*.jsx", () => passthrough()),

  // Recursos estáticos
  http.get("/*.svg", () => passthrough()),
  http.get("/*.png", () => passthrough()),
  http.get("/*.jpg", () => passthrough()),
  http.get("/*.jpeg", () => passthrough()),
  http.get("/*.gif", () => passthrough()),
  http.get("/*.ico", () => passthrough()),
  http.get("/*.css", () => passthrough()),
  http.get("/*.woff", () => passthrough()),
  http.get("/*.woff2", () => passthrough()),
  http.get("/*.ttf", () => passthrough()),
  http.get("/*.eot", () => passthrough()),

  // Handlers para fazer bypass de APIs externas de ícones
  http.get("https://api.iconify.design/*", () => passthrough()),
  http.get("https://api.unisvg.com/*", () => passthrough()),
  http.get("https://api.simplesvg.com/*", () => passthrough()),

  http.get("/api/opcionais", async () => {
    const data = await opcSvc.listar();
    return HttpResponse.json(data);
  }),

  http.get("/api/opcionais/:id", async ({ params }) => {
    const id = toNumber(params.id);
    if (id == null) return badRequest();
    const opcional = await opcSvc.buscarPorId(id);
    return opcional ? HttpResponse.json(opcional) : notFound();
  }),

  http.post("/api/opcionais", async ({ request }) => {
    const body = (await request.json()) as Opcional;
    const saved = await opcSvc.salvar(body);
    return HttpResponse.json(saved, { status: 201 });
  }),

  http.delete("/api/opcionais/:id", async ({ params }) => {
    const id = toNumber(params.id);
    if (id == null) return badRequest();
    const existing = await opcSvc.buscarPorId(id);
    if (!existing) return notFound();
    await opcSvc.remover(id);
    return new HttpResponse(null, { status: 204 });
  }),

  http.get("/api/entidades", async () => {
    const data = await entSvc.listarArvore();
    return HttpResponse.json(data);
  }),

  http.get("/api/entidades/:id", async ({ params }) => {
    const id = toNumber(params.id);
    if (id == null) return badRequest();
    const entidade = await entSvc.buscarPorId(id);
    return entidade ? HttpResponse.json(entidade) : notFound();
  }),

  http.post("/api/entidades", async ({ request }) => {
    const body = (await request.json()) as Entidade;
    const saved = await entSvc.salvar(body);
    return HttpResponse.json(saved, { status: 201 });
  }),

  http.delete("/api/entidades/:id", async ({ params }) => {
    const id = toNumber(params.id);
    if (id == null) return badRequest();
    const existente = await entSvc.buscarPorId(id);
    if (!existente) return notFound();
    await entSvc.remover(id);
    return new HttpResponse(null, { status: 204 });
  }),

  http.get("/api/servicos", async () => {
    const data = await svcSvc.listar();
    return HttpResponse.json(data);
  }),

  http.get("/api/servicos/:id", async ({ params }) => {
    const id = toNumber(params.id);
    if (id == null) return badRequest();
    const servico = await svcSvc.buscarPorId(id);
    return servico ? HttpResponse.json(servico) : notFound();
  }),

  http.post("/api/servicos", async ({ request }) => {
    const body = (await request.json()) as Servico;
    const saved = await svcSvc.salvar(body);
    return HttpResponse.json(saved, { status: 201 });
  }),

  http.delete("/api/servicos/:id", async ({ params }) => {
    const id = toNumber(params.id);
    if (id == null) return badRequest();
    const existente = await svcSvc.buscarPorId(id);
    if (!existente) return notFound();
    await svcSvc.remover(id);
    return new HttpResponse(null, { status: 204 });
  }),

  http.get("/api/regras", async () => {
    const data = await regSvc.listar();
    return HttpResponse.json(data);
  }),

  http.get("/api/regras/:codigo", async ({ params }) => {
    const codigo = toNumber(params.codigo);
    if (codigo == null) return badRequest();
    const regra = await regSvc.buscarPorCodigo(codigo);
    return regra ? HttpResponse.json(regra) : notFound();
  }),

  http.post("/api/regras", async ({ request }) => {
    const body = (await request.json()) as Regra;
    const saved = await regSvc.salvar(body);
    return HttpResponse.json(saved, { status: 201 });
  }),

  http.delete("/api/regras/:id", async ({ params }) => {
    const id = toNumber(params.id);
    if (id == null) return badRequest();
    const existing = (await regSvc.listar()).find((regra) => regra.id === id);
    if (!existing) return notFound();
    await regSvc.remover(id);
    return new HttpResponse(null, { status: 204 });
  }),

  // HANDLERS PARA CONFIGURAÇÕES DE PRODUTOS
  http.get("/api/configs", async () => {
    const data = generateProductConfigs(20);
    return HttpResponse.json(data);
  }),

  http.get("/api/configs/:id", async ({ params }) => {
    const { id } = params;
    // Gera uma config com ID específico
    const config = generateProductConfig();
    config.id = id as string;
    return HttpResponse.json(config);
  }),

  http.post("/api/validate", async ({ request }) => {
    const body = (await request.json()) as ProductConfig;
    const result = validateConfig(body);
    return HttpResponse.json(result);
  }),

  // HANDLERS PARA CONTEXTO
  http.get("/api/contexto/:id", async ({ params }) => {
    const { id } = params;
    // Retorna um contexto de exemplo
    const contexto = {
      id: id,
      nome: `Contexto ${id}`,
      descricao: `Descrição do contexto ${id}`,
      regras: [
        { id: 1, nome: "Regra 1", ativa: true },
        { id: 2, nome: "Regra 2", ativa: false },
      ],
      entidades: [
        { id: 1, nome: "Entidade A", tipo: "tipo1" },
        { id: 2, nome: "Entidade B", tipo: "tipo2" },
      ],
      timestamp: new Date().toISOString(),
    };
    return HttpResponse.json(contexto);
  }),

  http.get("/api/contexto/:id/comparaContextos", async ({ params }) => {
    const { id } = params;
    // Retorna dados de comparação de contextos
    const comparacao = {
      contextoId: id,
      contextos: [
        {
          id: id,
          nome: `Contexto ${id}`,
          versao: "1.0",
          alteracoes: [
            { tipo: "adicionado", campo: "regra.nova", valor: "Nova regra adicionada" },
            {
              tipo: "modificado",
              campo: "entidade.existente",
              valorAntigo: "Valor antigo",
              valorNovo: "Valor novo",
            },
            { tipo: "removido", campo: "regra.antiga", valor: "Regra removida" },
          ],
        },
        {
          id: `${id}-comparacao`,
          nome: `Contexto ${id} (Comparação)`,
          versao: "2.0",
          alteracoes: [{ tipo: "adicionado", campo: "config.nova", valor: "Nova configuração" }],
        },
      ],
      diferencas: {
        total: 4,
        adicionados: 2,
        modificados: 1,
        removidos: 1,
      },
      timestamp: new Date().toISOString(),
    };
    return HttpResponse.json(comparacao);
  }),
];
