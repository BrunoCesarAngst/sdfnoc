# 🐛 Bugfix: Padrão Regex pkill para @torq/ds

## Problema Identificado

### Descrição

O padrão regex `@torq/ds[^a-z]` usado no script `stop-services.sh` falhava quando o processo terminava exatamente com `@torq/ds`, pois não havia um caractere após o sufixo para `[^a-z]` validar.

### Localização Original

- **Arquivo:** `.devcontainer/stop-services.sh`
- **Linhas:** 192-193

### Código Problemático

```bash
# ❌ ANTES (buggy)
pkill -f "turbo.*--filter=@torq/ds[^a-z]" 2>/dev/null
pkill -f "pnpm dev .*@torq/ds[^a-z]" 2>/dev/null
```

### Por que era um Bug?

A classe de caracteres `[^a-z]` exige que exista um caractere (não-letra) após `@torq/ds`. Isso funciona para:

✅ `turbo dev --filter=@torq/ds ` (espaço depois)
✅ `turbo dev --filter=@torq/ds --watch` (hífen depois)

Mas falha para:

❌ `turbo dev --filter=@torq/ds` (fim da string, sem caractere)

## Solução Implementada

### Padrão Corrigido

```bash
# ✅ DEPOIS (correto)
pkill -f "turbo.*--filter=(@torq/ds[^a-z]|@torq/ds$)" 2>/dev/null
pkill -f "pnpm dev .*(@torq/ds[^a-z]|@torq/ds$)" 2>/dev/null
```

### Explicação do Padrão

O padrão `(@torq/ds[^a-z]|@torq/ds$)` usa alternância para capturar dois casos:

1. **`@torq/ds[^a-z]`**: Quando há um caractere não-letra depois
2. **`@torq/ds$`**: Quando a string termina com `@torq/ds`

### Casos de Teste

| Comando                               | Deve Matar? | Padrão Antigo | Padrão Novo |
| ------------------------------------- | ----------- | ------------- | ----------- |
| `turbo dev --filter=@torq/ds`         | ✅ Sim      | ❌ Falha      | ✅ Funciona |
| `turbo dev --filter=@torq/ds `        | ✅ Sim      | ✅ Funciona   | ✅ Funciona |
| `turbo dev --filter=@torq/ds --watch` | ✅ Sim      | ✅ Funciona   | ✅ Funciona |
| `turbo dev --filter=@torq/dashboard`  | ❌ Não      | ✅ Não mata   | ✅ Não mata |
| `pnpm install @torq/dashboard`        | ❌ Não      | ✅ Não mata   | ✅ Não mata |

## Motivação Original

O objetivo do padrão `[^a-z]` era evitar matar processos não relacionados, especificamente:

- **Não matar:** `@torq/dashboard` (pacote diferente)
- **Matar:** `@torq/ds` (nosso pacote)

O problema era que a solução original não cobria todos os casos onde `@torq/ds` era o alvo legítimo.

## Alternativas Consideradas

### 1. Word Boundary `\b`

```bash
# Alternativa 1
pkill -f "turbo.*--filter=@torq/ds\b"
```

**Problema:** `\b` pode não funcionar corretamente com `/` e `@` em todos os shells.

### 2. Espaço ou Fim de Linha

```bash
# Alternativa 2
pkill -f "turbo.*--filter=@torq/ds(\s|$)"
```

**Problema:** Não captura casos com outros caracteres especiais (ex: hífen, vírgula).

### 3. Solução Implementada (Escolhida)

```bash
# ✅ Melhor solução
pkill -f "turbo.*--filter=(@torq/ds[^a-z]|@torq/ds$)"
```

**Vantagens:**

- Cobre todos os casos necessários
- Mantém a proteção contra `@torq/dashboard`
- Sintaxe clara e explícita
- Funciona em qualquer shell POSIX

## Testes de Validação

Para testar o fix localmente:

```bash
# 1. Iniciar um processo de teste
turbo dev --filter=@torq/ds &

# 2. Verificar se o processo está rodando
ps aux | grep "@torq/ds"

# 3. Testar o kill com o novo padrão
pkill -f "turbo.*--filter=(@torq/ds[^a-z]|@torq/ds$)"

# 4. Verificar se foi morto
ps aux | grep "@torq/ds"  # Não deve mostrar nada
```

## Impacto

- **Severidade:** Média (processo não era parado corretamente)
- **Frequência:** Toda vez que `stop-services.sh` era executado
- **Arquivos Afetados:** 1 arquivo
- **Linhas Modificadas:** 2 linhas

## Lições Aprendidas

1. **Classes de caracteres precisam de um caractere para validar**
   - `[^a-z]` não funciona no fim da string
   - Sempre considerar o caso onde a string termina

2. **Use alternância para casos mútuos exclusivos**
   - `(padrão1|padrão2)` é mais explícito
   - Mais fácil de entender e manter

3. **Teste edge cases**
   - Fim de string (`$`)
   - Início de string (`^`)
   - Espaços e caracteres especiais

## Referências

- [Regex em Bash](https://www.gnu.org/software/bash/manual/html_node/Pattern-Matching.html)
- [pkill man page](https://man7.org/linux/man-pages/man1/pkill.1.html)
- [POSIX Extended Regular Expressions](https://en.wikibooks.org/wiki/Regular_Expressions/POSIX-Extended_Regular_Expressions)

---

**Data do Fix:** 2025-01-02
**Reportado por:** Usuario
**Corrigido por:** AI Assistant
**Status:** ✅ Resolvido
