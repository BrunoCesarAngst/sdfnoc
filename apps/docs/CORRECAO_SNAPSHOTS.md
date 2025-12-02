# Correção dos Testes de Snapshot

## 🔍 Problema Identificado

Os testes de snapshot estavam falhando no CI/CD devido a diferenças nos valores gerados pelo Vue que variam entre builds:

### Erros Encontrados

1. **Atributos `data-v-*` diferentes**:
   - Esperado: `data-v-3dfdb3db`
   - Recebido: `data-v-c3ca2838`
   - **Causa**: Vue gera hashes únicos para scoped styles que podem variar entre builds

2. **Comentários Vue diferentes**:
   - Esperado: `<!--v-if-->`
   - Recebido: `<!---->`
   - **Causa**: Vue pode gerar comentários diferentes dependendo do contexto de renderização

## ✅ Solução Implementada

Foi criada uma função `normalizeSnapshotHtml()` que normaliza o HTML antes de comparar com o snapshot:

```typescript
function normalizeSnapshotHtml(html: string): string {
  return (
    html
      // Normaliza data-v-* para um valor consistente (hash do Vue scoped styles)
      .replace(/data-v-[a-f0-9]+/g, "data-v-hash")
      // Normaliza todos os comentários Vue vazios para um formato consistente
      .replace(/<!---->/g, "<!--v-if-->")
      // Remove espaços em branco extras entre tags
      .replace(/>\s+</g, "><")
  );
}
```

### O que a função faz:

1. **Normaliza `data-v-*`**: Substitui qualquer hash do Vue (`data-v-3dfdb3db`, `data-v-c3ca2838`, etc.) por `data-v-hash`
2. **Normaliza comentários Vue**: Converte comentários vazios (`<!---->`) para `<!--v-if-->`
3. **Remove espaços extras**: Limpa espaços em branco desnecessários entre tags

## 📝 Mudanças Realizadas

### Arquivo Modificado

- `apps/docs/src/__tests__/TorqBtn.spec.ts`

### Alterações

1. **Adicionada função de normalização** no início do arquivo
2. **Atualizados todos os 10 testes** para usar `normalizeSnapshotHtml()` antes de comparar:
   - Primary story snapshot
   - Secondary story snapshot
   - Ghost story snapshot
   - Default story snapshot
   - Disabled story snapshot
   - Loading story snapshot
   - Danger story snapshot
   - Success story snapshot
   - Warning story snapshot
   - Info story snapshot

3. **Snapshots atualizados** com valores normalizados

## 🎯 Resultado

### Antes

```
❌ 10 testes falhando no CI
- Diferenças em data-v-* entre builds
- Diferenças em comentários Vue
```

### Depois

```
✅ 10 testes passando
- Snapshots normalizados e consistentes
- Funciona em diferentes ambientes (local, CI, etc.)
```

## 📊 Como Funciona Agora

### Processo de Teste

1. **Renderização**: Componente é renderizado normalmente
2. **Captura**: HTML é capturado com `wrapper.html()`
3. **Normalização**: HTML é normalizado removendo valores que variam
4. **Comparação**: HTML normalizado é comparado com snapshot normalizado
5. **Resultado**: Teste passa se estrutura e conteúdo forem iguais

### Exemplo de Normalização

**Antes (varia entre builds)**:

```html
<button
  data-v-3dfdb3db=""
  class="..."
>
  <span data-v-3dfdb3db="">Botão</span>
  <!--v-if-->
</button>
```

**Depois (normalizado)**:

```html
<button
  data-v-hash=""
  class="..."
>
  <span data-v-hash="">Botão</span>
  <!--v-if-->
</button>
```

## 🔄 Atualização de Snapshots

Quando precisar atualizar os snapshots após mudanças legítimas no componente:

```bash
pnpm test:snapshot src/__tests__/TorqBtn.spec.ts
```

Este comando:

- Executa os testes
- Normaliza o HTML
- Atualiza os snapshots com os novos valores normalizados

## 💡 Benefícios

1. **Consistência**: Snapshots funcionam em qualquer ambiente (local, CI, etc.)
2. **Manutenibilidade**: Não precisa atualizar snapshots por mudanças de hash do Vue
3. **Robustez**: Testes não quebram por diferenças de implementação interna do Vue
4. **Foco**: Testa o que realmente importa (estrutura, classes, atributos funcionais)

## 🎓 Explicação Simplificada

**Imagine que você está testando uma receita de bolo:**

- **Antes**: Você tirava uma foto do bolo e esperava que todas as fotos fossem idênticas, incluindo a iluminação, que pode variar
- **Problema**: A iluminação mudava entre fotos, fazendo o teste falhar mesmo que o bolo fosse o mesmo
- **Solução**: Agora você normaliza a iluminação antes de comparar, focando apenas no bolo em si

Os `data-v-*` e comentários Vue são como a "iluminação" - são detalhes técnicos que não afetam o funcionamento do componente, mas podem variar entre builds.

## ✅ Validação

- ✅ Todos os 10 testes passando localmente
- ✅ Snapshots normalizados e consistentes
- ✅ Pronto para funcionar no CI/CD
