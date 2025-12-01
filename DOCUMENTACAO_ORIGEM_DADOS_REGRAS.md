# 📊 Origem dos Dados - Páginas de Regras e Editor

## 🎯 Resumo Executivo

Os dados das páginas de **Regras** e **Editor de Regras** vêm de uma **cadeia de dados mockados** que simula uma API real. Todo o fluxo funciona **em memória** durante o desenvolvimento.

---

## 🔄 Fluxo Completo de Dados

### 1️⃣ **Fonte Original: Dados Mockados**

📁 `apps/playground/src/mocks/data.ts`

Os dados são **gerados automaticamente** usando a biblioteca **Faker.js**:

```typescript
// Gera 12 regras mockadas baseadas nos opcionais
const regrasMock: Regra[] = opcionaisMock.slice(0, 12).map((opcional) => {
  return {
    id: regraId++,
    uuid: faker.string.uuid(),
    codigo: Number(`${opcional.codigo}${faker.string.numeric({ length: 2 })}`),
    nome: `${faker.company.buzzVerb()} ${opcional.nome}`,
    conteudo: JSON.stringify({...}),
    desabilitada: faker.datatype.boolean({ probability: 0.15 }),
    escopos: [...],
    entidade: null, // Será preenchido depois
  };
});
```

**O que é gerado:**

- ✅ 12 regras de exemplo
- ✅ Códigos únicos (ex: 59436, 81384)
- ✅ Nomes aleatórios (ex: "mission-critical convergence")
- ✅ Conteúdo JSON com estrutura de regras
- ✅ Escopos aleatórios (LATAM, EMEA, APAC, NORTE)
- ✅ Entidades vinculadas

---

### 2️⃣ **Serviço Mock: Simula API**

📁 `apps/playground/src/mocks/regraService.ts`

O `RegraServiceMock` **simula chamadas de API** com delay de 200ms:

```typescript
export class RegraServiceMock implements RegraService {
  private regras = [...regrasMock]; // Copia dos dados mockados

  async listar(): Promise<Regra[]> {
    await delay(200); // Simula latência de rede
    return JSON.parse(JSON.stringify(this.regras));
  }

  async buscarPorCodigo(codigo: number): Promise<Regra | null> {
    await delay(200);
    const encontrado = this.regras.find((regra) => regra.codigo === codigo);
    return encontrado ? JSON.parse(JSON.stringify(encontrado)) : null;
  }

  async salvar(regra: Regra): Promise<Regra> {
    await delay(200);
    // Salva na memória (não persiste em banco de dados)
    // ...
  }
}
```

**Características:**

- ⏱️ Simula delay de rede (200ms)
- 💾 Armazena dados **em memória** (não persiste)
- 🔄 Recarrega a lista após salvar/remover
- ✅ Valida entidades antes de salvar

---

### 3️⃣ **MSW (Mock Service Worker): Intercepta Requisições HTTP**

📁 `apps/playground/src/mocks/handlers.ts`

O **MSW** intercepta requisições HTTP reais e as redireciona para o serviço mock:

```typescript
http.get("/api/regras", async () => {
  const data = await regSvc.listar(); // Chama RegraServiceMock
  return HttpResponse.json(data);
}),

http.get("/api/regras/:codigo", async ({ params }) => {
  const codigo = toNumber(params.codigo);
  const regra = await regSvc.buscarPorCodigo(codigo);
  return regra ? HttpResponse.json(regra) : notFound();
}),

http.post("/api/regras", async ({ request }) => {
  const body = (await request.json()) as Regra;
  const saved = await regSvc.salvar(body);
  return HttpResponse.json(saved, { status: 201 });
}),
```

**O que faz:**

- 🎯 Intercepta requisições para `/api/regras/*`
- 🔀 Redireciona para o `RegraServiceMock`
- 📡 Retorna respostas JSON como uma API real
- ⚡ Funciona **sem backend real**

---

### 4️⃣ **Store Pinia: Gerencia Estado Global**

📁 `apps/playground/src/stores/regra.ts`

O **Pinia Store** gerencia o estado das regras na aplicação:

```typescript
export const useRegraStore = defineStore("regra", () => {
  const itens = ref<Regra[]>([]); // Lista de regras
  const selecionada = ref<Regra | null>(null); // Regra atual
  const carregando = ref(false); // Estado de loading
  const erro = ref<string | null>(null); // Erros

  let service: RegraService | null = new RegraServiceMock();

  async function carregar(): Promise<void> {
    carregando.value = true;
    itens.value = await service.listar(); // Chama o serviço mock
    carregando.value = false;
  }

  async function selecionarPorCodigo(codigo: number): Promise<void> {
    carregando.value = true;
    selecionada.value = await service.buscarPorCodigo(codigo);
    carregando.value = false;
  }

  async function salvar(regra: Regra): Promise<Regra> {
    const salva = await service.salvar(regra);
    await carregar(); // Recarrega a lista
    selecionada.value = salva;
    return salva;
  }
});
```

**Responsabilidades:**

- 📦 Armazena lista de regras
- 🎯 Gerencia regra selecionada
- ⏳ Controla estado de loading
- 🔄 Sincroniza com o serviço mock

---

### 5️⃣ **Páginas Vue: Consomem o Store**

