<script setup lang="ts">
import {
  TorqBtn,
  TorqInput,
  TorqAlert,
  TorqCard,
  TorqHeader,
  TorqSection,
  TorqBadge,
  TorqAvatar,
  useDarkMode,
} from "@torq/ds";
import { ref } from "vue";

const { isDark, toggle } = useDarkMode();
const inputValue = ref("");
</script>

<template>
  <div class="min-h-screen bg-bg transition-colors duration-300">
    <!-- Header com toggle de tema -->
    <TorqHeader
      title="Torq Design System"
      subtitle="Sistema de design profissional e escalável"
      class="animate-fade-in"
      @toggle-theme="toggle"
    >
      <template #toggle-icon>
        <svg
          v-if="!isDark"
          class="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
          />
        </svg>
        <svg
          v-else
          class="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
          />
        </svg>
      </template>
    </TorqHeader>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <!-- Hero Section -->
      <div class="text-center mb-12 lg:mb-16 animate-slide-up">
        <h1 class="ds-text-display text-fg font-bold mb-4 bg-clip-text animate-gradient">
          Biblioteca de Componentes
        </h1>
        <p class="ds-text-h5 text-fg-secondary max-w-3xl mx-auto mb-8 animate-fade-in-delay">
          Construa configuradores de produtos sofisticados com nossa coleção
          completa de componentes reutilizáveis e escaláveis
        </p>
        <div class="flex flex-wrap justify-center gap-3 lg:gap-4 animate-fade-in-delay-2">
          <TorqBtn 
            variant="primary" 
            size="lg" 
            class="shadow-xl hover:shadow-2xl font-bold"
          >
            🚀 Começar Agora
          </TorqBtn>
          <TorqBtn 
            variant="secondary" 
            size="lg" 
            class="shadow-lg hover:shadow-xl"
          >
            📚 Ver Exemplos
          </TorqBtn>
        </div>
      </div>

      <!-- Features Section -->
      <TorqSection
        title="Tudo que Você Precisa Para Construir Configuradores"
        description="Recursos poderosos projetados para empresas que precisam de soluções flexíveis"
      >
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mb-12">
          <TorqCard
            title="Construtor Visual de Esquemas"
            subtitle="Interface intuitiva"
            padding="lg"
            class="hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
          >
            <p class="ds-text-body-sm text-fg-secondary mb-4">
              Crie configurações complexas de produtos com nossa interface
              intuitiva de arrastar e soltar. Não é necessária programação.
            </p>
            <TorqBadge variant="success">Sem código</TorqBadge>
          </TorqCard>

          <TorqCard
            title="Geração Dinâmica de Formulários"
            subtitle="Formulários responsivos"
            padding="lg"
            class="hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
          >
            <p class="ds-text-body-sm text-fg-secondary mb-4">
              Gere automaticamente formulários responsivos baseados em seus
              esquemas de produtos com validação em tempo real.
            </p>
            <TorqBadge variant="info">Tempo real</TorqBadge>
          </TorqCard>

          <TorqCard
            title="Lógica Condicional"
            subtitle="Configuradores inteligentes"
            padding="lg"
            class="hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
          >
            <p class="ds-text-body-sm text-fg-secondary mb-4">
              Construa configuradores inteligentes com campos condicionais que
              se adaptam baseados nas seleções do usuário.
            </p>
            <TorqBadge variant="warning">Avançado</TorqBadge>
          </TorqCard>

          <TorqCard
            title="Visualização em Tempo Real"
            subtitle="Preview instantâneo"
            padding="lg"
            class="hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
          >
            <p class="ds-text-body-sm text-fg-secondary mb-4">
              Veja seu configurador em ação com modo de visualização ao vivo e
              atualizações instantâneas de configuração.
            </p>
            <TorqBadge variant="primary">Live Preview</TorqBadge>
          </TorqCard>

          <TorqCard
            title="Segurança Empresarial"
            subtitle="Proteção de dados"
            padding="lg"
            class="hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
          >
            <p class="ds-text-body-sm text-fg-secondary mb-4">
              Segurança de nível bancário com criptografia SSL, backups
              regulares e certificações de conformidade.
            </p>
            <TorqBadge variant="success">SSL</TorqBadge>
          </TorqCard>

          <TorqCard
            title="Colaboração em Equipe"
            subtitle="Trabalho conjunto"
            padding="lg"
            class="hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
          >
            <p class="ds-text-body-sm text-fg-secondary mb-4">
              Trabalhe junto com sua equipe para construir e gerenciar
              configuradores com permissões baseadas em funções.
            </p>
            <TorqBadge variant="info">Multi-usuário</TorqBadge>
          </TorqCard>
        </div>
      </TorqSection>

      <!-- Components Showcase -->
      <TorqSection
        title="Componentes Disponíveis"
        description="Explore nossa biblioteca completa de componentes"
      >
        <!-- Buttons -->
        <TorqCard
          title="Botões"
          subtitle="Componentes de ação com múltiplas variantes"
          padding="lg"
          class="mb-8 hover:shadow-lg transition-all duration-300"
        >
          <div class="space-y-6">
            <div>
              <h4 class="ds-text-body text-fg font-semibold mb-3">Variantes</h4>
              <div class="flex flex-wrap gap-3">
                <TorqBtn variant="primary" class="shadow-lg hover:shadow-xl">Primário</TorqBtn>
                <TorqBtn variant="secondary" class="shadow-md hover:shadow-lg">Secundário</TorqBtn>
                <TorqBtn variant="ghost">Ghost</TorqBtn>
                <TorqBtn variant="success" class="shadow-lg hover:shadow-xl">Sucesso</TorqBtn>
                <TorqBtn variant="warning" class="shadow-lg hover:shadow-xl">Aviso</TorqBtn>
                <TorqBtn variant="danger" class="shadow-lg hover:shadow-xl">Perigo</TorqBtn>
                <TorqBtn variant="info" class="shadow-lg hover:shadow-xl">Info</TorqBtn>
              </div>
            </div>

            <div>
              <h4 class="ds-text-body text-fg font-semibold mb-3">Tamanhos</h4>
              <div class="flex flex-wrap items-center gap-3">
                <TorqBtn size="sm" variant="primary" class="shadow-md hover:shadow-lg">Pequeno</TorqBtn>
                <TorqBtn size="md" variant="primary" class="shadow-lg hover:shadow-xl">Médio</TorqBtn>
                <TorqBtn size="lg" variant="primary" class="shadow-xl hover:shadow-2xl">Grande</TorqBtn>
              </div>
            </div>

            <div>
              <h4 class="ds-text-body text-fg font-semibold mb-3">Estados</h4>
              <div class="flex flex-wrap gap-3">
                <TorqBtn variant="primary" class="shadow-lg hover:shadow-xl">Normal</TorqBtn>
                <TorqBtn variant="primary" :loading="true" class="shadow-lg">Carregando</TorqBtn>
                <TorqBtn variant="primary" :disabled="true">
                  Desabilitado
                </TorqBtn>
              </div>
            </div>
          </div>
        </TorqCard>

        <!-- Inputs and Forms -->
        <TorqCard
          title="Campos de Entrada"
          subtitle="Inputs para formulários com validação"
          padding="lg"
          class="mb-8 hover:shadow-lg transition-all duration-300"
        >
          <div class="grid md:grid-cols-2 gap-6">
            <div class="space-y-4">
              <div>
                <label class="block ds-text-body-sm text-fg font-medium mb-2">
                  Campo Normal
                </label>
                <TorqInput v-model="inputValue" placeholder="Digite algo..." />
              </div>
              <div>
                <label class="block ds-text-body-sm text-fg font-medium mb-2">
                  Campo com Erro
                </label>
                <TorqInput placeholder="Campo inválido" :error="true" />
              </div>
            </div>
            <div class="space-y-4">
              <div>
                <label class="block ds-text-body-sm text-fg font-medium mb-2">
                  Campo Desabilitado
                </label>
                <TorqInput placeholder="Campo desabilitado" :disabled="true" />
              </div>
              <div>
                <label class="block ds-text-body-sm text-fg font-medium mb-2">
                  Tamanho Pequeno
                </label>
                <TorqInput placeholder="Input pequeno" size="sm" />
              </div>
            </div>
          </div>
        </TorqCard>

        <!-- Badges and Avatars -->
        <div class="grid md:grid-cols-2 gap-4 lg:gap-6 mb-8">
          <TorqCard
            title="Badges"
            subtitle="Tags e rótulos para status"
            padding="lg"
            class="hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
          >
            <div class="space-y-3">
              <div>
                <p class="ds-text-body-sm text-fg-secondary mb-2">
                  Variantes disponíveis:
                </p>
                <div class="flex flex-wrap gap-2">
                  <TorqBadge variant="default">Default</TorqBadge>
                  <TorqBadge variant="primary">Primary</TorqBadge>
                  <TorqBadge variant="success">Success</TorqBadge>
                  <TorqBadge variant="warning">Warning</TorqBadge>
                  <TorqBadge variant="error">Error</TorqBadge>
                  <TorqBadge variant="info">Info</TorqBadge>
                </div>
              </div>
              <div>
                <p class="ds-text-body-sm text-fg-secondary mb-2">Tamanhos:</p>
                <div class="flex flex-wrap items-center gap-2">
                  <TorqBadge size="sm" variant="primary">Pequeno</TorqBadge>
                  <TorqBadge size="md" variant="primary">Médio</TorqBadge>
                  <TorqBadge size="lg" variant="primary">Grande</TorqBadge>
                </div>
              </div>
            </div>
          </TorqCard>

          <TorqCard
            title="Avatares"
            subtitle="Fotos de perfil e identificação"
            padding="lg"
            class="hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
          >
            <div class="space-y-4">
              <div>
                <p class="ds-text-body-sm text-fg-secondary mb-2">
                  Tamanhos disponíveis:
                </p>
                <div class="flex items-center gap-3">
                  <TorqAvatar initials="AS" size="sm" />
                  <TorqAvatar initials="JD" size="md" />
                  <TorqAvatar initials="MK" size="lg" />
                  <TorqAvatar initials="LP" size="xl" />
                </div>
              </div>
              <div>
                <p class="ds-text-body-sm text-fg-secondary mb-2">
                  Exemplo de uso:
                </p>
                <div class="flex items-center gap-3">
                  <TorqAvatar initials="TC" size="md" />
                  <div>
                    <div class="ds-text-body-sm text-fg font-semibold">
                      Tech Company
                    </div>
                    <div class="ds-text-caption text-fg-tertiary">
                      Usuário ativo
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TorqCard>
        </div>

        <!-- Alerts -->
        <TorqCard
          title="Alertas"
          subtitle="Notificações e mensagens para usuários"
          padding="lg"
          class="hover:shadow-lg transition-all duration-300"
        >
          <div class="space-y-4">
            <TorqAlert variant="info" :closable="true">
              <strong>Informação:</strong> Este é um alerta informativo com
              opção de fechar.
            </TorqAlert>

            <TorqAlert variant="success">
              <strong>Sucesso:</strong> Operação realizada com sucesso!
            </TorqAlert>

            <TorqAlert variant="warning">
              <strong>Atenção:</strong> Verifique os dados antes de continuar.
            </TorqAlert>

            <TorqAlert variant="error">
              <strong>Erro:</strong> Algo deu errado. Tente novamente.
            </TorqAlert>
          </div>
        </TorqCard>
      </TorqSection>

      <!-- Testimonials -->
      <TorqSection
        title="Confiado por Líderes da Indústria"
        description="Veja como empresas estão transformando seu processo de vendas"
      >
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          <TorqCard padding="lg" class="hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
            <div class="space-y-4">
              <p class="ds-text-body text-fg-secondary italic">
                "Esta plataforma de configurador transformou como lidamos com
                pedidos personalizados. Tempo de configuração reduzido de
                semanas para horas."
              </p>
              <div class="flex items-center gap-3">
                <TorqAvatar initials="AS" size="md" />
                <div>
                  <div class="ds-text-body text-fg font-semibold">
                    Ana Silva
                  </div>
                  <div class="ds-text-body-sm text-fg-secondary">
                    Gerente de Produto
                  </div>
                  <div class="ds-text-caption text-fg-tertiary">
                    TechFlow Indústrias
                  </div>
                </div>
              </div>
            </div>
          </TorqCard>

          <TorqCard padding="lg" class="hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
            <div class="space-y-4">
              <p class="ds-text-body text-fg-secondary italic">
                "Interface intuitiva que nossa equipe de vendas e clientes
                adoraram. Reduziu drasticamente o tempo de cotação."
              </p>
              <div class="flex items-center gap-3">
                <TorqAvatar initials="JD" size="md" />
                <div>
                  <div class="ds-text-body text-fg font-semibold">
                    João Dias
                  </div>
                  <div class="ds-text-body-sm text-fg-secondary">
                    Diretor de Vendas
                  </div>
                  <div class="ds-text-caption text-fg-tertiary">
                    Máquinas Silva
                  </div>
                </div>
              </div>
            </div>
          </TorqCard>

          <TorqCard padding="lg" class="hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
            <div class="space-y-4">
              <p class="ds-text-body text-fg-secondary italic">
                "Ferramenta poderosa e flexível. Conseguimos criar configurações
                complexas sem precisar de desenvolvedores."
              </p>
              <div class="flex items-center gap-3">
                <TorqAvatar initials="MK" size="md" />
                <div>
                  <div class="ds-text-body text-fg font-semibold">
                    Maria Costa
                  </div>
                  <div class="ds-text-body-sm text-fg-secondary">CTO</div>
                  <div class="ds-text-caption text-fg-tertiary">
                    AutoParts Tech
                  </div>
                </div>
              </div>
            </div>
          </TorqCard>
        </div>
      </TorqSection>
    </main>
  </div>
