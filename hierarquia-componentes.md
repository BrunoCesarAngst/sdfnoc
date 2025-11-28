# Hierarquia de Componentes - EditorRegrasPage.vue

## Nível 0: Página Principal

- **EditorRegrasPage.vue** (apps/playground/src/pages/torq/EditorRegrasPage.vue)

## Nível 1: Componentes Diretos da Página

### Componentes do Design System (@torq/ds):

1. **TorqBtn** - Botões
2. **TorqIcon** - Ícones
3. **TorqCard** - Cards/Containers
4. **TorqContextMenu** - Menu de contexto
5. **TorqSection** - Seções
6. **TorqBreadcrumb** - Navegação breadcrumb
7. **TorqInput** - Campos de entrada

### Componentes Customizados (@/components):

8. **TorqRuleTreeView** - Visualização da árvore de regras
9. **TorqInstructionAssignmentDialog** - Diálogo de atribuição
10. **TorqInstructionExpressionDialog** - Diálogo de expressão
11. **TorqInstructionIterationDialog** - Diálogo de iteração
12. **TorqInstructionRestrictionDialog** - Diálogo de restrição
13. **TorqInstructionStatesDialog** - Diálogo de estados
14. **TorqInstructionTableDialog** - Diálogo de tabela

## Nível 2: Componentes dos Componentes do Nível 1

### TorqRuleTreeView usa:

- **TorqTreeView** (@torq/ds) - Componente base de árvore
- **TorqIcon** (@torq/ds) - Ícones
- **TorqTreeViewSegmentedEdit** (@/components) - Edição segmentada

### TorqTreeViewSegmentedEdit usa:

- **TorqComboField** (@torq/ds) - Campo de seleção
- **TorqInput** (@torq/ds) - Campos de entrada

### TorqInstructionAssignmentDialog usa:

- **TorqAlert** (@torq/ds) - Alertas
- **TorqCheckbox** (@torq/ds) - Checkboxes
- **TorqComboField** (@torq/ds) - Campo de seleção
- **TorqTextField** (@torq/ds) - Campo de texto
- **TorqDialogWrapper** (@/components) - Wrapper de diálogo

### TorqInstructionExpressionDialog usa:

- **TorqAlert** (@torq/ds) - Alertas
- **TorqComboField** (@torq/ds) - Campo de seleção
- **TorqDialogWrapper** (@/components) - Wrapper de diálogo
- **TorqCheckbox** (@/components) - Checkboxes
- **TorqInput** (@/components) - Campos de entrada

### TorqInstructionRestrictionDialog usa:

- **TorqAlert** (@torq/ds) - Alertas
- **TorqDialogWrapper** (@/components) - Wrapper de diálogo
- **TorqCheckbox** (@/components) - Checkboxes
- **TorqInput** (@/components) - Campos de entrada
- **TorqSelect** (@/components) - Seleção

### TorqInstructionStatesDialog usa:

- **TorqAlert** (@torq/ds) - Alertas
- **TorqCheckbox** (@torq/ds) - Checkboxes
- **TorqComboField** (@torq/ds) - Campo de seleção
- **TorqTextField** (@torq/ds) - Campo de texto
- **TorqBtn** (@torq/ds) - Botões
- **TorqDialogWrapper** (@/components) - Wrapper de diálogo

### TorqInstructionTableDialog usa:

- **TorqAlert** (@torq/ds) - Alertas
- **TorqDialogWrapper** (@/components) - Wrapper de diálogo
- **TorqCheckbox** (@/components) - Checkboxes
- **TorqInput** (@/components) - Campos de entrada

### TorqInstructionIterationDialog usa:

- **TorqAlert** (@torq/ds) - Alertas
- **TorqDialogWrapper** (@/components) - Wrapper de diálogo

### TorqDialogWrapper usa:

- **TorqBtn** (@torq/ds) - Botões
- **TorqDialog** (@torq/ds) - Diálogo base

### TorqTreeView usa:

- **TorqTreeNode** (@torq/ds) - Nó da árvore (recursivo)
- **TorqTreeViewPreview** (@torq/ds) - Preview lateral
- **TorqTreeViewInlineEdit** (@torq/ds) - Edição inline

## Nível 3: Componentes dos Componentes do Nível 2

### TorqTreeNode usa:

- **TorqIcon** (@torq/ds) - Ícones
- **TorqTreeNode** (recursivo) - Para renderizar filhos

### TorqTreeViewPreview usa:

- **TorqIcon** (@torq/ds) - Ícones

### TorqTreeViewInlineEdit:

- Não usa outros componentes Vue (apenas HTML nativo)

## Nível 4: Componentes Primitivos (Design System)

Os componentes do Design System (@torq/ds) são primitivos e não dependem de outros componentes Vue:

- **TorqBtn** - Componente primitivo
- **TorqIcon** - Componente primitivo (usa @iconify/vue internamente)
- **TorqCard** - Componente primitivo
- **TorqInput** - Componente primitivo
- **TorqComboField** - Componente primitivo
- **TorqTextField** - Componente primitivo
- **TorqCheckbox** - Componente primitivo
- **TorqAlert** - Componente primitivo
- **TorqDialog** - Componente primitivo
- **TorqContextMenu** - Componente primitivo
- **TorqSection** - Componente primitivo
- **TorqBreadcrumb** - Componente primitivo

## Resumo

**Total de níveis: 4 níveis**

- **Nível 0:** 1 componente (página principal)
- **Nível 1:** 14 componentes (7 do DS + 7 customizados)
- **Nível 2:** ~15 componentes (dependências dos componentes do nível 1)
- **Nível 3:** 2 componentes principais (TorqTreeNode recursivo + TorqTreeViewPreview)
- **Nível 4:** Componentes primitivos do Design System (não têm dependências Vue)

**Observação importante:** TorqTreeNode é recursivo, então tecnicamente pode ter profundidade infinita dependendo da estrutura de dados da árvore, mas estruturalmente ele está no nível 3.
