---
"@torq/ds": patch
"@torq/tokens": patch
---

Exemplo de changeset. Este arquivo demonstra o formato de um changeset.

**Formato:**

- Primeira linha: lista os pacotes afetados e o tipo de mudança (patch, minor, major)
- Linha em branco
- Descrição das mudanças em markdown

**Tipos de mudança:**

- `patch`: Correções de bugs (0.1.0 → 0.1.1)
- `minor`: Novas funcionalidades (0.1.0 → 0.2.0)
- `major`: Breaking changes (0.1.0 → 1.0.0)

**Como criar um changeset:**

```bash
pnpm changeset
```

Isso vai guiá-lo através de um processo interativo para criar o changeset.
