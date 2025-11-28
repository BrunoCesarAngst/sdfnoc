# 📐 Design Document: TorqTreeView - Melhorias e Extensões

**Versão:** 1.0.0
**Data:** 2024
**Status:** Proposta
**Autor:** Design System Team

---

## 🎯 Problema

O componente `TorqTreeView` atual do Design System Torq precisa ser estendido para suportar 4 casos de uso específicos do projeto, mantendo retrocompatibilidade total e respeitando os tokens e padrões do Design System.

### Contexto

O projeto utiliza o `v-treeview` do Vuetify em múltiplos contextos com necessidades específicas:

1. **Estrutura de Serviços e Peças** - Reparos de elevador
2. **Equipamentos Modernizáveis** - Configuração de opções
3. **Editor de Regras** - Regras de negócio hierárquicas
4. **Lista de Entidades** - Navegação de relacionamentos

### Problemas Identificados

1. **Falta de suporte a paths aninhados** (`opcao.filhos` em vez de `filhos`)
2. **Ausência de preview lateral** para mostrar dados relacionados
3. **Falta de edição inline** para labels de nós
4. **Sem highlight de busca** com fade-out visual
5. **Sem validação antes de ativar** nós
6. **Sem alertas/observações** ao carregar filhos lazy

---

## 💡 Solução Proposta

### Abordagem: Extensões Aditivas e Retrocompatíveis

**Princípio:** Todas as melhorias são **opcionais** e **não quebram** funcionalidade existente.

### Componentes Novos (Não Afetam Existentes)

1. **`TorqTreeViewPreview`**
   - Preview lateral para casos 1 e 2
   - Posições: left, right, bottom
   - Responsivo (mobile: overlay, desktop: sidebar)

2. **`TorqTreeViewInlineEdit`**
   - Edição inline de labels
   - Suporte a input e textarea
   - Validação em tempo real

### Composables Novos (Não Afetam Existentes)

1. **`useTorqTreeSearch`**
   - Highlight de termos de busca
   - Fade-out configurável
   - Split text para highlight

2. **`useTorqTreeInlineEdit`**
   - Estados de edição (viewing, editing, saving)
   - Validação em tempo real
   - Keybinds (Enter, Escape)

3. **`useTorqTreeValidation`**
   - Callback `onBeforeActivate`
   - Validação de tipos permitidos
   - Validação de estados

### Melhorias no TorqTreeView (Retrocompatíveis)

1. **Prop `onBeforeActivate`** (opcional)
   - Valida antes de ativar nó
   - Retorna `false` para cancelar

2. **Prop `getChildren`** (opcional)
   - Função alternativa a `itemChildren`
   - Suporta paths aninhados

3. **Prop `keybinds`** (opcional)
   - Keybinds customizados
   - Integra com `useTorqTreeKeyboard`

4. **Evento `@observations-shown`** (opcional)
   - Emitido quando `observacoesInternacionalizada` existe
   - Após carregar filhos com sucesso

---

## 📊 Impactos

### ✅ Impactos Positivos

1. **Cobertura completa dos casos de uso**
   - Todos os 4 casos de uso suportados
   - Sem necessidade de componentes customizados

2. **Retrocompatibilidade total**
   - Código existente continua funcionando
   - Props novas são opcionais

3. **Consistência visual**
   - Usa tokens do Design System
   - Mantém padrões de acessibilidade

4. **Manutenibilidade**
   - Componentes reutilizáveis
   - Composables testáveis isoladamente

### ⚠️ Riscos Mitigados

1. **Risco: Quebrar código existente**
   - **Mitigação:** Todas as props são opcionais com valores padrão

2. **Risco: Performance degradada**
   - **Mitigação:** Virtualização já implementada, manter funcionando

3. **Risco: Bundle size aumentado**
   - **Mitigação:** Componentes novos são tree-shakeable, importação opcional

4. **Risco: Complexidade aumentada**
   - **Mitigação:** Documentação clara, exemplos por caso de uso

### 🔄 Componentes Afetados

#### Não Afetados (Sem Mudanças)

