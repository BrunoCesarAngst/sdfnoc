import type { CrudField } from "@torq/ds";

export interface Produto {
  id?: number;
  nome: string;
  descricao: string;
  preco: number;
  quantidade: number;
  categoria: string;
  ativo: boolean;
  dataCriacao?: string;
}

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Mock de dados
const produtos: Produto[] = [
  {
    id: 1,
    nome: "Notebook Dell",
    descricao: "Notebook Dell Inspiron 15",
    preco: 3500.0,
    quantidade: 10,
    categoria: "Informática",
    ativo: true,
    dataCriacao: "2024-01-15",
  },
  {
    id: 2,
    nome: "Mouse Logitech",
    descricao: "Mouse sem fio Logitech MX Master",
    preco: 299.9,
    quantidade: 25,
    categoria: "Periféricos",
    ativo: true,
    dataCriacao: "2024-01-20",
  },
  {
    id: 3,
    nome: "Teclado Mecânico",
    descricao: "Teclado mecânico RGB",
    preco: 450.0,
    quantidade: 15,
    categoria: "Periféricos",
    ativo: false,
    dataCriacao: "2024-02-01",
  },
  {
    id: 4,
    nome: "Monitor LG",
    descricao: "Monitor LG 27 polegadas 4K",
    preco: 1800.0,
    quantidade: 8,
    categoria: "Monitores",
    ativo: true,
    dataCriacao: "2024-02-10",
  },
  {
    id: 5,
    nome: "Webcam HD",
    descricao: "Webcam Full HD 1080p",
    preco: 199.9,
    quantidade: 30,
    categoria: "Periféricos",
    ativo: true,
    dataCriacao: "2024-02-15",
  },
];

let nextId = 6;

export const produtoService = {
  // Buscar produtos com paginação e filtro
  async buscarItens(params: {
    pagina: number;
    tamanhoPagina: number;
    filtro: string;
  }): Promise<{ registros: Produto[]; total: number }> {
    await delay(300);

    let registrosFiltrados = [...produtos];

    // Aplicar filtro
    if (params.filtro.trim()) {
      const filtroLower = params.filtro.toLowerCase();
      registrosFiltrados = produtos.filter(
        (p) =>
          p.nome.toLowerCase().includes(filtroLower) ||
          p.descricao.toLowerCase().includes(filtroLower) ||
          p.categoria.toLowerCase().includes(filtroLower),
      );
    }

    // Calcular paginação
    const inicio = (params.pagina - 1) * params.tamanhoPagina;
    const fim = inicio + params.tamanhoPagina;
    const registrosPaginados = registrosFiltrados.slice(inicio, fim);

    return {
      registros: JSON.parse(JSON.stringify(registrosPaginados)),
      total: registrosFiltrados.length,
    };
  },

  // Buscar produto por ID
  async buscarPorId(id: number): Promise<Produto> {
    await delay(200);
    const produto = produtos.find((p) => p.id === id);
    if (!produto) {
      throw new Error(`Produto com ID ${id} não encontrado`);
    }
    return JSON.parse(JSON.stringify(produto));
  },

  // Criar produto
  async criar(produto: Produto): Promise<Produto> {
    await delay(300);
    const novoProduto: Produto = {
      ...produto,
      id: nextId++,
      dataCriacao: new Date().toISOString().split("T")[0],
    };
    produtos.push(novoProduto);
    return JSON.parse(JSON.stringify(novoProduto));
  },

  // Atualizar produto
  async atualizar(produto: Produto): Promise<Produto> {
    await delay(300);
    const index = produtos.findIndex((p) => p.id === produto.id);
    if (index === -1) {
      throw new Error(`Produto com ID ${produto.id} não encontrado`);
    }
    produtos[index] = { ...produto };
    return JSON.parse(JSON.stringify(produtos[index]));
  },

  // Deletar produto
  async deletar(id: number): Promise<void> {
    await delay(300);
    const index = produtos.findIndex((p) => p.id === id);
    if (index === -1) {
      throw new Error(`Produto com ID ${id} não encontrado`);
    }
    produtos.splice(index, 1);
  },
};

// Campos do formulário
export const produtoCampos: CrudField[] = [
  {
    id: "nome",
    value: "nome",
    text: "Nome do Produto",
    tipo: "text",
    obrigatorio: true,
    maxlength: 100,
  },
  {
    id: "descricao",
    value: "descricao",
    text: "Descrição",
    tipo: "text",
    obrigatorio: false,
    maxlength: 500,
  },
  {
    id: "preco",
    value: "preco",
    text: "Preço",
    tipo: "decimal",
    obrigatorio: true,
    decimais: 2,
  },
  {
    id: "quantidade",
    value: "quantidade",
    text: "Quantidade em Estoque",
    tipo: "number",
    obrigatorio: true,
  },
  {
    id: "categoria",
    value: "categoria",
    text: "Categoria",
    tipo: "text",
    obrigatorio: true,
    maxlength: 50,
  },
];
