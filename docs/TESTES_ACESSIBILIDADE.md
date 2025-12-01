# 🧪 Guia Completo: Testes de Acessibilidade e Validação de Contraste

## 📚 O que são Testes de Acessibilidade?

**Testes de acessibilidade** são verificações automatizadas que garantem que seu código HTML/CSS/JavaScript segue as regras de acessibilidade WCAG (Web Content Accessibility Guidelines). Essas regras garantem que pessoas com deficiências possam usar sua aplicação.

---

## 🔍 O que é o axe-core?

### Conceito Simples

Imagine que você tem um **inspetor automático** que olha para sua página web e verifica se ela está acessível. Esse inspetor é o **axe-core**.

### Como Funciona (Passo a Passo)

1. **Você renderiza o componente** no navegador ou DOM virtual
2. **O axe-core analisa** todo o HTML gerado
3. **Ele verifica mais de 50 regras** diferentes de acessibilidade
4. **Retorna uma lista** de problemas encontrados (violações)

### O que o axe-core Verifica?

| Categoria                 | O que Verifica                                  | Exemplo                                    |
| ------------------------- | ----------------------------------------------- | ------------------------------------------ |
| **Contraste de Cores**    | Se o texto tem contraste suficiente com o fundo | Texto cinza claro em fundo branco = ❌     |
| **Atributos ARIA**        | Se elementos têm labels adequados               | Botão só com ícone sem `aria-label` = ❌   |
| **Navegação por Teclado** | Se tudo pode ser usado sem mouse                | Botão que não recebe foco = ❌             |
| **Estrutura Semântica**   | Se usa tags HTML corretas                       | `<div>` clicável em vez de `<button>` = ❌ |
| **Tamanhos de Touch**     | Se botões são grandes o suficiente              | Botão menor que 44x44px = ❌               |
| **Labels e Textos**       | Se imagens têm texto alternativo                | `<img>` sem `alt` = ❌                     |

---

## 🎨 O que é Validação de Contraste?

### Conceito Simples

**Contraste** é a diferença de brilho entre o texto e o fundo. Quanto maior o contraste, mais fácil de ler.

### Escala de Contraste

- **1:1** = Mesma cor (impossível ler) ❌
- **4.5:1** = Mínimo WCAG AA para texto normal ✅
- **7:1** = Mínimo WCAG AAA (mais rigoroso) ✅
- **21:1** = Preto vs Branco (máximo possível) ✅

### Regras WCAG

| Tipo de Texto         | Contraste Mínimo (AA) | Contraste Mínimo (AAA) |
| --------------------- | --------------------- | ---------------------- |
| Texto normal (< 18px) | **4.5:1**             | **7:1**                |
| Texto grande (≥ 18px) | **3:1**               | **4.5:1**              |
| Estados hover/focus   | **4.5:1**             | **7:1**                |

### Como Calcular Contraste?

O contraste é calculado usando uma fórmula matemática que considera:

- Luminância (brilho) de cada cor
- Diferentes tipos de daltonismo
- Modo claro e escuro

**Fórmula simplificada:**

```
Contraste = (Luminância mais clara + 0.05) / (Luminância mais escura + 0.05)
```

---

## 🛠️ Como Implementar no Projeto

### 1. Testes Unitários com `vitest-axe`

**O que é:** Testa o componente isolado, sem navegador real.

**Quando usar:** Para testes rápidos durante desenvolvimento.

**Exemplo:**

```typescript
import { axe } from "vitest-axe";
import { mount } from "@vue/test-utils";
import { TorqBtn } from "@torq/ds";

test("não deve ter violações de acessibilidade", async () => {
  const wrapper = mount(TorqBtn, {
    props: { variant: "primary" },
    slots: { default: "Clique aqui" },
  });

  // axe() analisa e retorna violações
  const results = await axe(wrapper.element);

  // Se houver violações, o teste falha
  expect(results.violations.length).toBe(0);
});
```

**O que acontece:**

1. Renderiza o componente
2. `axe()` analisa o HTML gerado
3. Verifica todas as regras WCAG
4. Se encontrar problemas, o teste falha com detalhes

---

### 2. Testes E2E com `axe-playwright`

**O que é:** Testa o componente no navegador real.

**Quando usar:** Para testes mais realistas, antes de deploy.

**Exemplo:**

```typescript
import { injectAxe, checkA11y } from "axe-playwright";

test("não deve ter violações de acessibilidade", async ({ page }) => {
  await page.goto("/?path=/story/components-torqbtn--default");

  // Injeta axe-core no navegador
  await injectAxe(page);

  const button = page.locator('[data-testid="torq-btn"]');

  // Verifica acessibilidade (falha se houver problemas)
  await checkA11y(page, button, {
    detailedReport: true,
  });
});
```

**O que acontece:**

