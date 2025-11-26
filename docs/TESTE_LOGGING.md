# 🧪 Guia Prático: Testando o Sistema de Logging

Este guia mostra como testar e verificar que o sistema de logging centralizado está funcionando corretamente.

## 📋 Pré-requisitos

- Projeto configurado e dependências instaladas
- Navegador com DevTools (F12) aberto

## 🚀 Passo 1: Iniciar o Projeto em Desenvolvimento

### Opção A: Modo Docker (Recomendado)

```bash
pnpm dev
```

Isso iniciará:

- Playground: http://localhost:5173
- Storybook: http://localhost:6006

### Opção B: Modo Local

```bash
# Terminal 1: Buildar packages
pnpm build:packages

# Terminal 2: Iniciar playground
pnpm dev:playground
```

## 🔍 Passo 2: Verificar Logs no Console do Navegador

### 2.1 Logs de Inicialização

1. Abra o navegador em http://localhost:5173
2. Abra o DevTools (F12) → aba **Console**
3. Você deve ver logs como:

```
[TorqDS Debug] ✅ MSW Worker configurado e pronto para interceptar requisições
```

**O que isso significa?**

- O logger está funcionando
- Os logs aparecem com o prefixo `[TorqDS Debug]`
- Isso só aparece em desenvolvimento

### 2.2 Testar Logs de Navegação

1. No playground, navegue entre páginas (ex: Home → Notificações → Logger)
2. No console, você verá logs detalhados de navegação:

```
[TorqDS Debug] 🧭 Navegação de Rota ↔
[TorqDS Debug] ⏰ Temporal: {timestamp: "...", date: "...", time: "...", type: "Transição"}
[TorqDS Debug] 📍 Origem: {path: "/", name: "home", ...}
[TorqDS Debug] 🎯 Destino: {path: "/notifications", name: "notifications", ...}
[TorqDS Debug] ⏱️  Navegação concluída em 45.23ms
```

**O que isso significa?**

- O router está usando o logger corretamente
- Logs aparecem apenas em desenvolvimento
- Informações detalhadas de debug estão disponíveis

### 2.3 Testar Logs de Notificações

1. Vá para a página **Notificações** (`/notifications`)
2. Clique no botão "Testar Notificação"
3. No console, você verá:

```
[TorqDS Debug] 🔔 Testando notificação...
[TorqDS Debug] 📦 Instância de notificações: {...}
[TorqDS Debug] 📋 Notificações antes: [...]
[TorqDS Debug] ✅ ID da notificação criada: "..."
[TorqDS Debug] 📋 Notificações depois: [...]
[TorqDS Debug] 📊 Total de notificações: 1
```

**O que isso significa?**

- A página de notificações está usando o logger
- Logs de debug aparecem corretamente

### 2.4 Testar Logs de DataTable

1. Vá para a página **DataTable** (`/components/datatable`)
2. Interaja com a tabela:
   - Ordene uma coluna (clique no cabeçalho)
   - Expanda uma linha
   - Edite um campo
3. No console, você verá:

```
[TorqDS Debug] Ordenando por nome em ordem asc
[TorqDS Debug] Linha expandida: {...}
[TorqDS Debug] Editando nome da linha 1 para: "Novo Nome"
```

**O que isso significa?**

- Os handlers de eventos estão usando o logger
- Logs aparecem para ações do usuário

## 🎨 Passo 3: Usar a Página de Logger (Interface Visual)

O projeto tem uma página especial para testar o logger visualmente:

1. Navegue para `/logger`
2. Você verá uma interface completa com:
   - Controles para habilitar/desabilitar logs
   - Filtros por nível (debug, info, warn, error)
   - Histórico de todos os logs
   - Busca de logs

3. Clique nos botões de teste:
   - "Debug" → Deve aparecer log de debug
   - "Info" → Deve aparecer log de info
   - "Warn" → Deve aparecer log de aviso
   - "Error" → Deve aparecer log de erro

**O que isso significa?**

- O logger está totalmente funcional
- Todos os níveis de log funcionam
- A interface visual ajuda a entender o sistema

## 🏭 Passo 4: Testar em Modo Produção

Para verificar que os logs **NÃO** aparecem em produção:

### 4.1 Build de Produção

```bash
# Buildar o playground em modo produção
cd apps/playground
pnpm build
```

