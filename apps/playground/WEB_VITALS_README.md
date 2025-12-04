# 📊 Sistema de Web Vitals - Guia Completo

## 🎯 O que foi implementado?

Um sistema completo de monitoramento de performance web usando **Web Vitals**, que são métricas oficiais do Google para medir a experiência real do usuário.

---

## 🏗️ Arquitetura do Sistema

### 📁 Estrutura de Arquivos

```
apps/playground/src/
├── types/
│   └── web-vitals.ts          # Tipos TypeScript
├── utils/
│   └── web-vitals.ts          # Utilitário de captura
├── stores/
│   └── web-vitals.ts          # Store Pinia
├── components/
│   ├── WebVitalsStatsCards.vue      # Cards de estatísticas
│   └── WebVitalsRealTimeLog.vue     # Log em tempo real
└── pages/
    └── WebVitalsDashboardPage.vue   # Dashboard principal
```

---

## 🚀 Como Funciona?

### 1. **Captura Automática** (`utils/web-vitals.ts`)

O sistema captura automaticamente 6 métricas principais:

| Métrica | O que mede | Valor ideal |
|---------|-----------|-------------|
| **LCP** | Tempo até o maior elemento aparecer | ≤ 2.5s |
| **INP** | Tempo de resposta visual às interações | ≤ 200ms |
| **CLS** | Estabilidade visual (elementos se movendo) | ≤ 0.1 |
| **FCP** | Tempo até algo aparecer na tela | ≤ 1.8s |
| **TTFB** | Tempo de resposta do servidor | ≤ 800ms |

> **Importante:** FID (First Input Delay) foi descontinuado pelo Google. Use INP (Interaction to Next Paint) como métrica de interatividade.

### 2. **Armazenamento** (`stores/web-vitals.ts`)

- Salva métricas no **localStorage** do navegador
- Mantém histórico de até 500 métricas
- Permite filtrar, exportar e limpar dados

### 3. **Visualização** (`pages/WebVitalsDashboardPage.vue`)

Dashboard completo com:
- 📈 Cards coloridos para cada métrica
- 📊 Tabela com histórico detalhado
- 🔴 Log em tempo real
- 🎛️ Filtros por período, métrica e classificação
- 🔔 Alertas visuais para problemas

---

## 💡 Explicação Simples (Para Iniciantes)

### O que são Web Vitals?

Imagine que você está dirigindo um carro:

- **LCP** = Quanto tempo para o velocímetro aparecer? (você precisa ver as informações importantes)
- **FID** = Quanto tempo para o volante responder quando você gira? (interatividade)
- **INP** = Quanto tempo para o painel atualizar quando você acelera? (feedback visual)
- **CLS** = O painel fica se mexendo sozinho? (estabilidade)
- **FCP** = Quanto tempo para o painel ligar? (primeira impressão)
- **TTFB** = Quanto tempo para o motor responder ao comando? (servidor)

### Como o sistema funciona?

1. **Biblioteca web-vitals** (do Google)
   - É como um "cronômetro automático"
   - Detecta quando coisas importantes acontecem na página
   - Mede o tempo de cada evento

2. **Nosso código** (`utils/web-vitals.ts`)
   - Recebe as medições do cronômetro
   - Classifica se está bom (✅), regular (⚠️) ou ruim (❌)
   - Distribui para onde precisa ir:
     - 💾 Salva no navegador (localStorage)
     - 🔔 Mostra notificação se estiver ruim
     - 📝 Faz log no console
     - 🏪 Atualiza o store (armazém de dados)

3. **Store Pinia** (`stores/web-vitals.ts`)
   - É como um "armazém centralizado"
   - Guarda todas as métricas
   - Calcula estatísticas (média, mínimo, máximo)
   - Permite buscar métricas por filtros

4. **Componentes Vue** (`.vue`)
   - Pegam dados do store
   - Mostram de forma visual e bonita
   - Permitem interagir (filtrar, exportar, limpar)

---

## 🎨 Componentes do Dashboard

### 1. WebVitalsStatsCards.vue

**O que faz?** Mostra cards coloridos com resumo de cada métrica.

**Analogia:** São como "semáforos" que mostram se cada métrica está verde (bom), amarelo (regular) ou vermelho (ruim).

**Dados exibidos:**
- Valor médio da métrica
- Classificação visual (chip colorido)
- Distribuição percentual (quantos % bons/regulares/ruins)
- Número total de medições

### 2. WebVitalsRealTimeLog.vue

**O que faz?** Mostra um "feed ao vivo" das métricas sendo capturadas.

**Analogia:** É como um chat de mensagens, mas ao invés de conversas, mostra as métricas conforme acontecem.

**Funcionalidades:**
- Lista de métricas com timestamp preciso (milissegundos)
- Cores automáticas baseadas na classificação
- Auto-scroll (rola automaticamente para a última)
- Exportar logs como arquivo `.txt`
- Limpar histórico

### 3. WebVitalsDashboardPage.vue

**O que faz?** Página principal que junta tudo.

**Analogia:** É o "cockpit" do avião, onde você vê todos os instrumentos importantes.