1. Abre navegador real
2. Navega para a página
3. Injeta axe-core no navegador
4. Analisa o componente renderizado
5. Verifica interações reais (hover, focus, etc)

---

### 3. Validação de Contraste Automatizada

**O que é:** Script que valida se as cores dos tokens atendem WCAG.

**Quando usar:** Durante build ou em CI/CD.

**Exemplo de uso:**

```bash
# Executar validação de contraste
node scripts/validate-contrast.js
```

**O que o script faz:**

1. Lê tokens de cores do projeto
2. Calcula contraste entre combinações (texto vs fundo)
3. Valida se atendem WCAG AA (4.5:1)
4. Gera relatório de problemas

**Saída esperada:**

```
🔍 Validando contraste de cores dos botões...

✅ primary: Contraste 4.8:1 (OK)
✅ secondary: Contraste 5.2:1 (OK)
❌ danger: Contraste 3.8:1 é menor que o mínimo 4.5:1 (WCAG AA)
```

---

## 📊 Tipos de Violações que o axe-core Encontra

### 1. Violações Críticas (Critical)

- **Impacto:** Alto - impede uso completo
- **Exemplo:** Botão sem label, não focável

### 2. Violações Sérias (Serious)

- **Impacto:** Médio - dificulta uso
- **Exemplo:** Contraste insuficiente, falta aria-label

### 3. Violações Moderadas (Moderate)

- **Impacto:** Baixo - inconveniente
- **Exemplo:** Ordem de foco não ideal

### 4. Violações Menores (Minor)

- **Impacto:** Muito baixo - melhorias
- **Exemplo:** Sugestões de melhoria

---

## 🎯 Exemplo Prático: Testando o TorqBtn

### Cenário 1: Botão Normal

```typescript
test("botão normal deve passar em todos os testes", async () => {
  const wrapper = mount(TorqBtn, {
    props: { variant: "primary" },
    slots: { default: "Salvar" },
  });

  const results = await axe(wrapper.element);

  // Verifica que não há violações
  expect(results.violations.length).toBe(0);

  // Verifica contraste especificamente
  const contrastViolations = results.violations.filter((v) => v.id === "color-contrast");
  expect(contrastViolations.length).toBe(0);
});
```

**O que é verificado:**

- ✅ Tem texto visível
- ✅ Contraste adequado
- ✅ Pode receber foco
- ✅ Tem tamanho mínimo (44x44px)
- ✅ Usa tag `<button>` correta

---

### Cenário 2: Botão Só com Ícone

```typescript
test("botão só com ícone DEVE ter aria-label", async () => {
  // ❌ SEM aria-label - deve ter violação
  const wrapperSemLabel = mount(TorqBtn, {
    props: { icon: "mdi:plus" },
  });

  const results = await axe(wrapperSemLabel.element);

  // Verifica violação de "button-name"
  const hasViolation = results.violations.some((v) => v.id === "button-name");

  // Se não tiver aria-label, deve ter violação
  expect(hasViolation).toBe(true);

  // ✅ COM aria-label - não deve ter violação
  const wrapperComLabel = mount(TorqBtn, {
    props: {
      icon: "mdi:plus",
      ariaLabel: "Adicionar",
    },
  });

  const resultsComLabel = await axe(wrapperComLabel.element);
  expect(resultsComLabel.violations.length).toBe(0);
});
```

---

## 🔧 Configuração no Projeto

### Dependências Necessárias

```json
{
  "devDependencies": {
    "vitest-axe": "^0.1.0", // Para testes unitários
    "axe-playwright": "^2.2.2" // Para testes E2E
  }
}
```

### Configuração do Storybook

O Storybook já tem o addon `@storybook/addon-a11y` configurado, que:

- Mostra violações diretamente nas stories
- Valida automaticamente ao abrir uma story
- Mostra relatório visual de problemas

---

## 📈 Benefícios dos Testes Automatizados

### 1. **Detecção Precoce**

- Encontra problemas antes de chegar em produção
- Economiza tempo de revisão manual

### 2. **Consistência**

- Garante que todos os componentes seguem as mesmas regras
- Evita regressões (problemas que voltam)

### 3. **Documentação**

- Os testes servem como documentação viva
- Mostram o comportamento esperado

### 4. **Conformidade Legal**

- Ajuda a atender requisitos legais de acessibilidade
- Reduz risco de processos

---

## 🚀 Próximos Passos

1. **Adicionar testes para TorqBtn** (já criados em `TorqBtn.a11y.spec.ts`)
2. **Executar validação de contraste** regularmente
3. **Integrar no CI/CD** para validação automática
4. **Treinar equipe** sobre acessibilidade

---

## 📖 Referências

- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [axe-core Documentation](https://github.com/dequelabs/axe-core)
- [Contrast Checker](https://webaim.org/resources/contrastchecker/)
