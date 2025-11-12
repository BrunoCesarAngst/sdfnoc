# 📦 Sistema de Volumes Docker - Guia Completo

Este documento explica em detalhes como o sistema de volumes Docker funciona no Dev Container e por que ele é usado.

## 🎯 Por que usar volumes Docker para node_modules?

### Problema sem volumes

Quando você monta o código fonte como bind mount (que é necessário para editar arquivos), o `node_modules` também fica no bind mount:

- ❌ **Lento**: Sincronização constante entre host e container (especialmente em WSL/Windows)
- ❌ **Poluição**: `node_modules` fica no seu sistema de arquivos local (milhares de arquivos)
- ❌ **Reinstalação**: Precisa reinstalar dependências toda vez que o container é recriado
- ❌ **Conflitos**: Pode ter problemas com permissões e paths entre sistemas operacionais

### Solução com volumes Docker

Ao usar volumes Docker nomeados para `node_modules`:

- ✅ **Rápido**: `node_modules` fica no volume Docker (não sincroniza com host)
- ✅ **Isolado**: Não polui seu sistema de arquivos local
- ✅ **Persistente**: Dependências persistem entre execuções do container
- ✅ **Consistente**: Funciona igual em Windows, Linux e Mac
- ✅ **IDE**: A IDE acessa os módulos via Dev Container de forma transparente

## 🔧 Como funciona?

### Arquitetura

```
┌─────────────────────────────────────────────────────────┐
│                    Dev Container                         │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Código Fonte (Bind Mount)                       │  │
│  │  /workspace/                                     │  │
│  │    ├── packages/                                 │  │
│  │    ├── apps/                                     │  │
│  │    └── package.json                              │  │
│  └──────────────────────────────────────────────────┘  │
│                          ↓                               │
│  ┌──────────────────────────────────────────────────┐  │
│  │  node_modules (Volumes Docker)                   │  │
│  │  ├── torq-dev-node_modules                       │  │
│  │  ├── torq-dev-ds-node_modules                    │  │
│  │  ├── torq-dev-tokens-node_modules                │  │
│  │  ├── torq-dev-playground-node_modules            │  │
│  │  └── torq-dev-docs-node_modules                  │  │
│  └──────────────────────────────────────────────────┘  │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

### Fluxo de Trabalho

1. **Código Fonte** (Bind Mount):
   - Montado do host para `/workspace`
   - Você edita normalmente
   - Mudanças são sincronizadas automaticamente

2. **node_modules** (Volumes Docker):
   - Criados como volumes Docker nomeados
   - Isolados do sistema de arquivos local
   - Persistem entre execuções do container
   - Acessíveis pela IDE via Dev Container

3. **Instalação de Dependências**:
   - Quando você executa `pnpm install`, as dependências são instaladas nos volumes
   - Os volumes são criados automaticamente se não existirem
   - As dependências persistem mesmo se você fechar o container

## 📋 Volumes Criados

Os seguintes volumes são criados automaticamente:

| Volume | Caminho | Descrição |
|--------|---------|-----------|
| `torq-dev-node_modules` | `/workspace/node_modules` | Dependências da raiz do projeto |
| `torq-dev-ds-node_modules` | `/workspace/packages/ds/node_modules` | Dependências do @torq/ds |
| `torq-dev-tokens-node_modules` | `/workspace/packages/tokens/node_modules` | Dependências do @torq/tokens |
| `torq-dev-playground-node_modules` | `/workspace/apps/playground/node_modules` | Dependências do playground |
| `torq-dev-docs-node_modules` | `/workspace/apps/docs/node_modules` | Dependências do docs |

## 🛠️ Gerenciando Volumes

### Listar Volumes

Para ver todos os volumes e seus tamanhos:

```bash
.devcontainer/manage-volumes.sh list
```

Exemplo de saída:

```
📦 Volumes Docker do Dev Container:

✓ torq-dev-node_modules (Tamanho: 245M)
✓ torq-dev-ds-node_modules (Tamanho: 123M)
✓ torq-dev-tokens-node_modules (Tamanho: 45M)
✓ torq-dev-playground-node_modules (Tamanho: 89M)
✓ torq-dev-docs-node_modules (Tamanho: 156M)
```

### Limpar Volumes

Para remover todos os volumes (limpa `node_modules`):

```bash
.devcontainer/manage-volumes.sh clean
```

**⚠️ Atenção**: Isso remove todas as dependências. Você precisará executar `pnpm install` novamente após limpar.

### Limpar Volumes Manualmente (Docker)

Se preferir usar comandos Docker diretamente:

```bash
# Listar volumes
docker volume ls | grep torq-dev

# Remover um volume específico
docker volume rm torq-dev-node_modules

