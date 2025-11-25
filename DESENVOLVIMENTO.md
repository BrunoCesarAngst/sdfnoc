# Torq Design System - Guia de Desenvolvimento

## 🚀 Como rodar o projeto

### Desenvolvimento com Docker (Recomendado)

O modo Docker oferece ambiente isolado e consistente, ideal para equipes.

```bash
# Inicia tudo automaticamente (tokens, ds, playground, storybook)
pnpm dev
```

Isso irá:

1. Instalar dependências automaticamente
2. Buildar packages essenciais (@torq/tokens, @torq/ds)
3. Gerar safelist do Tailwind
4. Iniciar containers Docker com hot reload
5. Disponibilizar:
   - 📍 Playground: http://localhost:5173
   - 📍 Storybook: http://localhost:6006

### Desenvolvimento Local (Sem Docker)

Para desenvolvimento mais rápido localmente, use múltiplos terminais:

#### Opção 1: Desenvolvimento Completo

```bash
# Terminal 1: Buildar tokens e DS em modo watch
pnpm build:tokens && pnpm dev:ds

# Terminal 2: Rodar a documentação (Storybook)
pnpm dev:docs

# Terminal 3: Rodar o playground
pnpm dev:playground
```

#### Opção 2: Apenas Documentação

```bash
# Usa DS já buildado (mais rápido para visualizar)
pnpm dev:docs
```

#### Opção 3: Watch Mode Completo

```bash
# Todos os packages em watch mode simultaneamente
pnpm dev:all
```

## 🔄 Sincronização Automática

### Mudanças nos Tokens (`packages/tokens/src/`)

Os tokens são a base do design system. Quando você modifica:

1. **Edite** os arquivos em `packages/tokens/src/`:
   - `theme.css` - Tokens principais
   - `primitives.css` - Tokens primitivos
   - `semantic-tokens.css` - Tokens semânticos
   - `tailwind-theme.css` - Tema Tailwind

2. **Execute**:

   ```bash
   pnpm build:tokens
   ```

3. **Resultado**: As aplicações recarregam automaticamente (hot reload)

### Mudanças no DS (`packages/ds/src/`)

Quando você cria ou modifica componentes/composables:

1. **Edite** os arquivos:
   - Componentes: `packages/ds/src/components/Torq*.vue`
   - Composables: `packages/ds/src/composables/useTorq*.ts`

2. **Execute** (em ordem):

   ```bash
   # 1. Gerar safelist (importante para classes Tailwind)
   pnpm safelist

   # 2. Rebuildar o package
   pnpm build:ds

   # 3. Se usando Docker, reiniciar (ou hot reload automático)
   pnpm dev:docker
   ```

3. **Resultado**: Mudanças visíveis nas aplicações

**Nota**: Em modo watch (`pnpm dev:ds`), o passo 2 é automático, mas a safelist ainda precisa ser gerada manualmente quando criar novos componentes.

### Mudanças nas Aplicações (`apps/docs/` ou `apps/playground/`)

1. **Edite** os arquivos normalmente
2. **Hot reload automático** - Sem necessidade de rebuild

## 📁 Estrutura de Desenvolvimento

```
packages/
├── tokens/          # Design tokens (cores, espaçamentos, etc.)
│   └── src/
│       ├── theme.css              # Tokens principais
│       ├── primitives.css         # Tokens primitivos
│       ├── semantic-tokens.css    # Tokens semânticos
│       └── tailwind-theme.css     # Tema Tailwind
│
└── ds/              # Componentes Vue + composables
    └── src/
        ├── components/            # Componentes Vue (.vue)
        ├── composables/          # Composables TypeScript (.ts)
        ├── utils/                # Utilitários
        ├── index.ts              # Exports públicos
        ├── i18n.ts               # Internacionalização
        └── messages.ts           # Mensagens traduzidas

apps/
├── docs/            # Documentação do DS (Storybook)
│   └── src/
│       ├── stories/              # Stories do Storybook
│       └── __tests__/           # Testes unitários
│
└── playground/      # Playground para testar componentes
    └── src/
        └── App.vue              # Demo dos componentes
```

## 🎨 Como usar os componentes

### Importação Básica

```vue
<script setup lang="ts">
import { TorqBtn, TorqInput, useTorqDarkMode } from "@torq/ds";
</script>

<template>
  <TorqBtn
    variant="primary"
    @click="handleClick"
  >
    Clique aqui
  </TorqBtn>

  <TorqInput
    v-model="text"
    placeholder="Digite algo..."
  />
</template>
```

### Usando Composables

