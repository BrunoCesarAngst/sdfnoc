# 🚀 Como Continuar a Transformação STATELESS

## 📊 **SITUAÇÃO ATUAL**

✅ **Concluído**: 6 componentes (22% do total)
⏳ **Pendente**: 21 componentes (78% restante)

---

## 📋 **CHECKLIST PARA CADA COMPONENTE**

Use este guia passo a passo para transformar os componentes restantes:

### **Passo 1: Identificar Estados Internos**
```typescript
// Procure por ref() no código
const minhaVar = ref(valorInicial); // ⬅️ Este precisa ser transformado
const outraVar = ref(false); // ⬅️ Este também
```

### **Passo 2: Adicionar Props Controladas**
```typescript
export interface Props {
  // Props existentes...

  // ✅ ADICIONAR: Props controladas
  minhaVar?: TipoDoValor;
  outraVar?: boolean;
}
```

### **Passo 3: Adicionar Emits de Update**
```typescript
export interface Emits {
  // Emits existentes...

  // ✅ ADICIONAR: Emits de update
  (e: "update:minha-var", value: TipoDoValor): void;
  (e: "update:outra-var", value: boolean): void;
}
```

### **Passo 4: Transformar ref() em computed()**
```typescript
// ❌ REMOVER
const minhaVar = ref(valorInicial);

// ✅ ADICIONAR
const minhaVar = computed({
  get: () => props.minhaVar ?? valorInicial,
  set: (value) => emit("update:minha-var", value),
});
```

### **Passo 5: Atualizar Interface de Retorno**
```typescript
export interface Return {
  // ❌ REMOVER Ref
  minhaVar: Ref<TipoDoValor>;

  // ✅ ADICIONAR ComputedRef
  minhaVar: ComputedRef<TipoDoValor>;
}
```

### **Passo 6: Atualizar Métodos**
```typescript
// ❌ ANTES
function metodo() {
  minhaVar.value = novoValor; // Modifica diretamente
}

// ✅ DEPOIS
function metodo() {
  emit("update:minha-var", novoValor); // Só avisa
}
```

### **Passo 7: Remover Watchers Desnecessários**
```typescript
// ❌ REMOVER
watch(() => props.minhaVar, (val) => {
  minhaVar.value = val;
});
```

### **Passo 8: Atualizar Imports**
```typescript
// ❌ ANTES
import { ref, watch, type Ref } from "vue";

// ✅ DEPOIS
import { computed, type ComputedRef } from "vue";
```

---

## 🎯 **ORDEM SUGERIDA DE TRANSFORMAÇÃO**

### **Fase 1: Componentes Simples** (Recomendado começar aqui)

#### Formulários Restantes:
1. **TorqDateField** - Campo de data (simples)
2. **TorqMoneyField** - Campo monetário (simples)
3. **TorqTextField** - Campo de texto avançado (médio)
4. **TorqComboField** - Campo combinado (complexo)

#### Navegação:
5. **TorqBreadcrumb** - Breadcrumb (simples)
6. **TorqTabs** - Abas (médio)
7. **TorqStepper** - Stepper (médio)
8. **TorqFooter** - Rodapé (simples)

---

### **Fase 2: Componentes de Interface**

#### Feedback:
9. **TorqAlert** - Alertas (simples)
10. **TorqDialog** - Diálogos (médio)
11. **TorqConfirmDialog** - Confirmação (simples)
12. **TorqNotifications** - Notificações (médio)

#### Overlay:
13. **TorqToolbar** - Barra de ferramentas (médio)
14. **TorqContextMenu** - Menu de contexto (médio)

---

### **Fase 3: Componentes Complexos**

#### Data Display:
15. **TorqTreeView** - Árvore (complexo)
16. **TorqDataTable** - Tabela (muito complexo)
17. **TorqCrudList** - Lista CRUD (complexo)

#### Layout:
18. **TorqSplitter** - Divisor (médio)

#### Utility:
19. **TorqChip** - Chips (simples)
20. **TorqTimelineItem** - Timeline (simples)
21. **TorqJsonEditor** - Editor JSON (complexo)

---

## 📝 **TEMPLATE DE TRANSFORMAÇÃO**

Use este template para cada componente:

