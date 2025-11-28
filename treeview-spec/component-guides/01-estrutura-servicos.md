# 📖 Guia: Estrutura de Serviços e Peças (Reparo)

**Caso de Uso:** Seleção de serviços e peças para reparos de elevador
**Arquivo Principal:** `business/vue-app/src/views/reparo/EstruturaServico.vue`

---

## 🎯 Objetivo

Permitir que o usuário navegue por uma estrutura hierárquica de serviços e peças, selecione itens e os adicione a um reparo.

---

## 📊 Estrutura de Dados

```typescript
interface EstruturaServicoNode {
  uuid: string;
  id: number;
  descricaoInternacionalizada: string;
  tipo:
    | "conjunto"
    | "link"
    | "linkPai"
    | "estruturaServico"
    | "estruturaServicoLink"
    | "estruturaPeca"
    | "estruturaPecaLink";
  filhos?: EstruturaServicoNode[];
  observacoesInternacionalizada?: string;
  imagemNoEstruturaServico?: string;
  flag?: boolean;
  visivelSomenteCSC?: boolean;
  obsoleta?: boolean;
}
```

---

## 🎨 Configuração do TorqTreeView

### Props Essenciais

```vue
<TorqTreeView
  :items="arvoreSelecionada.filhos"
  item-key="uuid"
  item-text="descricaoInternacionalizada"
  item-children="filhos"
  :load-children="buscarFilhos"
  :types="tipoIconMap"
  activatable
  :active.sync="selecionados"
  @observations-shown="mostrarObservacoes"
/>
```

### Mapeamento de Ícones por Tipo

```typescript
const tipoIconMap = {
  conjunto: {
    icon: (item, isOpen) =>
      isOpen ? "mdi:folder-settings-variant" : "mdi:folder-settings-variant-outline",
    color: "var(--color-brand-600)",
  },
  link: {
    icon: (item, isOpen) =>
      isOpen ? "mdi:folder-settings-variant" : "mdi:folder-settings-variant-outline",
    color: "var(--color-gray-500)",
  },
  linkPai: {
    icon: (item, isOpen) =>
      isOpen ? "mdi:folder-settings-variant" : "mdi:folder-settings-variant-outline",
    color: "var(--color-gray-500)",
  },
  estruturaServico: {
    icon: (item, isOpen) => (isOpen ? "mdi:settings" : "mdi:settings-outline"),
    color: "var(--color-brand-600)",
  },
  estruturaServicoLink: {
    icon: (item, isOpen) => (isOpen ? "mdi:settings" : "mdi:settings-outline"),
    color: "var(--color-gray-500)",
  },
  estruturaPeca: {
    icon: (item, isOpen) => (isOpen ? "mdi:table-eye" : "mdi:table"),
    color: "var(--color-brand-600)",
  },
  estruturaPecaLink: {
    icon: (item, isOpen) => (isOpen ? "mdi:table-eye" : "mdi:table"),
    color: "var(--color-gray-500)",
  },
};
```

### Estilos Condicionais

```vue
<template #label="{ item }">
  <span :class="getNodeClasses(item)">
    {{ item.descricaoInternacionalizada }}
  </span>
</template>
```

```typescript
function getNodeClasses(node: EstruturaServicoNode): string {
  const classes: string[] = [];

  if (node.flag) {
    classes.push("font-bold");
  }

  if (node.visivelSomenteCSC) {
    classes.push("italic text-fg-secondary");
  }

  if (node.obsoleta) {
    classes.push("line-through text-fg-tertiary");
  }

  return classes.join(" ");
}
```

---

## 🔄 Fluxo de Funcionamento

### 1. Carregamento Inicial

```typescript
async function alterouArvore() {
  this.carregando = true;
  this.arvoreSelecionada = { filhos: [] };

  const data = await buscarEstruturaSelecionada(this.tipoEstruturaSelecionada.id);

  this.arvoreSelecionada = data;
  this.carregando = false;
}
```

### 2. Carregamento Lazy de Filhos

```typescript
async function buscarFilhos(item: EstruturaServicoNode) {
  const tipo = item.tipo;
  const res = await buscarProximoNivel(item.id, { tipo });

  item.filhos = res.data;

  // ⭐ NOVO: Emitir observações se existirem
  if (item.observacoesInternacionalizada?.length > 0) {
    this.$emit("observations-shown", item, item.observacoesInternacionalizada);
  }
}
```

### 3. Seleção de Item

```typescript
watch("selecionados", async (selecionados) => {
  if (!selecionados.length) return;

  const item = selecionados[0];

  if (
    ["estruturaPeca", "estruturaPecaLink", "estruturaServico", "estruturaServicoLink"].includes(
      item.tipo,
    )
  ) {
    const res = await buscarArvoreServicoPeca(item.id, item.tipo);
    this.arvoreServicoPecas = [res];

    // Habilitar botão incluir se for peça válida
    if (res.servico && ["estruturaPeca", "estruturaPecaLink"].includes(item.tipo)) {
      this.botaoIncluir = true;
    }
  }
});
```

### 4. Preview Lateral (Opcional)

```vue
<TorqTreeViewPreview
  :selected-item="selecionados[0]"
  :visible="!!selecionados.length"
  position="right"
  width="400px"
>
  <template #preview-content="{ item }">
    <TorqTreeView
      v-if="arvoreServicoPecas.length"
      :items="arvoreServicoPecas"
      item-children="pecas"
      item-key="uuid"
      item-text="descricaoInternacionalizada"
      open-all
    />
  </template>
</TorqTreeViewPreview>
```

---

## ✅ Checklist de Implementação

- [ ] Configurar `itemKey="uuid"`
- [ ] Configurar `itemText="descricaoInternacionalizada"`
- [ ] Configurar `itemChildren="filhos"`
- [ ] Implementar `loadChildren` para lazy loading
- [ ] Configurar `types` com mapeamento de ícones
- [ ] Implementar estilos condicionais no slot `#label`
- [ ] Tratar evento `@observations-shown`
- [ ] Implementar preview lateral (opcional)
- [ ] Validar antes de incluir no reparo

---

## 📚 Referências

- [API Specification](../api-spec.md)
- [Tokens Reference](../tokens-reference.md)
