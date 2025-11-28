# ✅ Checklist Técnico: TorqTreeView

**Versão:** 1.0.0
**Última Atualização:** 2024

---

## 📋 Índice

1. [Testes](#testes)
2. [Storybook](#storybook)
3. [Documentação](#documentação)
4. [Performance](#performance)
5. [Acessibilidade](#acessibilidade)

---

## 🧪 Testes

### Testes Unitários - Composables

#### useTorqTreeSearch

- [ ] `splitText` divide texto corretamente
- [ ] `splitText` destaca termos encontrados
- [ ] `isFading` muda para `true` após timeout
- [ ] `highlightFadeDuration` é respeitado
- [ ] Case-insensitive search funciona
- [ ] Caracteres especiais são tratados

#### useTorqTreeInlineEdit

- [ ] `startEdit` habilita edição
- [ ] `saveEdit` salva valor
- [ ] `cancelEdit` cancela edição
- [ ] Validação funciona corretamente
- [ ] Erro é exibido quando validação falha
- [ ] `onSave` é chamado ao salvar
- [ ] `onCancel` é chamado ao cancelar

#### useTorqTreeValidation

- [ ] `canActivate` retorna `true` quando permitido
- [ ] `canActivate` retorna `false` quando bloqueado
- [ ] `validateType` valida tipos permitidos
- [ ] `validateState` valida estados
- [ ] Validação assíncrona funciona

### Testes de Componentes

#### TorqTreeView

- [ ] Renderiza itens corretamente
- [ ] Expande/colapsa nós
- [ ] Seleciona nós (single/multiple)
- [ ] Busca filtra itens
- [ ] Lazy loading funciona
- [ ] Virtualização funciona
- [ ] Drag & drop funciona (se habilitado)
- [ ] Props novas não quebram props antigas
- [ ] Eventos são emitidos corretamente

#### TorqTreeViewPreview

- [ ] Abre/fecha corretamente
- [ ] Posições (left, right, bottom) funcionam
- [ ] Responsivo (mobile: overlay, desktop: sidebar)
- [ ] Fecha ao clicar fora (se habilitado)
- [ ] Fecha ao pressionar Escape (se habilitado)
- [ ] Slots são renderizados corretamente

#### TorqTreeViewInlineEdit

- [ ] Input aparece ao iniciar edição
- [ ] Textarea aparece quando `multiline={true}`
- [ ] Enter salva (single-line)
- [ ] Ctrl+Enter salva (multiline)
- [ ] Escape cancela
- [ ] Validação visual funciona
- [ ] Auto-focus funciona
- [ ] Auto-resize funciona (textarea)

### Testes de Integração

#### Caso de Uso 1: Estrutura de Serviços

- [ ] Carrega estrutura inicial
- [ ] Lazy loading de filhos funciona
- [ ] Observações são exibidas
- [ ] Preview lateral funciona
- [ ] Seleção habilita botão incluir
- [ ] Estilos condicionais são aplicados

#### Caso de Uso 2: Equipamentos

- [ ] Path aninhado (`opcao.filhos`) funciona
- [ ] Validação antes de ativar funciona
- [ ] Ícones condicionais são exibidos
- [ ] Preview de imagem funciona

#### Caso de Uso 3: Editor de Regras

- [ ] IDs são exibidos
- [ ] Highlight de busca funciona
- [ ] Fade-out funciona
- [ ] Edição inline funciona
- [ ] Keybinds customizados funcionam
- [ ] Menu de contexto funciona

#### Caso de Uso 4: Entidades

- [ ] Abertura automática funciona
- [ ] Botão editar funciona
- [ ] Busca funciona

### Testes de Regressão

- [ ] Código existente continua funcionando
- [ ] Props antigas mantêm comportamento
- [ ] Eventos antigos continuam funcionando
- [ ] Slots antigos continuam funcionando
- [ ] Virtualização não foi quebrada
- [ ] Lazy loading não foi quebrado
- [ ] Navegação por teclado não foi quebrada

---

## 📚 Storybook

### Stories - TorqTreeView

#### Básico

- [ ] Story: Uso básico
- [ ] Story: Com busca
- [ ] Story: Com lazy loading
- [ ] Story: Com virtualização
- [ ] Story: Com drag & drop

#### Melhorias Novas

- [ ] Story: Com `getChildren` (path aninhado)
- [ ] Story: Com `onBeforeActivate` (validação)
- [ ] Story: Com `keybinds` customizados
- [ ] Story: Com highlight de busca
- [ ] Story: Com edição inline

#### Casos de Uso

- [ ] Story: Estrutura de Serviços
- [ ] Story: Equipamentos Modernizáveis
- [ ] Story: Editor de Regras
- [ ] Story: Lista de Entidades

### Stories - TorqTreeViewPreview

- [ ] Story: Posição right
- [ ] Story: Posição left
- [ ] Story: Posição bottom
- [ ] Story: Responsivo (mobile)
- [ ] Story: Com slots customizados

### Stories - TorqTreeViewInlineEdit

- [ ] Story: Input single-line
- [ ] Story: Textarea multiline
- [ ] Story: Com validação
- [ ] Story: Com erro

---

## 📖 Documentação

### README.md Principal

- [ ] Instalação
- [ ] Uso básico
- [ ] Props principais
- [ ] Events principais
- [ ] Slots principais
- [ ] Links para guias de casos de uso

### Guias de Casos de Uso

- [ ] `component-guides/01-estrutura-servicos.md` completo
- [ ] `component-guides/02-equipamentos.md` completo
- [ ] `component-guides/03-regras.md` completo
- [ ] `component-guides/04-entidades.md` completo

### API Reference

- [ ] `api-spec.md` completo e atualizado
- [ ] Todos os props documentados
- [ ] Todos os events documentados
- [ ] Todos os slots documentados
- [ ] Todos os composables documentados

### Exemplos de Código

- [ ] Exemplo: Estrutura de Serviços completo e funcional
- [ ] Exemplo: Equipamentos completo e funcional
- [ ] Exemplo: Editor de Regras completo e funcional
- [ ] Exemplo: Entidades completo e funcional

---

## ⚡ Performance

### Métricas

- [ ] Bundle size < 50KB (gzipped)
- [ ] First render < 100ms (100 nós)
- [ ] Virtualização funciona com 1000+ nós
- [ ] Lazy loading não bloqueia UI
- [ ] Debounce em busca funciona

### Otimizações

- [ ] Tree-shaking funciona (componentes novos)
- [ ] Composables são tree-shakeable
- [ ] Imagens são lazy-loaded
- [ ] Virtualização mantida
- [ ] Memoização onde necessário

---

## ♿ Acessibilidade

### ARIA

- [ ] `role="tree"` no container
- [ ] `role="treeitem"` nos nós
- [ ] `aria-expanded` nos nós expansíveis
- [ ] `aria-selected` nos nós selecionados
- [ ] `aria-level` indica nível hierárquico
- [ ] `aria-activedescendant` para foco

### Navegação por Teclado

- [ ] ArrowUp/Down navega entre nós
- [ ] ArrowLeft/Right expande/colapsa
- [ ] Enter/Space ativa nó
- [ ] Home/End vai para primeiro/último
- [ ] Type-ahead funciona
- [ ] Keybinds customizados funcionam

### Screen Readers

- [ ] Labels são anunciados
- [ ] Estados são anunciados (expandido, selecionado)
- [ ] Busca é anunciada
- [ ] Erros são anunciados
- [ ] Loading states são anunciados

### Contraste

- [ ] Texto principal: WCAG AA (4.5:1)
- [ ] Texto secundário: WCAG AA (4.5:1)
- [ ] Hover states: WCAG AA (4.5:1)
- [ ] Focus states: WCAG AA (4.5:1)

---

## 🔍 Code Review Checklist

### Código

- [ ] TypeScript sem erros
- [ ] ESLint sem erros
- [ ] Prettier formatado
- [ ] Imports organizados
- [ ] Comentários onde necessário

### Arquitetura

- [ ] Composables são puros
- [ ] Componentes são reutilizáveis
- [ ] Props são tipadas
- [ ] Events são tipados
- [ ] Slots são tipados

### Retrocompatibilidade

- [ ] Props antigas funcionam
- [ ] Events antigos funcionam
- [ ] Slots antigos funcionam
- [ ] Comportamento antigo mantido

---

## 📚 Referências

- [Design Document](./design-doc.md)
- [API Specification](./api-spec.md)
- [Component Guides](./component-guides/)
- [Tokens Reference](./tokens-reference.md)
