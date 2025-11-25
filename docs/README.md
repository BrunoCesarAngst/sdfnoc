# 📚 Documentação Técnica

Esta pasta contém documentação técnica detalhada e guias específicos para o projeto Torq Design System.

## 📋 Documentos Disponíveis

### 🔧 Configuração e Infraestrutura

- **[Hot Reload](./HOT_RELOAD.md)** - Guia completo sobre Hot Module Replacement (HMR) e troubleshooting
- **[Configuração GitLab](./CONFIGURACAO_GITLAB.md)** - Configuração completa de CI/CD no GitLab
- **[Variáveis de Ambiente](../VARIAVEIS_AMBIENTE.md)** - Documentação de variáveis de ambiente (localizado na raiz)

### 🐛 Troubleshooting

- **[Solução: Erro 504](./SOLUCAO_ERRO_504.md)** - Solução para erro 504 (Outdated Request) no Vite
- **[Troubleshooting: Erro TDZ](./TROUBLESHOOTING-ERRO-TDZ-BLUE.md)** - Solução completa para erro "Cannot access 'blue' before initialization"

### 🔄 Refatorações e Melhorias

- **[Refatoração: Filtros do Turbo](./REFATORACAO_FILTROS_TURBO.md)** - Centralização dos filtros do Turbo
- **[Refatoração: Script de Dev](./REFATORACAO_SCRIPT_DEV.md)** - Unificação do script de desenvolvimento

## 🗂️ Estrutura de Documentação

```
torqvueapp/
├── README.md                    # Visão geral (ponto de entrada)
├── DESENVOLVIMENTO.md           # Guia de desenvolvimento
├── ESTRUTURA_PROJETO.md         # Arquitetura do projeto
├── VERSIONAMENTO.md             # Guia de versionamento
├── CHANGELOG.md                 # Histórico de mudanças
├── VARIAVEIS_AMBIENTE.md        # Variáveis de ambiente
├── docs/                        # ← Você está aqui
│   ├── README.md                # Este arquivo
│   ├── HOT_RELOAD.md            # Hot Reload completo
│   ├── CONFIGURACAO_GITLAB.md   # CI/CD
│   └── ...                      # Outros documentos técnicos
└── scripts/
    └── README.md                # Scripts de desenvolvimento
```

## 🎯 Quando Usar Esta Documentação

- **Desenvolvimento diário**: Consulte [DESENVOLVIMENTO.md](../DESENVOLVIMENTO.md)
- **Problemas com hot reload**: Consulte [HOT_RELOAD.md](./HOT_RELOAD.md)
- **Configurar CI/CD**: Consulte [CONFIGURACAO_GITLAB.md](./CONFIGURACAO_GITLAB.md)
- **Resolver erros específicos**: Consulte os documentos de troubleshooting
- **Entender refatorações**: Consulte os documentos de refatoração

## 📝 Adicionando Nova Documentação

Ao adicionar nova documentação técnica:

1. **Documentos gerais**: Coloque na raiz (ex: `DESENVOLVIMENTO.md`)
2. **Documentos técnicos específicos**: Coloque em `docs/` (ex: `docs/TROUBLESHOOTING-X.md`)
3. **Atualize este README**: Adicione o novo documento na lista apropriada
4. **Atualize links**: Adicione referências no README.md principal e DESENVOLVIMENTO.md

## 🔗 Links Rápidos

- [Início](../README.md)
- [Guia de Desenvolvimento](../DESENVOLVIMENTO.md)
- [Estrutura do Projeto](../ESTRUTURA_PROJETO.md)
- [Hot Reload](./HOT_RELOAD.md)
- [Configuração GitLab](./CONFIGURACAO_GITLAB.md)