# Remover todos os volumes
docker volume rm torq-dev-node_modules torq-dev-ds-node_modules torq-dev-tokens-node_modules torq-dev-playground-node_modules torq-dev-docs-node_modules
```

## 🔍 Verificando Volumes

### Verificar se os volumes estão montados

Dentro do container:

```bash
# Verificar se os diretórios existem
ls -la /workspace/node_modules
ls -la /workspace/packages/ds/node_modules

# Verificar se são volumes Docker (verificar tipo de filesystem)
df -h /workspace/node_modules
```

### Verificar tamanho dos volumes

```bash
# Ver tamanho de um volume específico
docker volume inspect torq-dev-node_modules --format '{{ .Mountpoint }}' | xargs du -sh

# Ver tamanho de todos os volumes
for volume in torq-dev-node_modules torq-dev-ds-node_modules torq-dev-tokens-node_modules torq-dev-playground-node_modules torq-dev-docs-node_modules; do
  echo "$volume: $(docker volume inspect $volume --format '{{ .Mountpoint }}' | xargs du -sh 2>/dev/null || echo 'N/A')"
done
```

## 🐛 Troubleshooting

### Problema: Volumes não são criados

**Sintoma**: `node_modules` não existe ou está vazio.

**Solução**:

1. Verifique se o `devcontainer.json` está configurado corretamente
2. Reconstrua o container: `F1` → `Dev Containers: Rebuild Container`
3. Execute `pnpm install` novamente

### Problema: Dependências não são encontradas

**Sintoma**: Erros como "vite: not found" ou "module not found".

**Solução**:

1. Verifique se os volumes existem:
   ```bash
   .devcontainer/manage-volumes.sh list
   ```

2. Reinstale as dependências:
   ```bash
   pnpm install
   ```

3. Se necessário, limpe e recrie os volumes:
   ```bash
   .devcontainer/manage-volumes.sh clean
   pnpm install
   ```

### Problema: Volumes muito grandes

**Sintoma**: Volumes ocupam muito espaço em disco.

**Solução**:

1. Limpe volumes não utilizados:
   ```bash
   .devcontainer/manage-volumes.sh clean
   ```

2. Limpe cache do pnpm:
   ```bash
   pnpm store prune
   ```

3. Limpe volumes Docker órfãos:
   ```bash
   docker volume prune
   ```

### Problema: IDE não encontra módulos

**Sintoma**: A IDE não reconhece imports ou tipos.

**Solução**:

1. Verifique se o Dev Container está rodando
2. Recarregue a janela do VS Code/Cursor: `F1` → `Developer: Reload Window`
3. Verifique se os volumes estão montados:
   ```bash
   .devcontainer/manage-volumes.sh list
   ```

## 💡 Dicas

### Performance

- **Primeira instalação**: Pode levar alguns minutos (download de dependências)
- **Instalações subsequentes**: Muito mais rápidas (usa cache do pnpm)
- **Volumes persistentes**: Não precisa reinstalar dependências entre execuções
- **Hot reload**: Funciona bem com volumes (usando polling configurado)

### Desenvolvimento

- **IDE transparente**: A IDE acessa os módulos via Dev Container
- **Autocomplete**: Funciona normalmente (TypeScript encontra tipos)
- **Debug**: Funciona normalmente (breakpoints, etc.)
- **Git**: `node_modules` não aparece no Git (já está no .gitignore)

### Limpeza

- **Limpar volumes**: Use `manage-volumes.sh clean` quando necessário
- **Limpar cache**: Use `pnpm store prune` para limpar cache do pnpm
- **Limpar Docker**: Use `docker volume prune` para limpar volumes órfãos

## 📚 Referências

- [Documentação do Docker Volumes](https://docs.docker.com/storage/volumes/)
- [Documentação do Dev Containers](https://code.visualstudio.com/docs/devcontainers/containers)
- [Documentação do pnpm](https://pnpm.io/)

## ✅ Resumo

**Vantagens dos volumes Docker**:

1. ✅ **Persistência**: Dependências persistem entre execuções
2. ✅ **Performance**: Não sincroniza com host (mais rápido)
3. ✅ **Isolamento**: Não polui sistema de arquivos local
4. ✅ **Consistência**: Funciona igual em todos os sistemas operacionais
5. ✅ **IDE**: Acesso transparente via Dev Container
6. ✅ **Limpeza**: Fácil de limpar e recriar quando necessário

**Quando usar**:

- ✅ Desenvolvimento remoto com Dev Container
- ✅ Projetos com muitas dependências
- ✅ Desenvolvimento em Windows/WSL (melhor performance)
- ✅ Equipes que querem consistência entre ambientes

**Quando não usar**:

- ❌ Desenvolvimento local sem Docker (use node_modules normal)
- ❌ Quando precisa acessar node_modules diretamente no host
- ❌ Quando tem restrições de espaço em disco no Docker

