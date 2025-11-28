# 📖 Guia: Editor de Regras de Negócio

**Caso de Uso:** Editor visual de regras hierárquicas
**Arquivo Principal:** `rules-editor/vue-app/src/components/RegraEditavel.vue`

---

## 🎯 Objetivo

Permitir que o usuário edite visualmente regras de negócio complexas com estrutura hierárquica, incluindo condicionais, iterações e atribuições.

---

## 📊 Estrutura de Dados

```typescript
interface RegraNode {
  id: string; // Ex: "001", "e-001", "s-001"
  label: string; // Ex: "Se (Velocidade >= 100)"
  tipo: "ExpressaoCondicional" | "Atribuicao" | "Iteracao" | "Então" | "Senão" | "bloco";
  comentado?: boolean;
  comentario?: string; // Exibido como: "label // comentario"
  icon?: string; // Caminho GIF: "/assets/expressaoCondicional.gif"
  children?: RegraNode[];
  funcao?: string;
  estado?: {
    funcao?: string;
  };
}
```

---

## 🎨 Configuração do TorqTreeView

### Props Essenciais

```vue
<TorqTreeView
  :items="instrucoesArvore"
  item-key="id"
  item-text="label"
  item-children="children"
  :highlight-search="true"
  :highlight-fade-duration="10"
  :editable="true"
  :keybinds="regraKeybinds"
  activatable
  :active.sync="nodeData"
  open-all
  @node-edited="salvarEdicao"
  @contextmenu="showContext"
/>
```

### Slots Customizados

#### Prepend: IDs e Ícones

```vue
<template #prepend="{ item }">
  <!-- ID visível -->
  <span
    :class="['item-id', item.id === clicado ? 'true' : 'false']"
    class="text-fg-muted mr-2 text-xs"
  >
    {{ item.id }}
  </span>

  <!-- Ícone do tipo (GIF) -->
  <img
    v-if="item.icon"
    :src="item.icon"
    class="h-4 w-4"
    alt=""
  />
</template>
```

#### Label: Highlight e Comentários

```vue
<template #label="{ item }">
  <TorqTreeViewInlineEdit
    v-if="isEditing && editingItemId === item.id"
    :value="item.label"
    :multiline="false"
    @save="(value) => salvarEdicao(item, value)"
    @cancel="cancelarEdicao"
  />
  <span
    v-else
    :class="[
      'rounded-md px-2 py-1 text-sm transition',
      'hover:bg-surface-hover',
      item.comentado ? 'text-fg-secondary italic' : 'text-fg',
      item.id === itemClicado ? 'blinking-green' : '',
    ]"
    @dblclick="enableEditing(item)"
    @contextmenu.prevent="showContext($event, item)"
  >
    <!-- Split text para highlight -->
    <span
      v-for="(part, index) in splitText(
        item.label + ' ' + (item.comentario ? '//' + item.comentario : ''),
      )"
      :key="index"
    >
      <span
        v-if="part.highlight"
        :class="['highlight', { 'fade-out': isFading }]"
      >
        {{ part.text }}
      </span>
      <span v-else>{{ part.text }}</span>
    </span>
  </span>
</template>
```

### Highlight de Busca

```typescript
import { useTorqTreeSearch } from "@torq/ds";

const { splitText, isFading } = useTorqTreeSearch({
  searchQuery: computed(() => searchQuery.value),
  highlightFadeDuration: 10,
});
```

### Keybinds Customizados

```typescript
const regraKeybinds = {
  "ctrl+s": (item: RegraNode) => {
    salvarRegra();
  },
  "ctrl+c": (item: RegraNode) => {
    copiarNo(item);
  },
  "ctrl+x": (item: RegraNode) => {
    cortarNo(item);
  },
  "ctrl+v": (item: RegraNode) => {
    colarNo(item);
  },
  "ctrl+d": (item: RegraNode) => {
    duplicarNo(item);
  },
};
```

### Edição Inline

```typescript
import { useTorqTreeInlineEdit } from "@torq/ds";

const { isEditing, editingItemId, startEdit, saveEdit, cancelEdit } = useTorqTreeInlineEdit({
  initialValue: "",
  validator: (value) => value.length > 0 || "Campo obrigatório",
  onSave: async (value) => {
    await salvarEdicao(itemClicado, value);
  },
});

function enableEditing(item: RegraNode) {
  editingItemId.value = item.id;
  startEdit();
}
```

---

## 🔄 Fluxo de Funcionamento

### 1. Inicialização

```typescript
async function inicializarArvore(arvore = this.arvoreRegra) {
  const arvoreMontada = await this.montaArvore(arvore);
  this.instrucoesArvore = arvoreMontada;
  this.pegaTodosItensParaAbrir(this.instrucoesArvore);
}
```

### 2. Busca com Highlight

```typescript
watch("searchQuery", (query) => {
  // O highlight é gerenciado automaticamente pelo useTorqTreeSearch
  // O splitText divide o texto em partes destacadas
});
```

### 3. Edição Inline

```typescript
function enableEditing(item: RegraNode) {
  editingItemId.value = item.id;
  isEditing.value = true;
}

async function salvarEdicao(item: RegraNode, newValue: string) {
  const oldValue = item.label;
  item.label = newValue;

  // Atualizar árvore real
  atualizarArvoreReal(item, newValue);

  // Emitir evento
  emit("node-edited", item, oldValue, newValue);

  isEditing.value = false;
  editingItemId.value = null;
}
```

### 4. Menu de Contexto

```typescript
function showContext(event: MouseEvent, item: RegraNode) {
  this.clicado = item.id;
  event.preventDefault();

  const contextMenuX = event.clientX;
  const contextMenuY = event.clientY;

  this.$emit("open-context-menu", false, contextMenuX, contextMenuY, item);
}
```

### 5. Adição de Instrução

```typescript
function novaInstrucaoRecebida(instrucao) {
  const id = this.generateShortUUID();
  const instrucoes = this.resolveInstrucoes(id, "", instrucao);

  // Adicionar na posição correta
  this.adicionarItem(
    this.instrucoesArvore,
    instrucao.referenciaDePosicao,
    instrucoes.instrucaoArvoreVisual,
  );

  // Atualizar estado
  store.state.arvoreRegraMontada = this.instrucoesArvore;
  this.$emit("atualiza-arvore", this.instrucoesArvore);
}
```

---

## ✅ Checklist de Implementação

- [ ] Configurar `itemKey="id"`
- [ ] Configurar `itemText="label"`
- [ ] Configurar `itemChildren="children"`
- [ ] Implementar slot `#prepend` com IDs e ícones GIF
- [ ] Implementar slot `#label` com highlight e comentários
- [ ] Configurar `highlightSearch` e `highlightFadeDuration`
- [ ] Implementar `useTorqTreeSearch` para highlight
- [ ] Configurar `editable` e `onEdit`
- [ ] Implementar `useTorqTreeInlineEdit` para edição
- [ ] Configurar `keybinds` customizados
- [ ] Tratar menu de contexto
- [ ] Implementar adição/remoção de instruções

---

## 📚 Referências

- [API Specification](../api-spec.md)
- [Tokens Reference](../tokens-reference.md)