```vue
<script setup lang="ts">
import { useTorqDarkMode, useTorqBtn } from "@torq/ds";

const { isDark, toggle } = useTorqDarkMode();
const { handleClick } = useTorqBtn({
  onClick: () => console.log("Clicado!"),
});
</script>

<template>
  <button @click="toggle">
    {{ isDark ? "Claro" : "Escuro" }}
  </button>
</template>
```

### Exemplo Completo com Formulário

```vue
<script setup lang="ts">
import { TorqTextField, TorqDateField, TorqMoneyField, TorqCheckbox, TorqBtn } from "@torq/ds";
import { ref } from "vue";

const nome = ref("");
const data = ref("");
const valor = ref("");
const aceito = ref(false);
</script>

<template>
  <form>
    <TorqTextField
      v-model="nome"
      label="Nome"
      placeholder="Seu nome"
    />

    <TorqDateField
      v-model="data"
      label="Data"
    />

    <TorqMoneyField
      v-model="valor"
      label="Valor"
      currency="BRL"
    />

    <TorqCheckbox
      v-model="aceito"
      label="Aceito os termos"
    />

    <TorqBtn
      variant="primary"
      type="submit"
    >
      Enviar
    </TorqBtn>
  </form>
</template>
```

## 🌙 Tema Escuro

O Design System suporta tema escuro/claro automaticamente:

```vue
<script setup lang="ts">
import { useTorqDarkMode } from "@torq/ds";

const { isDark, toggle, setDark, setLight } = useTorqDarkMode();
</script>

<template>
  <button @click="toggle">
    {{ isDark ? "🌙 Escuro" : "☀️ Claro" }}
  </button>

  <!-- Ou usar diretamente -->
  <button @click="setDark">Modo Escuro</button>
  <button @click="setLight">Modo Claro</button>
</template>
```

## 🌍 Internacionalização (i18n)

O sistema inclui suporte a múltiplos idiomas:

```vue
<script setup lang="ts">
import { useTorqIntl, initI18n } from "@torq/ds";

// Inicializar i18n (geralmente no main.ts)
initI18n({ locale: "pt-BR" });

// Usar em componentes
const { t, formatNumber, formatDate, formatCurrency } = useTorqIntl();
</script>

<template>
  <p>{{ t("welcome") }}</p>
  <p>{{ formatNumber(1234.56) }}</p>
  <p>{{ formatDate(new Date()) }}</p>
  <p>{{ formatCurrency(100, "BRL") }}</p>
</template>
```

## 📝 Criando um Novo Componente

### Passo 1: Criar o Componente

```vue
<!-- packages/ds/src/components/TorqMeuComponent.vue -->
<script setup lang="ts">
interface Props {
  label?: string;
}

defineProps<Props>();
</script>

<template>
  <div class="torq-meu-component">
    <slot>{{ label }}</slot>
  </div>
</template>
```

### Passo 2: Criar Composable (Opcional)

```typescript
// packages/ds/src/composables/useTorqMeuComponent.ts
export function useTorqMeuComponent() {
  const handleAction = () => {
    // Lógica do componente
  };

  return {
    handleAction,
  };
}
```

### Passo 3: Exportar

```typescript
// packages/ds/src/index.ts
export { default as TorqMeuComponent } from "./components/TorqMeuComponent.vue";
export { useTorqMeuComponent } from "./composables/useTorqMeuComponent";
```

### Passo 4: Gerar Safelist e Rebuildar

```bash
pnpm safelist          # Gera safelist Tailwind
pnpm build:ds          # Rebuilda o package
```

### Passo 5: Testar

Use no playground ou crie uma story no Storybook:

```typescript
// apps/docs/src/stories/components/TorqMeuComponent.stories.ts
import type { Meta, StoryObj } from "@storybook/vue3";
import TorqMeuComponent from "./TorqMeuComponent.vue";

const meta: Meta<typeof TorqMeuComponent> = {
  title: "Components/TorqMeuComponent",
  component: TorqMeuComponent,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Meu Componente",
  },
};
```

## 🧪 Testes

### Rodar Testes

```bash
# Todos os testes
pnpm test

# Com cobertura
pnpm test:coverage

# UI interativa (Vitest UI)
pnpm test:ui
```

### Criar Testes de Snapshot

```typescript
// apps/docs/src/__tests__/TorqMeuComponent.spec.ts
import { mount } from "@vue/test-utils";
import { describe, it, expect } from "vitest";
import TorqMeuComponent from "@torq/ds";

describe("TorqMeuComponent", () => {
  it("deve renderizar corretamente", () => {
    const wrapper = mount(TorqMeuComponent, {
      props: { label: "Teste" },
    });

    expect(wrapper.html()).toMatchSnapshot();
  });
});
```

