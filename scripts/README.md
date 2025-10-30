# 🚀 Scripts de Desenvolvimento

Scripts inteligentes para facilitar o desenvolvimento do Torq Design System.

## 📋 Scripts Disponíveis

### 🛠️ Desenvolvimento

#### `pnpm dev`

Inicia o ambiente de desenvolvimento completo.

- ✅ Verifica dependências (pnpm)
- ✅ Instala dependências se necessário
- ✅ Builda packages obrigatórios (@torq/tokens, @torq/ds)
- ✅ Gera safelist do Tailwind automaticamente
- ✅ Inicia containers Docker
- 📍 **Playground:** http://localhost:5173
- 📍 **Storybook:** http://localhost:6006

#### `pnpm dev:setup`

Setup inicial do projeto (primeira vez).

```bash
pnpm dev:setup
```

#### `pnpm dev:docker`

Reinicia containers Docker.

```bash
pnpm dev:docker
```

#### `pnpm dev:docker:logs`

Visualiza logs dos containers.

```bash
pnpm dev:docker:logs
```

### 🏗️ Build

#### `pnpm build:all`

Builda todos os packages na ordem correta.

- 1. @torq/tokens (base)
- 2. Safelist do Tailwind
- 3. @torq/ds (componentes)
- 4. @torq/preset-vite

#### `pnpm build:packages`

Builda apenas os packages essenciais (mais rápido).

### 🧹 Limpeza

#### `pnpm clean`

Limpa artifacts de build e containers Docker.

#### `pnpm clean:full`

Limpeza completa incluindo node_modules.

```bash
pnpm clean:full
```

### 📝 Componentes

#### `pnpm safelist`

Gera safelist do Tailwind a partir dos componentes.
Execute sempre que criar/atualizar um componente:

```bash
pnpm safelist
```

## 🔄 Fluxo de Trabalho Recomendado

### Primeira vez

```bash
# 1. Setup inicial
pnpm dev:setup

# 2. Iniciar ambiente
pnpm dev
```

### Criar/Atualizar Componente

```bash
# 1. Criar componente em packages/ds/src/components/TorqMeuComponent.vue

# 2. Gerar safelist (automático)
pnpm safelist

# 3. Rebuildar se necessário
pnpm build:packages

# 4. Reiniciar container
pnpm dev:docker
```

### Desenvolvimento Diário

```bash
# Iniciar tudo de uma vez
pnpm dev

# Se mudar componentes do DS
pnpm safelist && pnpm build:packages && pnpm dev:docker
```

## 🐛 Troubleshooting

### Container não inicia

```bash
# Limpar tudo e começar de novo
pnpm clean
pnpm dev
```

### Mudanças não aparecem

```bash
# 1. Gerar safelist
pnpm safelist

# 2. Rebuildar
pnpm build:packages

# 3. Reiniciar container
pnpm dev:docker

# 4. Hard refresh no navegador (Ctrl+Shift+R)
```

### Portas já em uso

```bash
# Verificar o que está usando a porta
netstat -ano | findstr :5173

# Parar processos
docker-compose down
```

## 📝 Notas

- Os scripts são **inteligentes**: só fazem o necessário
- **Safelist é gerada automaticamente** em `build:packages`
- **Hot reload** funciona para mudanças em componentes (via Docker)
- **Hard refresh** (Ctrl+Shift+R) pode ser necessário após mudanças grandes
