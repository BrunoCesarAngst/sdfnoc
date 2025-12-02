import { faker } from "@faker-js/faker";
import type { Atributo, Entidade, Opcional, Regra, Servico, Tabela } from "./types";

faker.seed(20251107);

const OPCIONAIS_TOTAL = 24;
const SERVICOS_TOTAL = 16;
const TABELAS_TOTAL = 12;
const ENTIDADES_ROOT_TOTAL = 4;
const ENTIDADE_MAX_DEPTH = 2;

let atributoId = 1;
let servicoFilialId = 1;
let tabelaId = 1;
let entidadeId = 1;
let regraId = 1;

const codigoOpcionalSet = new Set<number>();

const createOpcionalCodigo = (): number => {
  let codigo: number;
  do {
    codigo = faker.number.int({ min: 200, max: 899 });
  } while (codigoOpcionalSet.has(codigo));
  codigoOpcionalSet.add(codigo);
  return codigo;
};

const createAtributo = (options: {
  prefixo: number;
  codigoOpcional: number;
  tipo: string;
  nome: string;
}): Atributo => ({
  id: atributoId++,
  codigo: options.prefixo,
  indice: null,
  nome: options.nome,
  nomeCompleto: options.nome,
  tipoDado: options.tipo,
  codigoRetorno: `${options.prefixo}.${options.codigoOpcional}`,
  auxiliar: faker.datatype.boolean({ probability: 0.05 }),
});

const buildHelp = () =>
  faker.helpers.maybe(
    () => ({
      id: faker.number.int({ min: 10, max: 10_000 }),
      descricao: faker.commerce.productDescription(),
      descricaoIngles: faker.lorem.sentence(),
      descricaoEspanhol: faker.lorem.sentence(),
      linkPortugues: faker.internet.url(),
      linkIngles:
        faker.helpers.maybe(() => faker.internet.url(), {
          probability: 0.4,
        }) ?? null,
      linkEspanhol:
        faker.helpers.maybe(() => faker.internet.url(), {
          probability: 0.3,
        }) ?? null,
    }),
    { probability: 0.8 },
  ) ?? null;

const atributosMock: Atributo[] = [];
const opcionaisMock: Opcional[] = Array.from({ length: OPCIONAIS_TOTAL }).map((_, index) => {
  const codigo = createOpcionalCodigo();
  const nomeBase = faker.commerce.productName();
  const opcional: Opcional = {
    id: index + 1,
    codigo,
    nome: nomeBase,
    habilitado: faker.datatype.boolean({ probability: 0.85 }),
    habilitadoExportacao: faker.datatype.boolean({ probability: 0.7 }),
    mostrarEmTela: faker.datatype.boolean({ probability: 0.9 }),
    aba: faker.helpers.arrayElement(["Tecnologia", "Segurança", "Design", "Performance", null]),
    naoPermiteComplemento: faker.datatype.boolean({ probability: 0.3 }),
    regraComplemento: faker.helpers.arrayElement(["NENHUMA", "OPCIONAL", "ATRIBUTO"]),
    mostrarEmImpressao: faker.datatype.boolean({ probability: 0.8 }),
    help: buildHelp(),
  };

  atributosMock.push(
    createAtributo({
      prefixo: 40,
      codigoOpcional: codigo,
      tipo: "STRING",
      nome: `Descrição ${nomeBase}`,
    }),
    createAtributo({
      prefixo: 80,
      codigoOpcional: codigo,
      tipo: "NUMBER",
      nome: `Quantidade ${nomeBase}`,
    }),
    createAtributo({
      prefixo: 329,
      codigoOpcional: codigo,
      tipo: "STRING",
      nome: `Complemento ${nomeBase}`,
    }),
  );

  return opcional;
});

const servicosMock: Servico[] = Array.from({ length: SERVICOS_TOTAL }).map((_, index) => {
  const filialCount = faker.number.int({ min: 1, max: 4 });
  const filiais = Array.from({ length: filialCount }).map(() => ({
    id: servicoFilialId++,
    codigo: `${faker.location.countryCode()}${faker.string.numeric({
      length: 2,
    })}`,
    nome: faker.location.city(),
    nomeIngles: faker.location.city(),
    nomeEspanhol: faker.location.city(),
    nomeInternacionalizado: `${faker.location.countryCode()} - ${faker.location.city()}`,
  }));

  return {
    id: index + 1,
    uuid: faker.string.uuid(),
    codigoServico: `SVC-${faker.string.numeric({ length: 3 })}`,
    texto: faker.commerce.productDescription(),
    textoIngles: faker.lorem.sentence(),
    textoEspanhol: faker.lorem.sentence(),
    nome: faker.commerce.productName(),
    nomeIngles: faker.commerce.productName(),
    nomeEspanhol: faker.commerce.productName(),
    apenasGeor: faker.datatype.boolean({ probability: 0.2 }),
    filiais,
  };
});

