# 📖 Guia: Lista de Entidades e Relacionamentos

**Caso de Uso:** Navegação de entidades do sistema e seus relacionamentos
**Arquivo Principal:** `rules-editor/vue-app/src/views/cadastro/Entidades.vue`

---

## 🎯 Objetivo

Permitir que o usuário navegue por uma estrutura hierárquica de entidades, visualize relacionamentos e edite entidades.

---

## 📊 Estrutura de Dados

```typescript
interface EntidadeNode {
  id: number;
  nome: string;
  filhos?: EntidadeNode[];
  tipo?: string;
  relacionamentos?: Relacionamento[];
}
```

---

## 🎨 Configuração do TorqTreeView

### Props Essenciais

```vue
<TorqTreeView
  :items="registros"
  item-key="id"
  item-text="nome"
  item-children="filhos"
  :search="filtro"
  open-all
  activatable
/>
```

### Slots Customizados

#### Append: Botão Editar

```vue
<template #append="{ item }">
  <div class="flex items-center gap-2">
    <TorqTooltip text="Editar">
      <TorqIcon
        icon="mdi:square-edit-outline"
        class="hover:text-primary cursor-pointer"
        @click="editar(item.id)"
      />
    </TorqTooltip>
    <TorqIcon
      icon="mdi:dots-vertical"
      color="var(--color-gray-700)"
    />
  </div>
</template>
```

---

## 🔄 Fluxo de Funcionamento

### 1. Carregamento

```typescript
async function buscarEntidades() {
  this.loading = true;

  const httpResult = await axios.get("/api/entidade");
  const entidadesPermitidas = httpResult.data.map((item) => this.filtrarEntidade(item));

  this.registros = entidadesPermitidas;
  this.loading = false;
}
```

### 2. Abertura Automática

```typescript
onMounted(() => {
  // openAll já faz isso automaticamente
  // Mas podemos customizar se necessário
  this.openAll(this.open, this.registros);
});

function openAll(openItems: (string | number)[], collection: EntidadeNode[]) {
  for (const registro of collection) {
    openItems.push(registro.id);
    if (registro.filhos) {
      this.openAll(openItems, registro.filhos);
    }
  }
}
```

### 3. Edição

```typescript
function editar(id: number) {
  this.$router.push(`/entidade/${id}`);
}
```

---

## ✅ Checklist de Implementação

- [ ] Configurar `itemKey="id"`
- [ ] Configurar `itemText="nome"`
- [ ] Configurar `itemChildren="filhos"`
- [ ] Configurar `openAll` para abrir todos os nós
- [ ] Implementar slot `#append` com botão editar
- [ ] Implementar busca/filtro
- [ ] Tratar navegação para edição

---

## 📚 Referências

- [API Specification](../api-spec.md)
- [Tokens Reference](../tokens-reference.md)
