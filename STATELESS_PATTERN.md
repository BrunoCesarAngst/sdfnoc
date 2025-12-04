# 🎯 Padrão STATELESS - Guia de Implementação

## 📚 O QUE É UM COMPONENTE STATELESS?

### Analogia Simples
Imagine uma **calculadora**:
- **STATEFUL** (com estado): Lembra dos números mesmo depois de desligar
- **STATELESS** (sem estado): Esquece tudo quando desliga, só mostra o que você digita agora

### No Código Vue
- **STATEFUL** = Componente guarda informações dentro dele (`ref()`, `reactive()`)
- **STATELESS** = Componente NÃO guarda nada, apenas:
  - Recebe informações de fora (props)
  - Avisa quando algo muda (emits)

### Por que é melhor?
✅ **Controle total**: Quem usa o componente decide tudo
✅ **Mais fácil de testar**: Sem surpresas escondidas
✅ **Reutilizável**: Funciona em qualquer situação
✅ **Previsível**: Mesmo input → mesmo output

---

## 🔄 TRANSFORMAÇÃO: DE STATEFUL PARA STATELESS

### ❌ ANTES (Stateful - ERRADO)

```typescript
// Composable STATEFUL
export function useTorqInput(props, emit) {
  // ❌ Estado interno - componente controla sozinho
  const internalValue = ref(props.modelValue ?? null);
  const focused = ref(false);
  const error = ref<string | null>(null);

  function handleFocus() {
    focused.value = true; // ❌ Muda estado interno
    emit("focus");
  }

  return {
    internalValue,
    focused,
    error,
    handleFocus,
  };
}
```

**Problema**: O componente "lembra" das coisas sozinho. Se você precisar controlar de fora, não consegue!

---

### ✅ DEPOIS (Stateless - CORRETO)

```typescript
// 1. Adicionar props controladas
export interface UseTorqInputProps {
  modelValue?: string | number | null;
  // ... outras props existentes

  // ✅ Props controladas (NOVO)
  focused?: boolean;
  error?: string | null;
  initialValue?: string | number | null;
}

// 2. Adicionar emits de update
export interface UseTorqInputEmits {
  (e: "update:modelValue", value: string | number | null): void;
  // ✅ Emits para estados controlados (NOVO)
  (e: "update:focused", value: boolean): void;
  (e: "update:error", value: string | null): void;
  (e: "update:initial-value", value: string | number | null): void;
  // ... outros emits existentes
}

// 3. Transformar refs em computed
export function useTorqInput(props, emit) {
  // ✅ Estados são computados a partir das props
  const focused = computed({
    get: () => props.focused ?? false,
    set: (value) => {
      emit("update:focused", value);
    },
  });

  const error = computed({
    get: () => props.error ?? null,
    set: (value) => {
      emit("update:error", value);
    },
  });

  const internalValue = computed({
    get: () => props.modelValue ?? null,
    set: (value) => {
      emit("update:modelValue", value);
    },
  });

  // ✅ Métodos emitem diretamente, sem guardar estado
  function handleFocus(event: FocusEvent) {
    emit("update:focused", true); // ✅ Avisa o pai
    emit("focus", event);
  }

  function handleBlur(event: FocusEvent) {
    emit("update:focused", false); // ✅ Avisa o pai
    emit("blur", event);
  }

  // ✅ Remover watchers que sincronizavam props com refs
  // (não são mais necessários com computed)

  return {
    focused,
    error,
    internalValue,
    handleFocus,
    handleBlur,
  };
}
```

---

## 📋 CHECKLIST DE TRANSFORMAÇÃO

Para cada composable, siga estes passos:

### 1. ✅ Identificar Estados Internos
Procure por:
- `ref()`
- `reactive()`
- Qualquer variável que muda ao longo do tempo

### 2. ✅ Adicionar Props Controladas
Para cada `ref` encontrado:
```typescript
// Adicione a prop correspondente
interface Props {
  nomeDoEstado?: TipoDoEstado;
}
```

### 3. ✅ Adicionar Emits de Update
Para cada estado:
```typescript
interface Emits {
  (e: "update:nome-do-estado", value: TipoDoEstado): void;
}
```

### 4. ✅ Transformar ref() em computed()
```typescript
// ANTES
const myState = ref(defaultValue);

// DEPOIS
const myState = computed({
  get: () => props.myState ?? defaultValue,
  set: (value) => {
    emit("update:my-state", value);
  },
});
```

### 5. ✅ Atualizar Métodos
Substituir atribuições diretas por emits:
```typescript
// ANTES
function toggleMenu() {
  isOpen.value = !isOpen.value;
}

// DEPOIS
function toggleMenu() {
  emit("update:is-open", !isOpen.value);
}
```

### 6. ✅ Remover Watchers Desnecessários
Watchers que sincronizavam props com refs não são mais necessários:
```typescript
// ❌ REMOVER (não é mais necessário)
watch(
  () => props.modelValue,
  (newValue) => {
    internalValue.value = newValue;
  },
);
```

