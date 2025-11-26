# 🎨 Guia Visual: Como Usar a Página de Logger

A página `/logger` é uma interface visual completa para testar e visualizar o sistema de logging em tempo real.

## 🚀 Como Acessar

1. **Inicie o projeto em desenvolvimento:**

   ```bash
   pnpm dev:playground
   ```

2. **Abra o navegador em:**
   ```
   http://localhost:5173/logger
   ```

## 📱 Interface da Página

A página está dividida em 4 seções principais:

### 1️⃣ **Seção de Configuração**

Aqui você pode configurar o comportamento do logger:

- **☑️ Habilitado**: Liga/desliga o logger
- **📊 Nível Mínimo**: Escolhe qual nível mínimo de log será exibido
  - `debug` - Mostra todos os logs (mais detalhado)
  - `info` - Mostra info, warn e error
  - `warn` - Mostra apenas warn e error
  - `error` - Mostra apenas erros
- **☑️ Handler de Produção Ativo**: Simula como o logger funcionaria em produção
- **🔘 Aplicar Configuração**: Aplica as mudanças

**Como testar:**

1. Mude o "Nível Mínimo" para `warn`
2. Clique em "Aplicar Configuração"
3. Clique nos botões de teste (Debug, Info, Warn, Error)
4. Observe que apenas logs de `warn` e `error` aparecem

### 2️⃣ **Seção de Testar Logs**

Botões para gerar logs de teste:

- **🐛 Debug**: Gera um log de debug com dados aninhados
- **ℹ️ Info**: Gera um log de informação
- **⚠️ Warn**: Gera um log de aviso
- **❌ Error**: Gera um log de erro com stack trace
- **🗑️ Limpar Logs**: Remove todos os logs capturados

**Como testar:**

1. Clique em cada botão (Debug, Info, Warn, Error)
2. Veja os logs aparecerem na seção "Logs Capturados"
3. Cada log terá uma cor diferente baseada no nível

### 3️⃣ **Seção de Filtros e Busca**

- **🏷️ Chips de Filtro**: Filtra logs por nível
  - "Todos" - Mostra todos os logs
  - "debug (X)" - Mostra apenas logs de debug
  - "info (X)" - Mostra apenas logs de info
  - "warn (X)" - Mostra apenas logs de warn
  - "error (X)" - Mostra apenas logs de error
- **🔍 Campo de Busca**: Busca logs por texto (procura na mensagem, stack trace e argumentos)
- **📊 Contador**: Mostra quantos logs foram capturados no total

**Como testar:**

1. Gere alguns logs clicando nos botões
2. Clique no chip "error" para ver apenas erros
3. Digite "debug" no campo de busca para encontrar logs com essa palavra

### 4️⃣ **Seção de Logs Capturados**

Lista visual de todos os logs capturados:

**Cada log mostra:**

- **Ícone**: Representa o nível (🐛 debug, ℹ️ info, ⚠️ warn, ❌ error)
- **Chip de Nível**: Badge colorido com o nível (DEBUG, INFO, WARN, ERROR)
- **Mensagem**: Texto do log (truncado se muito longo)
- **Tempo Relativo**: "2s atrás", "5min atrás", etc.
- **Seta**: Clique para expandir e ver detalhes

**Ao clicar em um log (expandir), você vê:**

- **Timestamp Completo**: Data e hora exata com milissegundos
- **Mensagem Completa**: Texto completo do log
- **Argumentos**: Todos os argumentos passados para o log, formatados em JSON
- **Stack Trace**: Se for um erro, mostra o stack trace completo
- **Detalhes do Erro**: Nome, mensagem e stack do erro (se aplicável)

**Como testar:**

1. Clique no botão "Error" para gerar um log de erro
2. Clique no log que apareceu para expandir
3. Veja todos os detalhes: timestamp, mensagem, argumentos, stack trace

## 🎯 Exemplos Práticos

### Exemplo 1: Ver Logs de Navegação

1. Abra a página `/logger`
2. Em outra aba, navegue para outras páginas (ex: `/notifications`, `/components/datatable`)
3. Volte para a aba `/logger`
4. Você verá logs de navegação aparecendo automaticamente!

**Por quê?** A página intercepta todos os logs do console, incluindo os logs de navegação do router.

### Exemplo 2: Testar Diferentes Níveis

