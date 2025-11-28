<script setup lang="ts">
import { ref, computed, watch, nextTick, onMounted } from "vue";
import { TorqComboField, TorqInput } from "@torq/ds";
import type { ParsedFields } from "@/utils/treeNodeLabelParser";
import {
  parseNodeLabel,
  getEditableFields,
  validateAllFields,
  OPERADORES_POR_TIPO,
  type RuleTreeNode as ParserRuleTreeNode,
} from "@/utils/treeNodeLabelParser";

defineOptions({
  name: "TorqTreeViewSegmentedEdit",
});

// Interface compatível com TorqRuleTreeNode
interface TreeNode {
  id: string;
  label: string;
  tipo:
    | "ExpressaoCondicional"
    | "Atribuicao"
    | "Restricao"
    | "Iteracao"
    | "DefinicaoTabela"
    | "DefinicaoEstadosPossiveis"
    | "bloco";
  icon?: string;
  comentario?: string | null;
  comentado?: boolean;
  children?: TreeNode[];
  atributoId?: number | string;
  atributoNome?: string;
  atributoTipo?: string | null;
  valor?: string | { de?: string; ate?: string } | unknown;
  valores?: string[];
  operador?: string;
  estadoPadrao?: string | null;
  condicao?: string;
  tabelaId?: number | string;
  tabelaNome?: string;
  tabelaCodigo?: string | number;
  tabelaReferencia?: string | null;
  de?: string;
  ate?: string;
}

const props = defineProps<{
  node: TreeNode;
}>();

const emit = defineEmits<{
  save: [fields: ParsedFields];
  cancel: [];
}>();

// Campos editáveis
const fields = ref<ParsedFields>(parseNodeLabel(props.node as unknown as ParserRuleTreeNode));

// Campos de input individuais
const atributoNome = ref(fields.value.atributoNome || "");
const atributoNome2 = ref(fields.value.atributoNome2 || ""); // Segundo atributo opcional para restrição
// Inicializar operador com valor válido se necessário
const operadorInicial = fields.value.operador || "";
const operador = ref(operadorInicial);
// Para restrição, se houver atributoNome2, valor pode ser vazio
const valor = ref(fields.value.valor ?? "");
const valoresString = ref(
  Array.isArray(fields.value.valores) ? fields.value.valores.join(", ") : "",
);
const de = ref(fields.value.de || "");
const ate = ref(fields.value.ate || "");

// Erros de validação
const errors = ref<Record<string, string>>({});

// Operadores disponíveis
const operadoresDisponiveis = computed(() => {
  const tipo = props.node.tipo;
  const ops = OPERADORES_POR_TIPO[tipo] || [];
  return ops.map((op: string) => ({ id: op, nome: op }));
});

// Operador selecionado (para TorqComboField)
// TorqComboField sempre espera um objeto como modelValue, mesmo com returnObject: false
// O returnObject: false apenas afeta o que é emitido, não o que é recebido
const operadorSelecionado = computed({
  get: () => {
    const op = operador.value;
    // Sempre retornar um objeto válido, nunca null ou undefined
    const found = operadoresDisponiveis.value.find(
      (o: { id: string; nome: string }) => o.id === op,
    );
    if (found) {
      return found;
    }
    // Se não encontrou, usar o primeiro disponível ou criar um objeto padrão
    if (operadoresDisponiveis.value.length > 0) {
      return operadoresDisponiveis.value[0];
    }
    // Fallback: objeto vazio (não deveria acontecer)
    return { id: "", nome: "" };
  },
  set: (val: { id: string; nome: string } | null) => {
    if (val && typeof val === "object" && "id" in val) {
      operador.value = val.id;
    } else if (typeof val === "string") {
      operador.value = val;
    } else if (val === null) {
      // Se for null, usar o primeiro operador disponível
      if (operadoresDisponiveis.value.length > 0) {
        operador.value = operadoresDisponiveis.value[0].id;
      } else {
        operador.value = "";
      }
    }
  },
});