### 7. ✅ Atualizar Tipos de Retorno
```typescript
// ANTES
export interface Return {
  myState: Ref<boolean>; // ❌
}

// DEPOIS
export interface Return {
  myState: ComputedRef<boolean>; // ✅
}
```

### 8. ✅ Atualizar Imports
```typescript
// ANTES
import { ref, watch, type Ref } from "vue";

// DEPOIS
import { computed, type ComputedRef } from "vue";
```

---

## 🎨 EXEMPLO COMPLETO: TorqHeader

### Interface de Props
```typescript
export interface UseTorqHeaderProps {
  // Props existentes
  appName?: string;
  navigationItems?: TorqHeaderNavigationItem[];
  searchTerm?: string;

  // ✅ Props controladas (NOVO)
  mobileMenuOpen?: boolean;
  isScrolled?: boolean;
  searchFocused?: boolean;
}
```

### Interface de Emits
```typescript
export type UseTorqHeaderEmit = (
  event:
    | "logo-click"
    | "navigate"
    | "search"
    | "update:search-term"
    | "update:mobile-menu-open"    // ✅ NOVO
    | "update:is-scrolled"          // ✅ NOVO
    | "update:search-focused"       // ✅ NOVO
    | "mobile-menu-toggle",         // Mantido por compatibilidade
  ...args: unknown[]
) => void;
```

### Implementação
```typescript
export function useTorqHeader(props, emit) {
  // ✅ Estados controlados via computed
  const mobileMenuOpen = computed({
    get: () => props.mobileMenuOpen ?? false,
    set: (value) => {
      emit("update:mobile-menu-open", value);
      emit("mobile-menu-toggle", value); // Compatibilidade
    },
  });

  const isScrolled = computed({
    get: () => props.isScrolled ?? false,
    set: (value) => {
      emit("update:is-scrolled", value);
    },
  });

  // ✅ Métodos emitem diretamente
  function handleScroll() {
    const scrolled = window.scrollY > 10;
    emit("update:is-scrolled", scrolled);
  }

  function toggleMobileMenu() {
    const newValue = !mobileMenuOpen.value;
    emit("update:mobile-menu-open", newValue);
  }

  return {
    mobileMenuOpen,
    isScrolled,
    toggleMobileMenu,
    handleScroll,
  };
}
```

---

## 🚀 COMPONENTES A TRANSFORMAR

### Status da Transformação

- ✅ **TorqHeader** - Concluído
- ✅ **TorqInput** - Concluído
- ⏳ **Formulários** (TextField, ComboField, DateField, MoneyField, Checkbox, Switch, Slider)
- ⏳ **Navegação** (Footer, Tabs, Breadcrumb, Stepper)
- ⏳ **Feedback** (Dialog, Alert, Notification, ConfirmDialog)
- ⏳ **Layout** (Card, Section, Splitter)
- ⏳ **Data Display** (TreeView, DataTable, CrudList)
- ⏳ **Overlay** (Toolbar, ContextMenu)
- ⏳ **Utility** (JsonEditor, Chip, Timeline)

---

## 💡 DICAS IMPORTANTES

### 1. Valores Padrão (Fallback)
Use `??` para fornecer valores padrão quando a prop não for passada:
```typescript
const isOpen = computed({
  get: () => props.isOpen ?? false, // ✅ Fallback para false
  set: (value) => emit("update:is-open", value),
});
```

### 2. Compatibilidade com Código Antigo
Mantenha emits antigos por um tempo:
```typescript
function toggle() {
  emit("update:is-open", value);  // ✅ Novo padrão
  emit("toggle", value);          // ✅ Compatibilidade
}
```

### 3. Validação e Side Effects
Validações podem emitir múltiplos eventos:
```typescript
async function validate() {
  if (hasError) {
    const errorMsg = "Campo obrigatório";
    emit("update:error", errorMsg);      // ✅ Atualiza estado
    emit("validation-error", errorMsg);  // ✅ Notifica erro
    return false;
  }
  emit("validation-success");
  return true;
}
```

### 4. Lifecycle Hooks
Hooks podem emitir estados:
```typescript
onMounted(() => {
  window.addEventListener("scroll", () => {
    emit("update:is-scrolled", window.scrollY > 10);
  });
});
```

---

## 📖 RECURSOS ADICIONAIS

- [Vue 3 Composition API](https://vuejs.org/guide/extras/composition-api-faq.html)
- [v-model com múltiplos valores](https://vuejs.org/guide/components/v-model.html#multiple-v-model-bindings)
- [Controlled vs Uncontrolled Components](https://react.dev/learn/sharing-state-between-components)

---

## ✨ RESULTADO FINAL

Após a transformação, seus componentes serão:

1. **100% Controlados**: Quem usa decide tudo
2. **Testáveis**: Sem estados escondidos
3. **Previsíveis**: Mesmo input → mesmo output
4. **Flexíveis**: Podem ser usados controlados ou não controlados
5. **Compatíveis**: Mantêm APIs antigas enquanto adicionam novas

---

**Desenvolvido com ❤️ para o Torq Design System**