**Seções:**
1. **Topo:** Cards de estatísticas
2. **Alerta:** Aviso se houver problemas
3. **Resumo:** 4 números grandes (total, % boas, ruins, tipos)
4. **Tabela:** Histórico completo com filtros
5. **Log:** Feed em tempo real (coluna lateral)
6. **Rodapé:** Explicação de cada métrica

---

## 🔧 Como Usar

### Acessar o Dashboard

1. Inicie o servidor: `pnpm dev`
2. Abra o navegador: `http://localhost:5173`
3. Clique em **"Web Vitals"** no menu de navegação
4. Ou acesse diretamente: `http://localhost:5173/web-vitals`

### Gerar Métricas

As métricas são capturadas **automaticamente** quando você:
- Navega entre páginas
- Clica em botões
- Rola a página
- Carrega imagens

**Dica:** Navegue pela aplicação normalmente e volte ao dashboard para ver as métricas.

### Filtrar Métricas

No dashboard, você pode filtrar por:
- **Período:** Última hora, 24h, semana, ou todos os tempos
- **Métrica:** LCP, FID, INP, CLS, FCP, TTFB ou todas
- **Classificação:** Bom, Regular, Ruim ou todas
- **URL:** Digite para buscar métricas de páginas específicas

### Exportar Dados

1. Clique em **"💾 Exportar"** no dashboard
2. Um arquivo JSON será baixado com todas as métricas
3. Você pode importar depois ou enviar para análise

### Limpar Métricas

1. Clique em **"🗑️ Limpar"**
2. Confirme a ação
3. Todas as métricas serão removidas do localStorage

---

## ⚙️ Configuração

### Personalizar o Sistema

Edite `src/main.ts`:

```typescript
initWebVitals({
  showNotifications: true,    // Mostrar notificações visuais?
  sendToBackend: false,       // Enviar para servidor?
  backendUrl: 'https://...',  // URL do backend (se habilitado)
  saveToLocalStorage: true,   // Salvar no navegador?
  maxStoredMetrics: 500,      // Máximo de métricas a guardar
  enableDebugLogs: true,      // Mostrar logs no console?
});
```

### Integrar com Backend

Para enviar métricas para um servidor:

1. Configure a URL do backend:
   ```typescript
   initWebVitals({
     sendToBackend: true,
     backendUrl: 'https://api.exemplo.com',
   });
   ```

2. As métricas serão enviadas via POST para:
   ```
   https://api.exemplo.com/api/web-vitals
   ```

3. Formato do payload:
   ```json
   {
     "name": "LCP",
     "value": 2340,
     "rating": "good",
     "url": "http://localhost:5173/dashboard",
     "timestamp": "2024-01-01T12:00:00.000Z",
     "userAgent": "Mozilla/5.0...",
     "viewportWidth": 1920,
     "viewportHeight": 1080
   }
   ```

---

## 🎓 Conceitos Importantes

### 1. Classificação das Métricas

Cada métrica tem 3 níveis:

- **✅ Bom (good):** Experiência excelente
- **⚠️ Regular (needs-improvement):** Aceitável, mas pode melhorar
- **❌ Ruim (poor):** Experiência ruim, precisa melhorar urgente

### 2. Thresholds (Limites)

São os valores que definem a classificação. Definidos pelo Google com base em pesquisas sobre experiência do usuário.

### 3. Delta

É a **diferença** entre a medição atual e a anterior. Negativo = melhorou, Positivo = piorou.

### 4. LocalStorage

É uma "gaveta" no navegador onde guardamos dados que persistem mesmo quando você fecha a aba.

### 5. Store (Pinia)

É um "armazém centralizado" onde guardamos dados que precisam ser compartilhados entre vários componentes.

---

## 🐛 Troubleshooting

### Não vejo métricas no dashboard

**Solução:** Navegue pela aplicação para gerar métricas. Depois volte ao dashboard.

### Métricas não estão sendo salvas

**Solução:** Verifique se o localStorage está habilitado no navegador e se há espaço disponível.

### Log em tempo real não atualiza

**Solução:** Verifique se `enableDebugLogs: true` no `main.ts` e se está em modo desenvolvimento.

### Notificações não aparecem

**Solução:** Verifique se:
1. `showNotifications: true` no `main.ts`
2. `TorqNotificationContainer` está no `App.vue`
3. Está em modo desenvolvimento (notificações desabilitadas em produção)

---

## 📚 Referências

- [Web Vitals (Google)](https://web.dev/vitals/)
- [web-vitals library](https://github.com/GoogleChrome/web-vitals)
- [Core Web Vitals](https://web.dev/articles/vitals)

---

## 🎉 Parabéns!

Você agora tem um sistema completo de monitoramento de performance! 🚀

Use-o para:
- ✅ Identificar páginas lentas
- ✅ Medir impacto de otimizações
- ✅ Garantir boa experiência do usuário
- ✅ Competir com os melhores sites do mundo

**Dica Final:** Métricas boas = Usuários felizes = Mais vendas/engajamento! 💰

