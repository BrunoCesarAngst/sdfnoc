# 📖 Guia: Equipamentos Modernizáveis

**Caso de Uso:** Seleção de opções/componentes de equipamentos modernizáveis
**Arquivo Principal:** `business/vue-app/src/views/equipamentoModernizavel/SelecaoOpcoes.vue`

---

## 🎯 Objetivo

Permitir que o usuário navegue por uma estrutura hierárquica de opções de equipamento, valide seleções e adicione opções ao equipamento.

---

## 📊 Estrutura de Dados

```typescript
interface EquipamentoNode {
  id: number;
  name: string;
  opcao: {
    id: number;
    nome: string;
    tipoNo: 1 | 2 | 3 | 4; // 1=conjunto, 2=componente, 3=opção, 4=opção folha
    noFolha: boolean;
    filhos?: EquipamentoNode[];
    ordem?: number;
  };
}
```

---

## 🎨 Configuração do TorqTreeView

### Props Essenciais

```vue
<TorqTreeView
  :items="itensArvore"
  item-key="id"
  item-text="name"
  :get-children="(item) => item.opcao?.filhos"
  :types="tipoNoIconMap"
  :on-before-activate="validarOpcao"
  activatable
  :active.sync="active"
  :search="formataPesquisaArvore()"
/>
```

### ⚠️ Path Aninhado

**Problema:** `itemChildren="opcao.filhos"` não é suportado diretamente.

**Solução:** Usar prop `getChildren` como função:

```typescript
const getChildren = (item: EquipamentoNode) => {
  return item.opcao?.filhos;
};
```

### Mapeamento de Ícones por tipoNo

```typescript
const tipoNoIconMap = {
  "1": {
    // Conjunto
    icon: (item, isOpen) => (isOpen ? "mdi:folder-open" : "mdi:folder"),
    color: "var(--color-warning-600)",
  },
  "2": {
    // Componente
    icon: (item, isOpen) =>
      isOpen ? "mdi:folder-settings-variant" : "mdi:folder-settings-variant-outline",
    color: "var(--color-brand-600)",
  },
  "3": {
    // Opção
    icon: (item, isOpen) => (isOpen ? "mdi:wrench" : "mdi:wrench-outline"),
    color: "var(--color-success-600)",
  },
  "4": {
    // Opção folha
    icon: (item) => {
      const opcao = item.opcao;
      if (opcao.noFolha && opcaoAdicionavel(opcao)) {
        return "mdi:checkbox-marked-circle";
      }
      return "mdi:checkbox-blank-circle-outline";
    },
    color: "var(--color-gray-900)",
  },
};
```

### Validação Antes de Ativar

```typescript
async function validarOpcao(item: EquipamentoNode): Promise<boolean> {
  const opcao = item.opcao;

  // Só pode selecionar opções folha
  if (!opcao.noFolha) return false;

  // Verifica se é excludente
  if (isOpcaoExcludente(opcao, itensArvore)) return false;

  // Verifica se componente tem opção obrigatória
  if (isComponenteDaOpcaoObrigatorio(opcao, itensArvore)) {
    return isOpcaoObrigatoria(opcao, itensArvore);
  }

  return true;
}
```

### Estilos Condicionais

```vue
<template #label="{ item }">
  <span
    v-if="!item.opcao.noFolha"
    class="text-fg"
  >
    {{ item.name }}
  </span>
  <span
    v-else-if="opcaoAdicionavel(item.opcao)"
    class="text-fg font-bold"
  >
    {{ item.name }}
  </span>
  <span
    v-else
    class="text-fg-tertiary"
  >
    {{ item.name }}
  </span>
</template>
```

---

## 🔄 Fluxo de Funcionamento

### 1. Carregamento Inicial

```typescript
async function carregaComponentes() {
  for (const estrutura of this.estruturasMP) {
    const res = await componentesParaEstrutura(estrutura.id, params);
    Vue.set(this.mapaItensArvore, estrutura.id, this.converteOpcoesEmItens(res.data));
  }

  this.idEstruturaSelecionada = this.estruturasMP[0].id;
  this.itensArvore = this.mapaItensArvore[this.idEstruturaSelecionada];
}
```

### 2. Seleção de Opção

```typescript
watch("active", async (active) => {
  if (!active.length) return;

  const item = this.procuraOpcaoPeloID(this.itensArvore, active[0]);

  // Carregar imagem da opção
  if (item?.opcao) {
    const image = await imagemDaOpcao({
      opcao: item.opcao.id,
      width: 250,
      height: 250,
    });
    this.image = image;
  }
});
```

### 3. Adição de Opção

```typescript
function adicionaOpcao() {
  const opcaoAdicionar = this.procuraOpcaoPeloID(
    this.itensArvore,
    this.opcaoSelecionadaArvore.id,
  ).opcao;

  const novaOpcao = {
    opcaoDaSerie: false,
    opcaoSelecionadaValida: true,
    no: {
      id: opcaoAdicionar.id,
      nome: opcaoAdicionar.nome,
    },
    // ... outros campos
  };

  // Carregar opções complementares
  await this.carregaOpcoesComplementaresDaOpcao(novaOpcao);

  this.equipamento.opcoesSelecionadasEquipamento.push(novaOpcao);
  this.active = [];
}
```

---

## ✅ Checklist de Implementação

- [ ] Configurar `itemKey="id"`
- [ ] Configurar `itemText="name"`
- [ ] Implementar `getChildren` para path aninhado `opcao.filhos`
- [ ] Configurar `types` com mapeamento de ícones por `tipoNo`
- [ ] Implementar `onBeforeActivate` para validação
- [ ] Implementar estilos condicionais baseados em `opcaoAdicionavel`
- [ ] Tratar seleção para carregar imagem
- [ ] Implementar validações (excludentes, obrigatórios)

---

## 📚 Referências

- [API Specification](../api-spec.md)
- [Tokens Reference](../tokens-reference.md)