1. Na seção "Configuração", mude o "Nível Mínimo" para `error`
2. Clique em "Aplicar Configuração"
3. Clique nos botões Debug, Info, Warn, Error
4. Observe que apenas o log de Error aparece na lista

**Por quê?** O logger filtra logs baseado no nível mínimo configurado.

### Exemplo 3: Buscar Logs Específicos

1. Gere vários logs clicando nos botões
2. No campo de busca, digite "Mensagem"
3. Apenas logs que contêm "Mensagem" aparecerão

**Por quê?** A busca procura no texto da mensagem, stack trace e argumentos.

### Exemplo 4: Ver Detalhes de um Erro

1. Clique no botão "Error"
2. Um log vermelho aparecerá na lista
3. Clique no log para expandir
4. Veja:
   - Timestamp exato
   - Mensagem completa
   - Stack trace formatado
   - Detalhes do erro (nome, mensagem, stack)

**Por quê?** Erros têm informações extras que são úteis para debug.

## 🔍 O Que a Página Captura

A página `/logger` intercepta **TODOS** os logs do console, incluindo:

- ✅ Logs do logger (`logger.debug()`, `logger.info()`, etc.)
- ✅ Logs de navegação do router
- ✅ Logs de componentes Vue
- ✅ Logs de MSW (Mock Service Worker)
- ✅ Qualquer outro log que use `console.debug/info/warn/error`

**Importante:** A página só captura logs enquanto você está nela. Se você navegar para outra página e voltar, os logs anteriores não estarão mais lá (a menos que você tenha exportado).

## 📤 Exportar Logs

1. Clique no botão "Exportar" (ícone de download) no canto superior direito
2. Um arquivo JSON será baixado com todos os logs capturados
3. O arquivo contém:
   - Todos os logs com timestamps
   - Argumentos completos
   - Stack traces
   - Metadados

**Use caso:** Exportar logs para análise posterior ou compartilhar com a equipe.

## 🎨 Cores e Visual

Cada nível de log tem uma cor diferente:

- **Debug**: Cinza claro (menos importante)
- **Info**: Azul (informações gerais)
- **Warn**: Amarelo/Laranja (avisos)
- **Error**: Vermelho (erros críticos)

Isso facilita identificar rapidamente a importância de cada log.

## 💡 Dicas

1. **Mantenha a página aberta**: Para capturar logs de outras páginas, deixe a aba `/logger` aberta enquanto navega

2. **Use filtros**: Se houver muitos logs, use os chips de filtro para focar em um tipo específico

3. **Busque por palavras-chave**: Use a busca para encontrar logs específicos rapidamente

4. **Expanda logs importantes**: Clique nos logs para ver todos os detalhes, especialmente erros

5. **Limpe quando necessário**: Use "Limpar Logs" para começar uma nova sessão de testes

## 🐛 Troubleshooting

### Nenhum log aparece

**Verifique:**

1. O projeto está rodando em modo desenvolvimento? (`pnpm dev:playground`)
2. Você clicou nos botões de teste?
3. O logger está habilitado na configuração?

### Logs não aparecem ao navegar

**Isso é normal!** A página só captura logs enquanto está aberta. Para ver logs de navegação:

1. Abra a página `/logger`
2. Em outra aba, navegue para outras páginas
3. Volte para `/logger` e veja os logs aparecerem

### Logs aparecem no console mas não na página

**Verifique:**

1. Os logs estão usando `console.debug/info/warn/error`?
2. A página está realmente interceptando? (veja se logs de teste aparecem)

## 🎓 Entendendo o Sistema

A página `/logger` demonstra como o sistema de logging funciona:

1. **Em Desenvolvimento**: Logs aparecem no console E na página
2. **Em Produção**: Logs são silenciados (não aparecem no console)
3. **Centralizado**: Todos os logs passam pelo mesmo sistema
4. **Estruturado**: Logs podem ter argumentos, erros, stack traces

Isso garante que:

- ✅ Em desenvolvimento, você tem todas as informações para debug
- ✅ Em produção, não há vazamento de informações
- ✅ Logs podem ser integrados com serviços de monitoramento

## 📚 Próximos Passos

Depois de testar na página `/logger`:

1. **Teste em outras páginas**: Navegue pela aplicação e veja os logs no console
2. **Teste em produção**: Faça um build de produção e verifique que logs não aparecem
3. **Integre com monitoramento**: Configure `productionHandler` para enviar logs para Sentry, DataDog, etc.