// Campos editáveis para este tipo
const editableFields = computed(() =>
  getEditableFields(props.node.tipo as ParserRuleTreeNode["tipo"]),
);

// Refs para inputs (para auto-focus) - agora são refs do componente TorqInput
const inputRefs = ref<Record<string, InstanceType<typeof TorqInput> | null>>({});

// Ref para TorqComboField (operador)
const comboFieldRef = ref<InstanceType<typeof TorqComboField> | null>(null);

// Ordem visual dos campos por tipo (incluindo operador quando presente)
const visualFieldOrder = computed(() => {
  const tipo = props.node.tipo;
  const fields: string[] = [];

  switch (tipo) {
    case "Atribuicao":
      fields.push("atributoNome", "valor");
      break;
    case "ExpressaoCondicional":
      fields.push("atributoNome", "operador", "valor");
      break;
    case "Restricao":
      fields.push("atributoNome", "operador", "atributoNome2", "valor");
      break;
    case "DefinicaoEstadosPossiveis":
      fields.push("atributoNome", "operador", "valores");
      break;
    case "Iteracao":
      fields.push("de", "ate");
      break;
  }

  return fields;
});

// Sincronizar valores quando campos mudam
watch([atributoNome, atributoNome2, operador, valor, valoresString, de, ate], () => {
  // Limpar erros quando usuário digita
  if (Object.keys(errors.value).length > 0) {
    errors.value = {};
  }
});

// Garantir que o operador seja sempre válido quando os operadores disponíveis mudarem
watch(
  operadoresDisponiveis,
  (ops: Array<{ id: string; nome: string }>) => {
    if (ops.length > 0) {
      const opAtual = operador.value;
      const existe = ops.some((o: { id: string; nome: string }) => o.id === opAtual);
      // Se o operador atual não existe na lista, usar o primeiro disponível
      if (!existe && opAtual) {
        operador.value = ops[0].id;
      } else if (!opAtual) {
        // Se não há operador definido, usar o primeiro disponível
        operador.value = ops[0].id;
      }
    }
  },
  { immediate: true },
);

// Validar antes de salvar
function validate(): boolean {
  const fieldsToValidate: ParsedFields = {};

  if (editableFields.value.includes("atributoNome")) {
    fieldsToValidate.atributoNome = atributoNome.value.trim();
  }
  if (editableFields.value.includes("atributoNome2")) {
    fieldsToValidate.atributoNome2 = atributoNome2.value.trim() || undefined;
  }
  if (editableFields.value.includes("operador")) {
    fieldsToValidate.operador = operador.value.trim();
  }
  if (editableFields.value.includes("valor")) {
    // Para restrição, se houver atributoNome2, valor pode ser vazio
    const valorTrimmed = valor.value.trim();
    fieldsToValidate.valor = valorTrimmed || undefined;
  }
  if (editableFields.value.includes("valores")) {
    fieldsToValidate.valores = valoresString.value
      .split(",")
      .map((v: string) => v.trim())
      .filter(Boolean);
  }
  if (editableFields.value.includes("de")) {
    fieldsToValidate.de = de.value.trim();
  }
  if (editableFields.value.includes("ate")) {
    fieldsToValidate.ate = ate.value.trim();
  }

  const validation = validateAllFields(
    props.node as unknown as ParserRuleTreeNode,
    fieldsToValidate,
  );
  errors.value = validation.errors;
  return validation.valid;
}

// Salvar edição
function save() {
  if (!validate()) {
    return;
  }

  const fieldsToSave: ParsedFields = {};

  if (editableFields.value.includes("atributoNome")) {
    fieldsToSave.atributoNome = atributoNome.value.trim();
  }
  if (editableFields.value.includes("atributoNome2")) {
    fieldsToSave.atributoNome2 = atributoNome2.value.trim() || undefined;
  }
  if (editableFields.value.includes("operador")) {
    fieldsToSave.operador = operador.value.trim();
  }
  if (editableFields.value.includes("valor")) {
    // Para restrição, se houver atributoNome2, valor pode ser vazio
    const valorTrimmed = valor.value.trim();
    fieldsToSave.valor = valorTrimmed || undefined;
  }
  if (editableFields.value.includes("valores")) {
    fieldsToSave.valores = valoresString.value
      .split(",")
      .map((v: string) => v.trim())
      .filter(Boolean);
  }
  if (editableFields.value.includes("de")) {
    fieldsToSave.de = de.value.trim();
  }
  if (editableFields.value.includes("ate")) {
    fieldsToSave.ate = ate.value.trim();
  }

  emit("save", fieldsToSave);
}

