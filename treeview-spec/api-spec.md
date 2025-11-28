# 📡 API Specification: TorqTreeView

**Versão:** 1.0.0
**Última Atualização:** 2024

---

## 📋 Índice

1. [TorqTreeView - Props](#torqtreeview---props)
2. [TorqTreeView - Events](#torqtreeview---events)
3. [TorqTreeView - Slots](#torqtreeview---slots)
4. [TorqTreeViewPreview - Props](#torqtreeviewpreview---props)
5. [TorqTreeViewInlineEdit - Props](#torqtreeviewinlineedit---props)
6. [Composables](#composables)

---

## TorqTreeView - Props

### Props Existentes (Mantidas)

```typescript
interface TorqTreeViewProps {
  // Dados
  items: readonly TorqTreeItem[];
  itemKey?: string; // Padrão: 'id'
  itemText?: string; // Padrão: 'name'
  itemChildren?: string; // Padrão: 'children'

  // Seleção e Expansão
  open?: readonly (string | number)[];
  openAll?: boolean;
  activatable?: boolean; // Padrão: true
  active?: readonly (string | number)[];
  returnObject?: boolean; // Padrão: false

  // Busca
  search?: string;
  searchDebounce?: number; // Padrão: 300ms

  // Estilo
  color?: string; // Padrão: 'brand'
  dense?: boolean; // Padrão: false
  types?: TorqTreeTypes;

  // Lazy Loading
  loadChildren?: (item: TorqTreeItem) => Promise<TorqTreeItem[]>;

  // Virtualização
  virtual?: boolean; // Padrão: false
  containerHeight?: number; // Padrão: 400px
  itemHeight?: number; // Padrão: 32px

  // Drag & Drop
  draggable?: boolean; // Padrão: false
}
```

### Props Novas (Aditivas)

```typescript
interface TorqTreeViewPropsExtended extends TorqTreeViewProps {
  // ⭐ NOVO: Função alternativa para obter filhos (suporta paths aninhados)
  getChildren?: (item: TorqTreeItem) => readonly TorqTreeItem[] | undefined;

  // ⭐ NOVO: Validação antes de ativar
  onBeforeActivate?: (item: TorqTreeItem) => boolean | Promise<boolean>;

  // ⭐ NOVO: Keybinds customizados
  keybinds?: Record<string, (item: TorqTreeItem) => void>;

  // ⭐ NOVO: Highlight de busca
  highlightSearch?: boolean; // Padrão: false
  highlightFadeDuration?: number; // Padrão: 10 (segundos)

  // ⭐ NOVO: Edição inline
  editable?: boolean; // Padrão: false
  onEdit?: (item: TorqTreeItem, newValue: string) => void | Promise<void>;

  // ⭐ NOVO: Preview
  showPreview?: boolean; // Padrão: false
  previewPosition?: "left" | "right" | "bottom"; // Padrão: 'right'
  previewWidth?: string; // Padrão: '400px'
}
```

### Detalhamento das Props Novas

#### `getChildren`

**Tipo:** `(item: TorqTreeItem) => readonly TorqTreeItem[] | undefined`
**Opcional:** Sim
**Descrição:** Função alternativa para obter filhos de um item. Útil para paths aninhados como `opcao.filhos`.

**Exemplo:**

```typescript
<TorqTreeView
  :items="items"
  :get-children="(item) => item.opcao?.filhos"
/>
```

#### `onBeforeActivate`

**Tipo:** `(item: TorqTreeItem) => boolean | Promise<boolean>`
**Opcional:** Sim
**Descrição:** Callback chamado antes de ativar um nó. Retorna `false` para cancelar a ativação.

**Exemplo:**

```typescript
<TorqTreeView
  :items="items"
  :on-before-activate="(item) => item.tipo !== 'desabilitado'"
/>
```

#### `keybinds`

**Tipo:** `Record<string, (item: TorqTreeItem) => void>`
**Opcional:** Sim
**Descrição:** Keybinds customizados. Chaves são combinações de teclas (ex: `'ctrl+s'`, `'ctrl+c'`).

**Exemplo:**

```typescript
<TorqTreeView
  :items="items"
  :keybinds="{
    'ctrl+s': (item) => salvar(item),
    'ctrl+c': (item) => copiar(item)
  }"
/>
```

#### `highlightSearch`

**Tipo:** `boolean`
**Opcional:** Sim
**Padrão:** `false`
**Descrição:** Habilita highlight visual dos termos de busca no label.

#### `highlightFadeDuration`

**Tipo:** `number`
**Opcional:** Sim
**Padrão:** `10`
**Descrição:** Duração em segundos do fade-out do highlight após busca.

#### `editable`

**Tipo:** `boolean`
**Opcional:** Sim
**Padrão:** `false`
**Descrição:** Habilita edição inline de labels (double-click).

#### `onEdit`

**Tipo:** `(item: TorqTreeItem, newValue: string) => void | Promise<void>`
**Opcional:** Sim
**Descrição:** Callback chamado ao salvar edição inline.

#### `showPreview`

**Tipo:** `boolean`
**Opcional:** Sim
**Padrão:** `false`
**Descrição:** Habilita preview lateral ao selecionar item.

#### `previewPosition`

**Tipo:** `'left' | 'right' | 'bottom'`
**Opcional:** Sim
**Padrão:** `'right'`
**Descrição:** Posição do preview lateral.

#### `previewWidth`

**Tipo:** `string`
**Opcional:** Sim
**Padrão:** `'400px'`
**Descrição:** Largura do preview (desktop).

---

## TorqTreeView - Events

### Events Existentes (Mantidos)

```typescript
interface TorqTreeViewEvents {
  "update:open": (value: readonly (string | number)[]) => void;
  "update:active": (value: readonly (string | number)[]) => void;
  contextmenu: (event: MouseEvent, item: TorqTreeItem) => void;
  "load-error": (error: unknown, item: TorqTreeItem) => void;
}
```

### Events Novos (Aditivos)

```typescript
interface TorqTreeViewEventsExtended extends TorqTreeViewEvents {
  // ⭐ NOVO: Observações ao carregar filhos
  "observations-shown": (item: TorqTreeItem, message: string) => void;

  // ⭐ NOVO: Item editado
  "node-edited": (item: TorqTreeItem, oldValue: string, newValue: string) => void;

  // ⭐ NOVO: Preview aberto/fechado
  "preview-opened": (item: TorqTreeItem) => void;
  "preview-closed": () => void;
}
```

### Detalhamento dos Events Novos

#### `observations-shown`

**Payload:** `{ item: TorqTreeItem, message: string }`
**Quando:** Após carregar filhos lazy, se `observacoesInternacionalizada` existir.

**Exemplo:**

```typescript
<TorqTreeView
  @observations-shown="(item, message) => mostrarAlerta(message)"
/>
```

#### `node-edited`

**Payload:** `{ item: TorqTreeItem, oldValue: string, newValue: string }`
**Quando:** Após salvar edição inline.

**Exemplo:**

```typescript
<TorqTreeView
  @node-edited="(item, oldValue, newValue) => console.log('Editado:', newValue)"
/>
```

#### `preview-opened`

**Payload:** `{ item: TorqTreeItem }`
**Quando:** Preview lateral é aberto.

#### `preview-closed`

**Payload:** `void`
**Quando:** Preview lateral é fechado.

---

## TorqTreeView - Slots

### Slots Existentes (Mantidos)

```vue
<template #prepend="{ item, type }">
  <!-- Ícone ou conteúdo antes do label -->
</template>

<template #label="{ item, type }">
  <!-- Label customizado -->
</template>

<template #append="{ item, type }">
  <!-- Conteúdo após o label (botões, badges, etc) -->
</template>
```

### Slots Novos (Aditivos)

```vue
<!-- ⭐ NOVO: Conteúdo do preview lateral -->
<template #preview="{ item }">
  <!-- Conteúdo do preview -->
</template>

<template #preview-header="{ item }">
  <!-- Cabeçalho do preview -->
</template>

<template #preview-content="{ item }">
  <!-- Corpo do preview -->
</template>

<template #preview-footer="{ item }">
  <!-- Rodapé do preview -->
</template>
```

---

## TorqTreeViewPreview - Props

```typescript
interface TorqTreeViewPreviewProps {
  // Item selecionado
  selectedItem: TorqTreeItem | null;

  // Visibilidade
  visible: boolean;

  // Posição
  position?: "left" | "right" | "bottom"; // Padrão: 'right'

  // Dimensões
  width?: string; // Padrão: '400px'
  height?: string; // Padrão: 'auto'

  // Comportamento
  closeOnClickOutside?: boolean; // Padrão: true
  closeOnEscape?: boolean; // Padrão: true

  // Estilo
  title?: string;
  showCloseButton?: boolean; // Padrão: true
}
```

---

## TorqTreeViewInlineEdit - Props

```typescript
interface TorqTreeViewInlineEditProps {
  // Valor
  value: string;

  // Configuração
  placeholder?: string;
  multiline?: boolean; // Padrão: false
  maxLength?: number;

  // Validação
  validateOnBlur?: boolean; // Padrão: true
  validator?: (value: string) => boolean | string;

  // Estilo
  class?: string;
}
```

### Events

```typescript
interface TorqTreeViewInlineEditEvents {
  save: (value: string) => void;
  cancel: () => void;
  validate: (isValid: boolean, message?: string) => void;
}
```

---

## Composables

### useTorqTreeSearch

```typescript
interface UseTorqTreeSearchOptions {
  searchQuery: Ref<string>;
  highlightFadeDuration?: number; // Padrão: 10
}

interface UseTorqTreeSearchReturn {
  splitText: (text: string) => Array<{ text: string; highlight: boolean }>;
  isFading: Ref<boolean>;
  highlightClass: string;
}
```

**Uso:**

```typescript
const { splitText, isFading } = useTorqTreeSearch({
  searchQuery: ref("busca"),
  highlightFadeDuration: 10,
});
```

### useTorqTreeInlineEdit

```typescript
interface UseTorqTreeInlineEditOptions {
  initialValue: string;
  validator?: (value: string) => boolean | string;
  onSave?: (value: string) => void | Promise<void>;
  onCancel?: () => void;
}

interface UseTorqTreeInlineEditReturn {
  isEditing: Ref<boolean>;
  editingValue: Ref<string>;
  error: Ref<string | null>;
  startEdit: () => void;
  saveEdit: () => Promise<void>;
  cancelEdit: () => void;
}
```

**Uso:**

```typescript
const { isEditing, editingValue, startEdit, saveEdit, cancelEdit } = useTorqTreeInlineEdit({
  initialValue: "Texto inicial",
  validator: (value) => value.length > 0 || "Campo obrigatório",
  onSave: async (value) => await salvar(value),
});
```

### useTorqTreeValidation

```typescript
interface UseTorqTreeValidationOptions {
  onBeforeActivate?: (item: TorqTreeItem) => boolean | Promise<boolean>;
  allowedTypes?: string[];
  validateNodeState?: (item: TorqTreeItem) => { valid: boolean; message?: string };
}

interface UseTorqTreeValidationReturn {
  canActivate: (item: TorqTreeItem) => Promise<boolean>;
  validateType: (item: TorqTreeItem) => boolean;
  validateState: (item: TorqTreeItem) => { valid: boolean; message?: string };
}
```

**Uso:**

```typescript
const { canActivate, validateType, validateState } = useTorqTreeValidation({
  onBeforeActivate: async (item) => {
    if (item.tipo === "bloqueado") return false;
    return true;
  },
  allowedTypes: ["servico", "peca"],
});
```

---

## 📚 Referências

- [Design Document](./design-doc.md)
- [Component Guides](./component-guides/)
- [Tokens Reference](./tokens-reference.md)
