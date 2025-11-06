# Sistema de Tratamento de Erros e Notificações

Este documento explica como usar o sistema completo de tratamento de erros, notificações e dashboard implementado no Torq Design System.

## 📋 Visão Geral

O sistema fornece três componentes principais:

1. **Sistema de Logging Condicional** (`logger`) - Logs apenas em desenvolvimento
2. **Sistema de Tratamento de Erros** (`errorHandler`) - Captura e categoriza erros
3. **Sistema de Notificações** (`useTorqNotifications`) - Notificações toast visuais
4. **Dashboard de Erros** (`TorqErrorDashboard`) - Interface visual para análise de erros

## 🚀 Uso Básico

### 1. Configuração na Aplicação

No seu `main.ts` ou componente raiz:

```vue
<template>
  <div id="app">
    <!-- Sua aplicação -->
    <RouterView />

    <!-- Container de notificações (uma vez na aplicação) -->
    <TorqNotificationContainer
      :notifications="notifications.notifications.value"
      position="top-right"
      @close="notifications.remove"
    />

    <!-- Dashboard de erros (opcional, pode ser toggle) -->
    <TorqErrorDashboard
      v-if="showDashboard"
      :visible="showDashboard"
      :auto-refresh="true"
      @close="showDashboard = false"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import {
  TorqNotificationContainer,
  TorqErrorDashboard,
  getGlobalNotifications,
} from '@torq/ds';

// Obter instância global de notificações
const notifications = getGlobalNotifications();
const showDashboard = ref(false);

// Atalho para abrir dashboard (ex: Ctrl+Shift+E)
document.addEventListener('keydown', (e) => {
  if (e.ctrlKey && e.shiftKey && e.key === 'E') {
    showDashboard.value = !showDashboard.value;
  }
});
</script>
```

### 2. Usando Error Handler em Componentes

```vue
<template>
  <div>
    <TorqBtn @click="handleAction">Executar Ação</TorqBtn>
  </div>
</template>

<script setup lang="ts">
import { useTorqErrorHandler } from '@torq/ds';

const errorHandler = useTorqErrorHandler({
  componentName: 'MeuComponente',
  showNotifications: true, // Notificações automáticas habilitadas
});

const handleAction = async () => {
  try {
    // Sua lógica aqui
    await fetchData();
  } catch (error) {
    // Tratamento automático com notificação
    errorHandler.handleNetworkError(error, 'https://api.example.com');
  }
};
</script>
```

### 3. Usando Notificações Manualmente

```vue
<script setup lang="ts">
import { useTorqNotifications } from '@torq/ds';

const notifications = useTorqNotifications({
  defaultDuration: 5000,
  position: 'top-right',
  maxNotifications: 5,
});

const showSuccess = () => {
  notifications.success('Operação realizada com sucesso!', 'Sucesso');
};

const showError = () => {
  notifications.error('Ocorreu um erro', 'Erro', 6000);
};
</script>
```

## 🎨 Características

### Notificações Automáticas

Quando `showNotifications: true` no `useTorqErrorHandler`:
- ✅ Erros de formatação → Notificação warning (5s)
- ✅ Erros de validação → Notificação warning (5s)
- ✅ Erros de componente → Notificação error (6s)
- ✅ Erros de rede → Notificação error (6s)
- ✅ Erros desconhecidos → Notificação error (6s)

### Dashboard de Erros

O dashboard fornece:
- 📊 **Estatísticas**: Contagem por categoria
- 🔍 **Filtros**: Por categoria e busca textual
- 📝 **Detalhes**: Contexto completo de cada erro
- 🔄 **Auto-refresh**: Atualização automática (configurável)
- 🧹 **Limpeza**: Opção para limpar todos os erros

### Posições de Notificação

- `top-right` (padrão)
- `top-left`
- `bottom-right`
- `bottom-left`
- `top-center`
- `bottom-center`

## 🔧 Configuração Avançada

### Configurar Logger para Produção

```typescript
import { logger } from '@torq/ds';

// Em produção, configurar handler customizado (ex: Sentry)
logger.configure({
  enabled: false, // Desabilitar logs no console
  productionHandler: (level, message, ...args) => {
    // Enviar para serviço de monitoramento
    if (level === 'error') {
      Sentry.captureException(new Error(message));
    }
  },
});
```

### Configurar Error Handler para Produção

```typescript
import { errorHandler } from '@torq/ds';

// Configurar handler de produção (ex: Sentry)
errorHandler.configure((handledError) => {
  Sentry.captureException(handledError.originalError, {
    tags: {
      category: handledError.category,
      source: handledError.context.source,
    },
    extra: handledError.context.metadata,
  });
});
```

## 📚 Exemplos Completos

Veja as stories no Storybook:
- `Composables/useTorqErrorHandler` - Uso do error handler
- `Components/TorqNotificationContainer` - Sistema de notificações
- `Components/TorqErrorDashboard` - Dashboard de erros
- `Examples/Error System Complete` - Exemplo completo integrado

## 🎯 Boas Práticas

1. **Sempre use error handler** para erros em componentes
2. **Configure notificações globais** uma vez na aplicação
3. **Use dashboard em desenvolvimento** para debug
4. **Configure handlers de produção** para monitoramento
5. **Desabilite notificações** em testes automatizados

## 🔍 Debugging

### Abrir Dashboard

```typescript
// Via código
showDashboard.value = true;

// Via teclado (exemplo)
document.addEventListener('keydown', (e) => {
  if (e.ctrlKey && e.shiftKey && e.key === 'E') {
    showDashboard.value = !showDashboard.value;
  }
});
```

### Ver Erros no Console

```typescript
import { errorHandler } from '@torq/ds';

// Ver todos os erros
console.log(errorHandler.getErrors());

// Limpar erros
errorHandler.clearErrors();
```