</template>

<style scoped>
/* Animações modernas */
@keyframes fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slide-up {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes gradient {
  0%, 100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}

.animate-fade-in {
  animation: fade-in 0.6s ease-out;
}

.animate-slide-up {
  animation: slide-up 0.8s ease-out;
}

.animate-fade-in-delay {
  animation: fade-in 0.8s ease-out 0.2s both;
}

.animate-fade-in-delay-2 {
  animation: fade-in 0.8s ease-out 0.4s both;
}

.animate-gradient {
  background: linear-gradient(
    90deg,
    var(--color-fg),
    var(--color-primary),
    var(--color-fg)
  );
  background-size: 200% 200%;
  -webkit-background-clip: text;
  background-clip: text;
  animation: gradient 8s ease infinite;
}

/* Efeito de elevação suave para cards */
.group:hover {
  z-index: 10;
}

/* Smooth scrolling */
html {
  scroll-behavior: smooth;
}

/* Transições suaves para botões */
:deep(.torq-btn) {
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

:deep(.torq-btn:active) {
  transform: scale(0.95);
}

/* Melhorias visuais para badges com animação */
:deep(.torq-badge) {
  transition: all 0.2s ease;
}

:deep(.torq-badge:hover) {
  transform: scale(1.05);
}

/* Responsividade melhorada */
@media (max-width: 640px) {
  .ds-text-display {
    font-size: 2.5rem;
  }
}
</style>
