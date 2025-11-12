FROM node:22-bookworm

# Instalar ferramentas necessárias para desenvolvimento
RUN apt-get update && apt-get install -y \
    git \
    curl \
    vim \
    bash \
    sudo \
    ca-certificates \
    gnupg \
    lsb-release \
    procps \
    net-tools \
    lsof \
    && rm -rf /var/lib/apt/lists/*

# Configurar pnpm
RUN corepack enable && corepack prepare pnpm@10.20.0 --activate

# Configurar variáveis de ambiente
ENV PNPM_HOME=/root/.local/share/pnpm
ENV PATH="$PNPM_HOME:$PATH"
ENV NODE_ENV=development

# Configurar git (para commits dentro do container)
RUN git config --global --add safe.directory /workspace || true
RUN git config --global init.defaultBranch main || true

# Criar diretório de trabalho
WORKDIR /workspace

# Comando padrão - manter o container rodando
# O Dev Container vai substituir isso quando necessário
# O overrideCommand: false no devcontainer.json garante que isso seja usado
CMD ["sleep", "infinity"]