### 4.2 Servir o Build de Produção

```bash
# Opção 1: Usar servidor simples
npx serve dist

# Opção 2: Usar Vite preview
pnpm preview
```

### 4.3 Verificar que Logs Não Aparecem

1. Abra o navegador no endereço do servidor (ex: http://localhost:4173)
2. Abra o DevTools (F12) → aba **Console**
3. Navegue pela aplicação
4. **Resultado esperado**: Nenhum log deve aparecer no console

**O que isso significa?**

- O logger detecta automaticamente o ambiente de produção
- Logs são silenciados em produção
- A aplicação está pronta para produção sem vazamento de logs

## 🧪 Passo 5: Testar Diferentes Níveis de Log

### 5.1 Criar um Arquivo de Teste

Crie um arquivo temporário para testar:

```typescript
// apps/playground/src/pages/TestLoggerPage.vue (temporário)
<script setup lang="ts">
import { logger } from "@torq/ds";

// Testar todos os níveis
logger.debug("Mensagem de debug");
logger.info("Mensagem de informação");
logger.warn("Mensagem de aviso");
logger.error("Mensagem de erro", new Error("Erro de teste"));
</script>
```

### 5.2 Verificar no Console

No console do navegador, você verá:

```
[TorqDS Debug] Mensagem de debug
[TorqDS Info] Mensagem de informação
[TorqDS Warn] Mensagem de aviso
[TorqDS Error] Mensagem de erro Error: Erro de teste
```

## 📊 Passo 6: Verificar Logs de Erro

### 6.1 Testar Erro em Componente

1. Vá para qualquer página
2. No console, execute manualmente:

```javascript
// Simular um erro
throw new Error("Erro de teste");
```

3. Você verá no console:

```
[TorqDS Error] Erro capturado no componente Vue Error: Erro de teste
```

**O que isso significa?**

- O error handler global está usando o logger
- Erros são capturados e logados corretamente

## ✅ Checklist de Validação

Marque cada item após testar:

- [ ] Logs aparecem no console em desenvolvimento
- [ ] Logs têm o prefixo `[TorqDS Debug/Info/Warn/Error]`
- [ ] Logs de navegação aparecem ao mudar de página
- [ ] Logs de notificações aparecem ao testar
- [ ] Logs de DataTable aparecem ao interagir
- [ ] Página `/logger` mostra interface visual funcionando
- [ ] Em produção, nenhum log aparece no console
- [ ] Todos os níveis de log funcionam (debug, info, warn, error)
- [ ] Erros são capturados e logados corretamente

## 🐛 Troubleshooting

### Logs não aparecem em desenvolvimento

**Verifique:**

1. O ambiente está em modo desenvolvimento?

   ```bash
   echo $NODE_ENV  # deve estar vazio ou "development"
   ```

2. O logger está importado corretamente?

   ```typescript
   import { logger } from "@torq/ds";
   ```

3. O console do navegador está aberto e não filtrado?

### Logs aparecem em produção

**Verifique:**

1. O build foi feito em modo produção?

   ```bash
   NODE_ENV=production pnpm build
   ```

2. O Vite está configurado corretamente?
   - Verifique `vite.config.ts` se existe configuração de modo

### Logs não têm o prefixo [TorqDS]

**Verifique:**

1. O logger está sendo usado corretamente?
   - Use `logger.debug()` ao invés de `console.log()`
   - Use `logger.error()` ao invés de `console.error()`

## 📚 Próximos Passos

Após validar que tudo está funcionando:

1. **Integração com Monitoramento**: Configure `productionHandler` no logger para enviar logs para serviços como Sentry, DataDog, etc.

2. **Níveis de Log**: Ajuste `minLevel` para controlar quais logs aparecem

3. **Logs Estruturados**: Use objetos como segundo parâmetro para logs estruturados:
   ```typescript
   logger.debug("Ação realizada", { userId: 123, action: "click" });
   ```

## 🎯 Resumo

- ✅ **Desenvolvimento**: Logs aparecem normalmente para debug
- ✅ **Produção**: Logs são silenciados automaticamente
- ✅ **Centralizado**: Todos os logs usam o mesmo sistema
- ✅ **Tipado**: TypeScript garante uso correto
- ✅ **Flexível**: Pode ser integrado com serviços de monitoramento