📁 `apps/playground/src/pages/torq/RegraListPage.vue`
📁 `apps/playground/src/pages/torq/EditorRegrasPage.vue`

As páginas **consomem o store** para exibir e editar dados:

#### **RegraListPage.vue** (Listagem)

```typescript
const regraStore = useRegraStore();

onMounted(() => {
  if (!regraStore.itens.length) {
    regraStore.carregar(); // Carrega do serviço mock
  }
});

const itens = computed(() => regraStore.itens); // Usa dados do store
```

#### **EditorRegrasPage.vue** (Editor)

```typescript
const regraStore = useRegraStore();

async function carregarRegra() {
  await regraStore.selecionarPorCodigo(codigoParam);
  if (regraStore.selecionada) {
    formulario = regraStore.selecionada; // Preenche formulário
  }
}

async function salvarRegra() {
  const salva = await regraStore.salvar(formulario); // Salva via store
}
```

---

## 📋 Diagrama do Fluxo

```
┌─────────────────────────────────────────────────────────────┐
│ 1. FONTE: data.ts                                           │
│    └─> Gera dados mockados com Faker.js                    │
│        • 12 regras                                          │
│        • Entidades                                          │
│        • Escopos                                            │
└─────────────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────────────┐
│ 2. SERVIÇO: regraService.ts                                 │
│    └─> RegraServiceMock                                      │
│        • listar() → Retorna array de regras                 │
│        • buscarPorCodigo() → Retorna regra específica       │
│        • salvar() → Salva em memória                        │
│        • remover() → Remove da memória                      │
└─────────────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────────────┐
│ 3. MSW: handlers.ts                                          │
│    └─> Intercepta requisições HTTP                          │
│        • GET /api/regras → Chama service.listar()          │
│        • GET /api/regras/:codigo → Chama service.buscar()   │
│        • POST /api/regras → Chama service.salvar()         │
│        • DELETE /api/regras/:id → Chama service.remover()   │
└─────────────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────────────┐
│ 4. STORE: stores/regra.ts                                   │
│    └─> useRegraStore (Pinia)                                │
│        • itens → Array de regras                            │
│        • selecionada → Regra atual                          │
│        • carregar() → Busca do serviço                       │
│        • salvar() → Salva via serviço                       │
└─────────────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────────────┐
│ 5. PÁGINAS: RegraListPage.vue / EditorRegrasPage.vue        │
│    └─> Consomem o store                                      │
│        • Exibem dados na tela                                │
│        • Permitem edição                                     │
│        • Salvam alterações                                   │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔍 Detalhes Importantes

### ✅ **Dados são Temporários**

- Os dados são armazenados **apenas em memória**
- Ao recarregar a página, os dados voltam ao estado inicial
- Alterações **não persistem** entre sessões

### ✅ **Simula API Real**

- O MSW intercepta requisições HTTP reais
- Retorna respostas JSON como uma API real
- Inclui delays para simular latência de rede

### ✅ **Faker.js Gera Dados Realistas**

- Nomes, códigos e estruturas aleatórias
- Mas sempre os **mesmos dados** (seed fixo: 20251107)
- Útil para desenvolvimento e testes

### ✅ **Store Centraliza Estado**

- Todas as páginas usam o mesmo store
- Mudanças em uma página refletem em outras
- Facilita sincronização de dados

---

## 🎓 Explicação para Iniciantes

Imagine que você tem uma **caixa de brinquedos** (dados mockados):

1. **A caixa** (`data.ts`) contém 12 brinquedos (regras) que foram criados automaticamente.

2. **O assistente** (`regraService.ts`) sabe onde está cada brinquedo e pode:
   - Listar todos os brinquedos
   - Encontrar um brinquedo específico
   - Adicionar novos brinquedos
   - Remover brinquedos

3. **O interceptador** (`handlers.ts`) fica de olho quando você pede algo e redireciona para o assistente.

4. **A prateleira** (`store`) guarda os brinquedos que você está usando agora.

5. **A tela** (`páginas Vue`) mostra os brinquedos da prateleira e permite que você os edite.

**Importante:** Tudo acontece na memória do computador. Quando você fecha o navegador, os dados desaparecem (exceto os dados iniciais que sempre voltam).

---

## 🔧 Como Trocar para API Real

Para usar uma API real no futuro, basta:

1. **Criar um novo serviço** que faz requisições HTTP reais:

```typescript
export class RegraServiceReal implements RegraService {
  async listar(): Promise<Regra[]> {
    const response = await fetch("/api/regras");
    return response.json();
  }
  // ... outros métodos
}
```

2. **Trocar no store**:

```typescript
let service: RegraService | null = new RegraServiceReal(); // Ao invés de Mock
```

3. **Desabilitar o MSW** em produção.

---

## 📝 Resumo

| Componente          | Função              | Localização             |
| ------------------- | ------------------- | ----------------------- |
| **data.ts**         | Gera dados mockados | `mocks/data.ts`         |
| **regraService.ts** | Simula API          | `mocks/regraService.ts` |
| **handlers.ts**     | Intercepta HTTP     | `mocks/handlers.ts`     |
| **store**           | Gerencia estado     | `stores/regra.ts`       |
| **páginas**         | Exibe dados         | `pages/torq/*.vue`      |

**Fluxo:** `data.ts` → `regraService.ts` → `handlers.ts` → `store` → `páginas`