const tabelasMock: Tabela[] = Array.from({ length: TABELAS_TOTAL }).map(() => ({
  id: tabelaId++,
  uuid: faker.string.uuid(),
  codigo: faker.number.int({ min: 100, max: 999 }),
  indice: faker.number.int({ min: 1, max: 12 }),
  nome: `${faker.commerce.department()} ${faker.commerce.productAdjective()}`,
  referencia: faker.string.alphanumeric({ length: 8 }).toUpperCase(),
  habilitada: faker.datatype.boolean({ probability: 0.85 }),
}));

const scopePool = [
  { id: 1, codigo: 100, nome: "LATAM" },
  { id: 2, codigo: 200, nome: "EMEA" },
  { id: 3, codigo: 300, nome: "APAC" },
  { id: 4, codigo: 400, nome: "NORTE" },
];

const regrasMock: Regra[] = opcionaisMock.slice(0, 12).map((opcional) => {
  const atributoAlvo = `40.${opcional.codigo}`;
  const valorAlvo = faker.helpers.arrayElement(["PLUS", "PREMIUM", "BASIC", "ON", "OFF"]);
  return {
    id: regraId++,
    uuid: faker.string.uuid(),
    codigo: Number(`${opcional.codigo}${faker.string.numeric({ length: 2 })}`),
    nome: `${faker.company.buzzVerb()} ${opcional.nome}`,
    conteudo: JSON.stringify({
      condicao: "se",
      atributo: atributoAlvo,
      valor: valorAlvo,
      acao: `obrigar opcional ${opcional.codigo}`,
    }),
    desabilitada: faker.datatype.boolean({ probability: 0.15 }),
    escopos: faker.helpers
      .arrayElements(scopePool, faker.number.int({ min: 1, max: 3 }))
      .map((escopo) => ({ ...escopo })),
    entidade: null,
  };
});

const createEntidade = (nivel: number): Entidade => {
  const entidade: Entidade = {
    id: entidadeId++,
    nome: `${faker.company.buzzAdjective()} ${faker.company.buzzNoun()}`,
    especializacao:
      faker.helpers.maybe(() => faker.string.alpha({ length: 3 }).toUpperCase(), {
        probability: 0.45,
      }) ?? null,
    uuid: faker.string.uuid(),
    filhos: [],
  };

  const podeGerarFilhos = nivel < ENTIDADE_MAX_DEPTH;
  if (podeGerarFilhos) {
    const filhosQtd = faker.number.int({ min: 0, max: 3 });
    entidade.filhos = Array.from({ length: filhosQtd }).map(() => createEntidade(nivel + 1));
  }

  return entidade;
};

const entidadesMock: Entidade[] = Array.from({
  length: ENTIDADES_ROOT_TOTAL,
}).map(() => createEntidade(0));

const todasEntidades: Entidade[] = [];
const coletar = (entidade: Entidade) => {
  todasEntidades.push(entidade);
  entidade.filhos?.forEach(coletar);
};
entidadesMock.forEach(coletar);

if (entidadesMock.length > 0) {
  const raiz = entidadesMock[0];
  raiz.atributos = atributosMock;
  raiz.tabelas = faker.helpers.arrayElements(
    tabelasMock,
    faker.number.int({ min: 4, max: TABELAS_TOTAL }),
  );
}

const entidadesParaRegras = faker.helpers.shuffle(todasEntidades);
regrasMock.forEach((regra, index) => {
  const entidade = entidadesParaRegras[index % entidadesParaRegras.length];
  regra.entidade = {
    id: entidade.id,
    uuid: entidade.uuid,
    nome: entidade.nome,
    especializacao: entidade.especializacao,
  };

  entidade.regras = entidade.regras ?? [];
  entidade.regras.push(regra);
});

entidadesMock.forEach((entidade) => {
  if (!entidade.atributos && faker.datatype.boolean({ probability: 0.4 })) {
    entidade.atributos = faker.helpers.arrayElements(
      atributosMock,
      faker.number.int({ min: 5, max: 15 }),
    );
  }
  if (!entidade.tabelas && faker.datatype.boolean({ probability: 0.3 })) {
    entidade.tabelas = faker.helpers.arrayElements(
      tabelasMock,
      faker.number.int({ min: 2, max: 6 }),
    );
  }
});

export { atributosMock, opcionaisMock, servicosMock, entidadesMock, regrasMock, tabelasMock };