// Cancelar edição
function cancel() {
  emit("cancel");
}

// Handler de teclado melhorado - usa ordem visual dos campos
function handleKeydown(event: KeyboardEvent, fieldName: string) {
  // Enter: salvar
  if (event.key === "Enter") {
    event.preventDefault();
    save();
    return;
  }

  // Escape: cancelar
  if (event.key === "Escape") {
    event.preventDefault();
    cancel();
    return;
  }

  // Tab: navegar para próximo campo
  if (event.key === "Tab" && !event.shiftKey) {
    event.preventDefault();
    const currentIndex = visualFieldOrder.value.indexOf(fieldName);
    const nextIndex = currentIndex + 1;

    if (nextIndex < visualFieldOrder.value.length) {
      const nextField = visualFieldOrder.value[nextIndex];
      nextTick(() => {
        focusField(nextField);
      });
    } else {
      // Se não há próximo campo, salvar
      save();
    }
    return;
  }

  // Shift+Tab: navegar para campo anterior
  if (event.key === "Tab" && event.shiftKey) {
    event.preventDefault();
    const currentIndex = visualFieldOrder.value.indexOf(fieldName);
    const prevIndex = currentIndex - 1;

    if (prevIndex >= 0) {
      const prevField = visualFieldOrder.value[prevIndex];
      nextTick(() => {
        focusField(prevField);
      });
    }
    return;
  }
}

// Função auxiliar para focar um campo específico
function focusField(fieldName: string) {
  if (fieldName === "operador") {
    // Para TorqComboField, usar o método focus exposto
    if (comboFieldRef.value && typeof comboFieldRef.value.focus === "function") {
      comboFieldRef.value.focus();
    }
  } else {
    // Para TorqInput, usar o método focus exposto
    const inputRef = inputRefs.value[fieldName];
    if (inputRef && typeof inputRef.focus === "function") {
      inputRef.focus();
    }
  }
}

// Auto-focus no primeiro campo ao montar
onMounted(() => {
  nextTick(() => {
    const firstField = visualFieldOrder.value[0];
    if (firstField) {
      focusField(firstField);
      // Selecionar texto após foco (apenas para campos de input, não combo)
      if (firstField !== "operador") {
        setTimeout(() => {
          const inputElement = inputRefs.value[firstField];
          if (inputElement) {
            // TorqInput expõe o state que contém o inputRef
            const state = inputElement as unknown as {
              inputRef?: { value?: HTMLInputElement | null };
            };
            const htmlInput = state.inputRef?.value;
            if (htmlInput) {
              htmlInput.select();
            }
          }
        }, 50);
      }
    }
  });
});
</script>