## 🐛 Troubleshooting

### Mudanças não aparecem

1. **Verificar safelist**:

   ```bash
   pnpm safelist
   ```

2. **Rebuildar packages**:

   ```bash
   pnpm build:packages
   ```

3. **Reiniciar containers** (se usando Docker):

   ```bash
   pnpm dev:docker
   ```

4. **Limpar cache do Vite**:

   ```bash
   rm -rf apps/playground/node_modules/.vite
   rm -rf apps/docs/node_modules/.vite
   ```

5. **Hard refresh no navegador**: `Ctrl+Shift+R` (Windows/Linux) ou `Cmd+Shift+R` (Mac)

### Hot Reload não funciona

Para problemas detalhados com Hot Reload, consulte o guia completo:

- **[Guia Completo de Hot Reload](./docs/HOT_RELOAD.md)** - Documentação completa sobre HMR e troubleshooting

### Erro de tipos TypeScript

```bash
# Rebuildar tipos
pnpm build:ds
```

### Portas já em uso

```bash
# Verificar o que está usando a porta
# Windows PowerShell
netstat -ano | findstr :5173

# Linux/Mac
lsof -i :5173

# Parar containers Docker
docker-compose down
```

### Dependências desatualizadas

```bash
# Limpar e reinstalar
pnpm clean:full
pnpm install
pnpm dev:setup
```

## 💡 Dicas de Desenvolvimento

1. **Use modo watch** para desenvolvimento contínuo:

   ```bash
   pnpm dev:ds       # Watch do DS
   pnpm dev:tokens   # Watch dos tokens
   ```

2. **Safelist é crítica**: Sempre gere após criar novos componentes que usam classes Tailwind dinâmicas.
   - O lint-staged já gera automaticamente quando você modifica componentes
   - O CI/CD valida que a safelist está atualizada

3. **Hot reload funciona** para mudanças em componentes quando em modo watch ou Docker. Veja [Guia de Hot Reload](./docs/HOT_RELOAD.md) para detalhes.

4. **Storybook é seu amigo**: Crie stories para testar componentes isoladamente.

5. **TypeScript strict**: O projeto usa TypeScript em modo strict - aproveite o autocomplete e verificação de tipos.

## 📝 Padrões de Código

### Logging

**NUNCA use `console.log`, `console.error`, etc. diretamente em código de produção.**

Use o sistema de logging centralizado do Design System:

```typescript
import { logger } from "@torq/ds";

// ✅ CORRETO
logger.debug("Mensagem de debug", { dados: "adicionais" });
logger.info("Informação importante");
logger.warn("Aviso");
logger.error("Erro capturado", error, { contexto: "adicional" });
```

**Para logs de debug apenas em desenvolvimento:**

```typescript
// ✅ CORRETO - Logs condicionais apenas em DEV
if (import.meta.env.DEV) {
  // eslint-disable-next-line no-console
  console.log("Debug info");
}
```

**❌ EVITAR:**

```typescript
// ❌ ERRADO - Logs diretos sem guard DEV
console.log("Algo aconteceu");
console.error("Erro:", error);
```

### Remoção de Código de Debug

**Antes de fazer commit, remova:**

- Código de debug temporário
- `console.log` de desenvolvimento
- Elementos visuais de debug (ex: `<div>DEBUG: ...</div>`)
- Comentários TODO/FIXME que não são relevantes

**Checklist antes de commit:**

- [ ] Nenhum `console.log/error/debug` em código de produção
- [ ] Código de debug removido ou condicionado a `import.meta.env.DEV`
- [ ] Safelist atualizada (gerada automaticamente pelo lint-staged)
- [ ] Testes passando
- [ ] Lint e formatação OK

## 📚 Recursos Adicionais

- [README.md](./README.md) - Visão geral do projeto
- [ESTRUTURA_PROJETO.md](./ESTRUTURA_PROJETO.md) - Arquitetura detalhada
- [Guia de Versionamento](./VERSIONAMENTO.md) - Como versionar o projeto
- [Changelog](./CHANGELOG.md) - Histórico de mudanças
- [Scripts README](./scripts/README.md) - Documentação dos scripts
- [Guia de Hot Reload](./docs/HOT_RELOAD.md) - Documentação completa sobre HMR
- [Configuração GitLab](./docs/CONFIGURACAO_GITLAB.md) - Configuração de CI/CD
- [Storybook](http://localhost:6006) - Documentação interativa dos componentes
