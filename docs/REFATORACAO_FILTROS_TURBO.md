# 🔧 Refatoração: Centralização dos Filtros do Turbo

## 📋 O Problema

Antes desta refatoração, a mesma combinação de filtros do Turbo aparecia repetidamente em vários lugares do projeto:

```
--filter=@torq/tokens --filter=@torq/ds --filter=@torq/preset-vite
```

Esta combinação foi encontrada em **5 lugares diferentes**:

1. `package.json` - script `build:packages`
2. `package.json` - script `postinstall`
3. `scripts/dev.js` - script de desenvolvimento (unificado, cross-platform)
4. `docker-compose.yml` - configuração do Docker (2 vezes)
5. `.gitlab-ci.yml` - pipeline de CI/CD (4 vezes)

### Por que isso é um problema?

Imagine que você precisa adicionar um novo pacote à lista de filtros. Você teria que:

- Procurar em todos os arquivos
- Atualizar manualmente cada ocorrência
- Correr o risco de esquecer algum lugar
- Se esquecer, o projeto pode quebrar em alguns ambientes mas funcionar em outros

É como ter o mesmo número de telefone escrito em vários lugares diferentes - se você mudar o número, precisa atualizar em todos os lugares, e é fácil esquecer algum.

## ✅ A Solução

Criamos um **script centralizado** que define os filtros em um único lugar. Agora, quando precisamos usar esses filtros, simplesmente chamamos o script.

### Como funciona?

Criamos um arquivo chamado `scripts/turbo-filters.js` que funciona como uma "caixa" que contém a lista de filtros. Quando você pede para abrir a caixa, ela te entrega a lista completa.

**Antes:**

```bash
# Em cada lugar, você tinha que escrever tudo de novo:
turbo build --filter=@torq/tokens --filter=@torq/ds --filter=@torq/preset-vite
```

**Depois:**

```bash
# Agora você só chama o script que já sabe quais são os filtros:
turbo build $(node scripts/turbo-filters.js)
```

### O que o script faz?

O script `turbo-filters.js` é muito simples:

1. Define uma lista com os nomes dos pacotes essenciais
2. Transforma essa lista no formato que o Turbo precisa (`--filter=nome`)
3. Retorna tudo como uma única string

É como ter uma receita de bolo escrita em um lugar, e sempre que você quer fazer o bolo, você consulta a receita ao invés de decorar todos os ingredientes.

## 🔄 Onde foi aplicado?

Atualizamos todos os lugares onde os filtros apareciam:

### 1. `package.json`

- `build:packages`: Agora usa `$(node scripts/turbo-filters.js)`
- `postinstall`: Agora usa `$(node scripts/turbo-filters.js)`

### 2. `scripts/dev.js`

- Obtém os filtros através de `execSync("node scripts/turbo-filters.js")`
- Usa os filtros no comando do Turbo para buildar os packages essenciais

### 3. `docker-compose.yml`

- Ambos os serviços (dev e storybook) agora usam a variável `TURBO_FILTERS`

### 4. `.gitlab-ci.yml`

- Todos os jobs de teste e build agora usam `TURBO_FILTERS`

## 💡 Benefícios

1. **Manutenção mais fácil**: Se precisar adicionar ou remover um pacote, só precisa mudar em um lugar
2. **Menos erros**: Não há risco de esquecer de atualizar algum lugar
3. **Consistência**: Todos os lugares sempre usam exatamente os mesmos filtros
4. **Legibilidade**: O código fica mais limpo e fácil de entender

## 🧪 Como testar?

Para verificar se o script está funcionando:

```bash
node scripts/turbo-filters.js
```

Isso deve retornar:

```
--filter=@torq/tokens --filter=@torq/ds --filter=@torq/preset-vite
```

## 📝 Como adicionar um novo pacote?

Se no futuro você precisar adicionar um novo pacote à lista de filtros essenciais:

1. Abra o arquivo `scripts/turbo-filters.js`
2. Adicione o nome do pacote no array `ESSENTIAL_PACKAGES`
3. Pronto! Todos os lugares que usam esse script automaticamente vão incluir o novo pacote

**Exemplo:**

```javascript
const ESSENTIAL_PACKAGES = [
  "@torq/tokens",
  "@torq/ds",
  "@torq/preset-vite",
  "@torq/novo-pacote", // ← Adicione aqui
];
```

## 🎯 Resumo

**Antes:** Filtros repetidos em 5+ lugares diferentes
**Depois:** Filtros definidos em 1 lugar único, usado por todos

É como mudar de ter várias cópias de uma chave espalhadas pela casa para ter uma única chave mestra que abre todas as portas.