- `TorqTreeNode` - Funciona perfeitamente via slots
- `useTorqTreeView` - Mantém funcionalidade atual
- `useTorqTreeKeyboard` - Mantém funcionalidade atual
- `useTorqVirtualScroll` - Mantém funcionalidade atual

#### Afetados (Melhorias Aditivas)

- `TorqTreeView` - Adiciona props opcionais e eventos novos

#### Novos (Não Afetam Existentes)

- `TorqTreeViewPreview`
- `TorqTreeViewInlineEdit`
- `useTorqTreeSearch`
- `useTorqTreeInlineEdit`
- `useTorqTreeValidation`

---

## 🎨 Princípios de Design

### 1. Retrocompatibilidade

- Props existentes mantêm comportamento atual
- Props novas são opcionais
- Eventos novos são opcionais

### 2. Composição sobre Configuração

- Componentes novos são composáveis
- Slots para customização máxima
- Composables para lógica reutilizável

### 3. Acessibilidade First

- ARIA labels mantidos
- Navegação por teclado preservada
- Screen readers suportados

### 4. Performance

- Virtualização mantida
- Lazy loading otimizado
- Debounce em operações custosas

### 5. Tokens do Design System

- Usa tokens semânticos
- Suporta tema claro/escuro
- Consistência visual garantida

---

## 📋 Decisões de Arquitetura

### Decisão 1: Props vs Composables

**Decisão:** Funcionalidades complexas em composables, props apenas para configuração simples.

**Justificativa:**

- Composables são testáveis isoladamente
- Reutilizáveis em outros contextos
- Mantém componente principal limpo

### Decisão 2: Componentes Novos vs Props Complexas

**Decisão:** Componentes novos para features complexas (Preview, InlineEdit).

**Justificativa:**

- Separação de responsabilidades
- Tree-shaking eficiente
- Manutenção mais fácil

### Decisão 3: Path Aninhado via Função

**Decisão:** Prop `getChildren` como função alternativa a `itemChildren`.

**Justificativa:**

- Flexibilidade máxima
- Suporta qualquer estrutura de dados
- Não quebra código existente

### Decisão 4: Validação via Callback

**Decisão:** Prop `onBeforeActivate` retorna boolean.

**Justificativa:**

- Simples e direto
- Permite validações assíncronas (Promise)
- Não força padrão específico

---

## 🔗 Dependências

### Internas (Design System)

- `@torq/tokens` - Tokens de design
- `TorqIcon` - Sistema de ícones
- `TorqAlert` - Alertas (para observações)
- `TorqTooltip` - Tooltips (para preview)

### Externas

- Vue 3 (Composition API)
- TypeScript
- Tailwind CSS 4

---

## 📈 Métricas de Sucesso

1. **Cobertura de Casos de Uso**
   - ✅ 4/4 casos de uso suportados
   - ✅ Sem componentes customizados necessários

2. **Retrocompatibilidade**
   - ✅ 100% do código existente funciona
   - ✅ Zero breaking changes

3. **Performance**
   - ✅ Virtualização mantida
   - ✅ Bundle size < 50KB (gzipped)

4. **Acessibilidade**
   - ✅ WCAG 2.1 AA compliance
   - ✅ Navegação por teclado completa

5. **Documentação**
   - ✅ Guias para cada caso de uso
   - ✅ Exemplos funcionais
   - ✅ Storybook stories

---

## 🚀 Roadmap

### Fase 1: Fundação (Semana 1-2)

- Tipos TypeScript
- Composables base
- Testes unitários

### Fase 2: Componentes (Semana 3-4)

- TorqTreeViewPreview
- TorqTreeViewInlineEdit
- Integração com TorqTreeView

### Fase 3: Melhorias (Semana 5-6)

- Props novas no TorqTreeView
- Eventos novos
- Validações

### Fase 4: Documentação (Semana 7-8)

- Guias por caso de uso
- Exemplos
- Storybook stories

### Fase 5: Testes e Refinamento (Semana 9-10)

- Testes de integração
- Testes de regressão
- Ajustes finais

---

## 📚 Referências

- [API Specification](./api-spec.md)
- [Component Guides](./component-guides/)
- [Tokens Reference](./tokens-reference.md)
- [Technical Checklist](./checklist-tecnico.md)
