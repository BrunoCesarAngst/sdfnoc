# 🎨 Referência de Tokens: TorqTreeView

**Versão:** 1.0.0
**Fonte:** `packages/tokens/src/`

---

## 🎨 Cores

### Primárias

```css
/* Azul Real - Ícones principais, seleção */
--color-brand-600: oklch(0.53 0.17 250);
--color-primary: var(--color-brand-600);
```

**Uso:** Ícones de itens principais, background de seleção.

### Estados

```css
/* Verde Esmeralda - Opções válidas */
--color-success-600: oklch(0.65 0.15 155);

/* Âmbar Quente - Conjuntos */
--color-warning-600: oklch(0.72 0.15 75);

/* Vermelho - Erros, itens bloqueados */
--color-error-600: oklch(0.6 0.16 25);
```

**Uso:**

- `success-600`: Opções adicionáveis
- `warning-600`: Conjuntos/grupos
- `error-600`: Erros, validações

### Neutras

```css
/* Links/ícones secundários */
--color-gray-500: oklch(0.6 0 0);

/* Texto secundário */
--color-gray-700: oklch(0.28 0 0);
```

**Uso:**

- `gray-500`: Ícones de links, itens secundários
- `gray-700`: Texto secundário, desabilitado

### Semânticos

```css
/* Fundo */
--color-bg: var(--color-gray-50);

/* Texto principal */
--color-fg: var(--color-gray-900);

/* Texto secundário */
--color-fg-secondary: var(--color-gray-600);

/* Texto terciário */
--color-fg-tertiary: var(--color-gray-500);

/* Fundo elevado (hover) */
--color-bg-elevated: var(--color-gray-100);
```

**Uso:**

- `bg`: Fundo do container
- `fg`: Texto principal dos nós
- `fg-secondary`: Texto secundário (italic, comentários)
- `fg-tertiary`: Texto terciário (desabilitado, obsoleto)
- `bg-elevated`: Hover state dos nós

---

## 📝 Tipografia

### Tamanhos

```css
--text-xs: 0.75rem; /* 12px - IDs, badges */
--text-sm: 0.875rem; /* 14px - Labels em dense */
--text-base: 1rem; /* 16px - Labels padrão */
```

**Uso:**

- `text-xs`: IDs visíveis, badges
- `text-sm`: Labels quando `dense={true}`
- `text-base`: Labels padrão

### Pesos

```css
--font-weight-normal: 400;
--font-weight-medium: 500;
--font-weight-bold: 700;
```

**Uso:**

- `normal`: Texto padrão
- `medium`: Texto destacado
- `bold`: Texto com flag, opções adicionáveis

---

## 📏 Espaçamento

```css
--spacing-1: 0.25rem; /* 4px - Gap entre ícone e texto */
--spacing-2: 0.5rem; /* 8px - Padding horizontal */
--spacing-3: 0.75rem; /* 12px - Padding vertical */
--spacing-4: 1rem; /* 16px - Indentação por nível */
```

**Uso:**

- `spacing-1`: Gap entre ícone e label
- `spacing-2`: Padding horizontal dos nós
- `spacing-3`: Padding vertical dos nós
- `spacing-4`: Indentação por nível hierárquico

---

## 🔲 Border Radius

```css
--radius-sm: 0.25rem; /* 4px - Badges, chips */
--radius-md: 0.5rem; /* 8px - Nodes */
```

**Uso:**

- `radius-sm`: Badges, chips
- `radius-md`: Bordas dos nós

---

## 🌑 Tema Escuro

Todos os tokens acima suportam tema escuro automaticamente via `data-theme="dark"`:

```css
:root[data-theme="dark"] {
  --color-bg: var(--color-gray-900);
  --color-fg: var(--color-gray-50);
  --color-fg-secondary: var(--color-gray-300);
  /* ... */
}
```

**Uso:** Aplicado automaticamente quando `data-theme="dark"` está presente no `:root`.

---

## 📋 Mapeamento de Classes Tailwind

### Cores

| Token                  | Tailwind Class      | Uso               |
| ---------------------- | ------------------- | ----------------- |
| `--color-brand-600`    | `text-brand-600`    | Ícones principais |
| `--color-success-600`  | `text-success-600`  | Opções válidas    |
| `--color-warning-600`  | `text-warning-600`  | Conjuntos         |
| `--color-error-600`    | `text-error-600`    | Erros             |
| `--color-gray-500`     | `text-gray-500`     | Links secundários |
| `--color-fg`           | `text-fg`           | Texto principal   |
| `--color-fg-secondary` | `text-fg-secondary` | Texto secundário  |
| `--color-fg-tertiary`  | `text-fg-tertiary`  | Texto terciário   |
| `--color-bg-elevated`  | `bg-elevated`       | Hover state       |

### Tipografia

| Token                  | Tailwind Class | Uso             |
| ---------------------- | -------------- | --------------- |
| `--text-xs`            | `text-xs`      | IDs, badges     |
| `--text-sm`            | `text-sm`      | Labels dense    |
| `--text-base`          | `text-base`    | Labels padrão   |
| `--font-weight-bold`   | `font-bold`    | Texto destacado |
| `--font-weight-medium` | `font-medium`  | Texto médio     |

### Espaçamento

| Token         | Tailwind Class | Uso                |
| ------------- | -------------- | ------------------ |
| `--spacing-1` | `gap-1`        | Gap ícone-texto    |
| `--spacing-2` | `px-2`         | Padding horizontal |
| `--spacing-3` | `py-3`         | Padding vertical   |
| `--spacing-4` | `ml-4`         | Indentação nível   |

### Border Radius

| Token         | Tailwind Class | Uso    |
| ------------- | -------------- | ------ |
| `--radius-sm` | `rounded-sm`   | Badges |
| `--radius-md` | `rounded-md`   | Nodes  |

---

## 📚 Referências

- [Design Document](./design-doc.md)
- [API Specification](./api-spec.md)
- [Component Guides](./component-guides/)