```typescript
// 1. Imports
import { computed, onMounted, type ComputedRef } from "vue";

// 2. Props
export interface UseTorqXProps {
  // Props existentes...

  // Props controladas
  focused?: boolean;
  error?: string | null;
  // ... outros estados
}

// 3. Emits
export interface UseTorqXEmits {
  (e: "update:modelValue", value: T): void;
  (e: "update:focused", value: boolean): void;
  (e: "update:error", value: string | null): void;
  // ... outros emits
}

// 4. Return Type
export interface UseTorqXReturn {
  // Estados (ComputedRef)
  focused: ComputedRef<boolean>;
  error: ComputedRef<string | null>;

  // Computed derivados
  isDirty: ComputedRef<boolean>;

  // Métodos
  handleFocus: () => void;
  validate: () => boolean;
}

// 5. Composable
export function useTorqX(props, emit): UseTorqXReturn {
  // Estados controlados
  const focused = computed({
    get: () => props.focused ?? false,
    set: (v) => emit("update:focused", v),
  });

  const error = computed({
    get: () => props.error ?? null,
    set: (v) => emit("update:error", v),
  });

  // Métodos
  function handleFocus() {
    emit("update:focused", true);
  }

  function validate() {
    if (hasError) {
      emit("update:error", "Erro...");
      emit("validation-error", "Erro...");
      return false;
    }
    emit("validation-success");
    return true;
  }

  // Retorno
  return {
    focused,
    error,
    handleFocus,
    validate,
  };
}
```

---

## 🧪 **COMO TESTAR**

Depois de transformar cada componente, teste assim:

```vue
<template>
  <TorqComponente
    v-model="valor"
    v-model:focused="focado"
    v-model:error="erro"
    @validation-error="handleErro"
  />

  <div>
    <p>Valor: {{ valor }}</p>
    <p>Focado: {{ focado }}</p>
    <p>Erro: {{ erro }}</p>
  </div>

  <button @click="testarControle">Testar Controle</button>
</template>

<script setup>
const valor = ref("");
const focado = ref(false);
const erro = ref(null);

function testarControle() {
  // Teste 1: Mudar valor
  valor.value = "Teste";

  // Teste 2: Focar
  focado.value = true;

  // Teste 3: Adicionar erro
  erro.value = "Erro de teste";

  // Teste 4: Limpar tudo
  setTimeout(() => {
    valor.value = "";
    focado.value = false;
    erro.value = null;
  }, 2000);
}
</script>
```

---

## ⚠️ **CUIDADOS IMPORTANTES**

### **1. Valores Padrão (Fallback)**
Sempre use `??` para valores padrão:

```typescript
// ✅ CORRETO
const valor = computed(() => props.valor ?? valorPadrao);

// ❌ ERRADO (causa bugs com valores falsy)
const valor = computed(() => props.valor || valorPadrao);
```

### **2. Compatibilidade**
Mantenha emits antigos por um tempo:

```typescript
function toggle() {
  emit("update:checked", value); // ✅ Novo
  emit("change", value);          // ✅ Mantém antigo
}
```

### **3. Validação**
Validações devem emitir múltiplos eventos:

```typescript
function validate() {
  if (error) {
    emit("update:error", msg);      // ✅ Atualiza estado
    emit("validation-error", msg);  // ✅ Notifica erro
  } else {
    emit("validation-success");     // ✅ Notifica sucesso
  }
}
```

---

## 📚 **REFERÊNCIAS**

- **`STATELESS_PATTERN.md`** - Guia completo
- **`RESUMO_FINAL_PT.md`** - Explicação detalhada
- **`TRANSFORMACAO_APLICADA.md`** - Padrões aplicados

---

## 💪 **DICAS DE PRODUTIVIDADE**

### **Transformação em Lote**
Transforme componentes similares juntos:
- Todos os formulários simples de uma vez
- Todos os de navegação de uma vez
- etc.

### **Use Find & Replace**
Padrões que se repetem:
- `ref(` → `computed({`
- `Ref<` → `ComputedRef<`
- `.value =` → `emit("update:...`

### **Commits Frequentes**
Faça um commit após cada componente transformado:
```bash
git commit -m "feat: transform TorqX to stateless pattern"
```

---

## 🎯 **META FINAL**

**Objetivo**: Transformar todos os 27 componentes
**Progresso Atual**: 6/27 (22%)
**Falta**: 21 componentes (78%)

**Tempo estimado**:
- Simples: 15-30 min cada
- Médio: 30-60 min cada
- Complexo: 1-2h cada

**Total estimado**: 15-20 horas de trabalho

---

## ✨ **LEMBRE-SE**

> **"Um componente stateless é como um espelho: ele apenas reflete o que você mostra para ele. Não inventa nada, não esconde nada, não guarda nada."**

**Boa sorte! 🚀**

---

**Para continuar, basta executar:**
```bash
# Ver próximos componentes
cat PROGRESSO_ATUAL.md

# Seguir o template
cat COMO_CONTINUAR.md

# Consultar exemplos
cat RESUMO_FINAL_PT.md
```