<template>
  <div class="torq-tree-segmented-edit flex w-full items-center gap-2">
    <!-- Atribuição: atributoNome = valor -->
    <template v-if="node.tipo === 'Atribuicao'">
      <TorqInput
        :ref="
          (el: InstanceType<typeof TorqInput> | null) => {
            if (el) inputRefs['atributoNome'] = el;
          }
        "
        v-model="atributoNome"
        type="text"
        placeholder="Atributo"
        size="sm"
        :variant="errors.atributoNome ? 'error' : 'default'"
        class="min-w-0 flex-1"
        @keydown="handleKeydown($event, 'atributoNome')"
      />
      <span class="text-fg shrink-0 text-sm">=</span>
      <TorqInput
        :ref="
          (el: InstanceType<typeof TorqInput> | null) => {
            if (el) inputRefs['valor'] = el;
          }
        "
        v-model="valor"
        type="text"
        placeholder="Valor"
        size="sm"
        :variant="errors.valor ? 'error' : 'default'"
        class="min-w-0 flex-1"
        @keydown="handleKeydown($event, 'valor')"
      />
    </template>

    <!-- Expressão: atributoNome (opcional) operador valor -->
    <template v-else-if="node.tipo === 'ExpressaoCondicional'">
      <TorqInput
        :ref="
          (el: InstanceType<typeof TorqInput> | null) => {
            if (el) inputRefs['atributoNome'] = el;
          }
        "
        v-model="atributoNome"
        type="text"
        placeholder="Atributo (opcional)"
        size="sm"
        :variant="errors.atributoNome ? 'error' : 'default'"
        class="min-w-0 flex-1"
        @keydown="handleKeydown($event, 'atributoNome')"
      />
      <TorqComboField
        ref="comboFieldRef"
        v-model="operadorSelecionado"
        :itens="operadoresDisponiveis"
        item-text="nome"
        item-value="id"
        :return-object="false"
        class="max-w-[120px] min-w-[100px] shrink-0"
        :class="errors.operador ? 'border-danger-600' : ''"
        @keydown="
          (e: KeyboardEvent) => {
            // Interceptar Tab para navegação entre campos
            if (e.key === 'Tab') {
              handleKeydown(e, 'operador');
            } else if (e.key === 'Enter') {
              // Enter salva a edição
              e.preventDefault();
              save();
            } else if (e.key === 'Escape') {
              // Escape cancela
              e.preventDefault();
              cancel();
            }
            // Deixar outros eventos (setas, etc.) serem tratados pelo TorqComboField
          }
        "
      />
      <TorqInput
        :ref="
          (el: InstanceType<typeof TorqInput> | null) => {
            if (el) inputRefs['valor'] = el;
          }
        "
        v-model="valor"
        type="text"
        placeholder="Valor"
        size="sm"
        :variant="errors.valor ? 'error' : 'default'"
        class="min-w-0 flex-1"
        @keydown="handleKeydown($event, 'valor')"
      />
    </template>

    <!-- Restrição: atributoNome operador [atributoNome2 opcional] valor -->
    <template v-else-if="node.tipo === 'Restricao'">
      <TorqInput
        :ref="
          (el: InstanceType<typeof TorqInput> | null) => {
            if (el) inputRefs['atributoNome'] = el;
          }
        "
        v-model="atributoNome"
        type="text"
        placeholder="Atributo"
        size="sm"
        :variant="errors.atributoNome ? 'error' : 'default'"
        class="min-w-0 flex-1"
        @keydown="handleKeydown($event, 'atributoNome')"
      />
      <TorqComboField
        ref="comboFieldRef"
        v-model="operadorSelecionado"
        :itens="operadoresDisponiveis"
        item-text="nome"
        item-value="id"
        :return-object="false"
        class="max-w-[120px] min-w-[100px] shrink-0"
        :class="errors.operador ? 'border-danger-600' : ''"
        @keydown="
          (e: KeyboardEvent) => {
            // Interceptar Tab para navegação entre campos
            if (e.key === 'Tab') {
              handleKeydown(e, 'operador');
            } else if (e.key === 'Enter') {
              // Enter salva a edição
              e.preventDefault();
              save();
            } else if (e.key === 'Escape') {
              // Escape cancela
              e.preventDefault();
              cancel();
            }
            // Deixar outros eventos (setas, etc.) serem tratados pelo TorqComboField
          }
        "
      />
      <TorqInput
        :ref="
          (el: InstanceType<typeof TorqInput> | null) => {
            if (el) inputRefs['atributoNome2'] = el;
          }
        "
        v-model="atributoNome2"
        type="text"
        placeholder="Atributo 2 (opcional)"
        size="sm"
        variant="default"
        class="min-w-0 flex-1"
        @keydown="handleKeydown($event, 'atributoNome2')"
      />
      <TorqInput
        :ref="
          (el: InstanceType<typeof TorqInput> | null) => {
            if (el) inputRefs['valor'] = el;
          }
        "
        v-model="valor"
        type="text"
        :placeholder="atributoNome2 ? 'Valor (opcional)' : 'Valor'"
        size="sm"
        :variant="errors.valor ? 'error' : 'default'"
        class="min-w-0 flex-1"
        @keydown="handleKeydown($event, 'valor')"
      />
    </template>

    <!-- Estados: atributoNome operador valores -->
    <template v-else-if="node.tipo === 'DefinicaoEstadosPossiveis'">
      <TorqInput
        :ref="
          (el: InstanceType<typeof TorqInput> | null) => {
            if (el) inputRefs['atributoNome'] = el;
          }
        "
        v-model="atributoNome"
        type="text"
        placeholder="Atributo"
        size="sm"
        :variant="errors.atributoNome ? 'error' : 'default'"
        class="min-w-0 flex-1"
        @keydown="handleKeydown($event, 'atributoNome')"
      />
      <TorqComboField
        ref="comboFieldRef"
        v-model="operadorSelecionado"
        :itens="operadoresDisponiveis"
        item-text="nome"
        item-value="id"
        :return-object="false"
        class="max-w-[120px] min-w-[100px] shrink-0"
        :class="errors.operador ? 'border-danger-600' : ''"
        @keydown="
          (e: KeyboardEvent) => {
            // Interceptar Tab para navegação entre campos
            if (e.key === 'Tab') {
              handleKeydown(e, 'operador');
            } else if (e.key === 'Enter') {
              // Enter salva a edição
              e.preventDefault();
              save();
            } else if (e.key === 'Escape') {
              // Escape cancela
              e.preventDefault();
              cancel();
            }
            // Deixar outros eventos (setas, etc.) serem tratados pelo TorqComboField
          }
        "
      />
      <TorqInput
        :ref="
          (el: InstanceType<typeof TorqInput> | null) => {
            if (el) inputRefs['valores'] = el;
          }
        "
        v-model="valoresString"
        type="text"
        placeholder="Valores (separados por vírgula)"
        size="sm"
        :variant="errors.valores ? 'error' : 'default'"
        class="min-w-0 flex-1"
        @keydown="handleKeydown($event, 'valores')"
      />
    </template>

    <!-- Iteração: de até -->
    <template v-else-if="node.tipo === 'Iteracao'">
      <span class="text-fg shrink-0 text-sm">Iterar de</span>
      <TorqInput
        :ref="
          (el: InstanceType<typeof TorqInput> | null) => {
            if (el) inputRefs['de'] = el;
          }
        "
        v-model="de"
        type="text"
        placeholder="Início"
        size="sm"
        :variant="errors.de ? 'error' : 'default'"
        class="min-w-0 flex-1"
        @keydown="handleKeydown($event, 'de')"
      />
      <span class="text-fg shrink-0 text-sm">até</span>
      <TorqInput
        :ref="
          (el: InstanceType<typeof TorqInput> | null) => {
            if (el) inputRefs['ate'] = el;
          }
        "
        v-model="ate"
        type="text"
        placeholder="Fim"
        size="sm"
        :variant="errors.ate ? 'error' : 'default'"
        class="min-w-0 flex-1"
        @keydown="handleKeydown($event, 'ate')"
      />
    </template>

    <!-- Fallback: tipo não suportado -->
    <template v-else>
      <div class="text-warning-600 dark:text-warning-400 text-xs">
        Tipo não suportado para edição segmentada: {{ node.tipo }}
      </div>
    </template>

    <!-- Mensagens de erro -->
    <div
      v-if="Object.keys(errors).length > 0"
      class="w-full"
    >
      <div
        v-for="(message, field) in errors"
        :key="field"
        class="text-danger-600 dark:text-danger-400 mt-1 text-xs"
      >
        {{ message }}
      </div>
    </div>
  </div>
</template>

<style scoped>
.torq-tree-segmented-edit {
  min-width: 300px;
  max-width: 100%;
  overflow: hidden;
}

.torq-tree-segmented-edit input,
.torq-tree-segmented-edit .torq-combo-field {
  flex-shrink: 1;
}
</style>
