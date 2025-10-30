<script setup lang="ts">
import {
  TorqBtn,
  TorqInput,
  TorqTextField,
  TorqAlert,
  TorqCard,
  TorqHeader,
  TorqBadge,
  TorqSection,
  useDarkMode,
} from "@torq/ds";
import { ref } from "vue";

const { toggle } = useDarkMode();
const currentComponent = ref<'overview' | 'components' | 'tokens' | 'examples'>('overview');
const selectedComponent = ref<'button' | 'input' | 'textfield' | 'card' | 'alert' | 'badge' | ''>('');

const name = ref("");
const email = ref("");
const cpf = ref("");
const phone = ref("");
const showSuccess = ref(false);
const showError = ref(false);

function handleSubmit() {
  if (!name.value || !email.value) {
    showError.value = true;
    setTimeout(() => (showError.value = false), 3000);
    return;
  }
  showSuccess.value = true;
  setTimeout(() => {
    showSuccess.value = false;
    name.value = "";
    email.value = "";
  }, 3000);
}

function handleClear() {
  name.value = "";
  email.value = "";
  cpf.value = "";
  phone.value = "";
}
</script>

<template>
  <div class="min-h-screen bg-bg">
    <TorqHeader
      title="Torq Design System"
      subtitle="Construa interfaces bonitas e acessíveis com componentes prontos para produção"
      @toggle-theme="toggle"
    />

    <TorqSection>
      <!-- Hero Section -->
      <div v-if="currentComponent === 'overview'" class="mb-16">
        <div class="text-center mb-16">
          <h1 class="text-5xl font-bold text-fg mb-4">Design System</h1>
          <p class="text-xl text-fg-secondary max-w-2xl mx-auto mb-8">
            Um sistema de design completo com componentes prontos para produção,
            construído com Vue 3 e padrões web modernos.
          </p>
          <div class="flex gap-4 justify-center">
            <TorqBtn variant="primary" size="lg" @click="currentComponent = 'components'">
              Ver Componentes
            </TorqBtn>
            <TorqBtn variant="secondary" size="lg" @click="currentComponent = 'examples'">
              Ver Exemplos
            </TorqBtn>
          </div>
        </div>

        <!-- Feature Grid -->
        <div class="grid md:grid-cols-3 gap-6 mb-16">
          <TorqCard padding="lg">
            <h3 class="text-lg font-semibold text-fg mb-2">Pronto para Produção</h3>
            <p class="text-fg-secondary text-sm">
              Construído com acessibilidade em mente, seguindo os padrões WCAG 2.1 AA.
            </p>
          </TorqCard>

          <TorqCard padding="lg">
            <h3 class="text-lg font-semibold text-fg mb-2">Totalmente Customizável</h3>
            <p class="text-fg-secondary text-sm">
              Alimentado por variáveis CSS e Tailwind CSS para controle total.
            </p>
          </TorqCard>

          <TorqCard padding="lg">
            <h3 class="text-lg font-semibold text-fg mb-2">Type Safe</h3>
            <p class="text-fg-secondary text-sm">
              Suporte completo a TypeScript com definições de tipos abrangentes.
            </p>
          </TorqCard>
        </div>

        <!-- Quick Stats -->
        <TorqCard padding="lg" class="mb-16">
          <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div class="text-3xl font-bold text-primary mb-2">7+</div>
              <div class="text-sm text-fg-secondary">Componentes</div>
            </div>
            <div>
              <div class="text-3xl font-bold text-primary mb-2">100%</div>
              <div class="text-sm text-fg-secondary">Acessível</div>
            </div>
            <div>
              <div class="text-3xl font-bold text-primary mb-2">WCAG AA</div>
              <div class="text-sm text-fg-secondary">Compatível</div>
            </div>
            <div>
              <div class="text-3xl font-bold text-primary mb-2">Vue 3</div>
              <div class="text-sm text-fg-secondary">Stack Moderna</div>
            </div>
          </div>
        </TorqCard>

        <!-- Component Showcase -->
        <div class="mb-16">
          <h2 class="text-2xl font-bold text-fg mb-6">Componentes</h2>
          <div class="grid md:grid-cols-2 gap-6">
            <TorqCard padding="lg" class="cursor-pointer hover:shadow-lg transition-shadow" @click="currentComponent = 'components'; selectedComponent = 'button'">
              <div class="flex items-start justify-between mb-4">
                <h3 class="text-lg font-semibold text-fg">Botão</h3>
                <TorqBadge variant="primary">Disponível</TorqBadge>
              </div>
              <p class="text-fg-secondary text-sm mb-4">
                Componente de botão versátil com 7 variantes, estados de carregamento e suporte completo à acessibilidade.
              </p>
              <div class="flex gap-2">
                <TorqBtn size="sm" variant="primary">Primary</TorqBtn>
                <TorqBtn size="sm" variant="secondary">Secondary</TorqBtn>
                <TorqBtn size="sm" variant="ghost">Ghost</TorqBtn>
              </div>
            </TorqCard>

            <TorqCard padding="lg" class="cursor-pointer hover:shadow-lg transition-shadow" @click="currentComponent = 'components'; selectedComponent = 'input'">
              <div class="flex items-start justify-between mb-4">
                <h3 class="text-lg font-semibold text-fg">Input</h3>
                <TorqBadge variant="primary">Disponível</TorqBadge>
              </div>
              <p class="text-fg-secondary text-sm mb-4">
                Input de formulário com validação, estados de erro e recursos de acessibilidade integrados.
              </p>
              <TorqInput label="Email" placeholder="exemplo@email.com" type="email" :clearable="true" />
            </TorqCard>

            <TorqCard padding="lg" class="cursor-pointer hover:shadow-lg transition-shadow" @click="currentComponent = 'components'; selectedComponent = 'card'">
              <div class="flex items-start justify-between mb-4">
                <h3 class="text-lg font-semibold text-fg">Card</h3>
                <TorqBadge variant="primary">Disponível</TorqBadge>
              </div>
              <p class="text-fg-secondary text-sm mb-4">
                Componente de container flexível com padding configurável e estrutura semântica.
              </p>
              <div class="p-4 bg-bg-tertiary rounded-lg border border-border">
                <p class="text-sm text-fg-secondary">Pré-visualização do conteúdo do card</p>
              </div>
            </TorqCard>

            <TorqCard padding="lg" class="cursor-pointer hover:shadow-lg transition-shadow" @click="currentComponent = 'components'; selectedComponent = 'alert'">
              <div class="flex items-start justify-between mb-4">
                <h3 class="text-lg font-semibold text-fg">Alert</h3>
                <TorqBadge variant="primary">Disponível</TorqBadge>
              </div>
              <p class="text-fg-secondary text-sm mb-4">
                Mensagens de feedback contextual com múltiplas variantes e opção de descartar.
              </p>
              <TorqAlert variant="info">Mensagem de alerta de pré-visualização</TorqAlert>
            </TorqCard>
          </div>
        </div>
      </div>

      <!-- Components Detail -->
      <div v-else-if="currentComponent === 'components'" class="mb-16">
        <!-- Navigation -->
          <TorqCard padding="md" class="mb-8">
          <div class="flex gap-2 flex-wrap">
            <TorqBtn variant="secondary" size="sm" @click="currentComponent = 'overview'">
              ← Voltar
            </TorqBtn>
            <TorqBtn
              :variant="selectedComponent === 'button' ? 'primary' : 'secondary'"
              size="sm"
              @click="selectedComponent = 'button'"
            >
              Botão
            </TorqBtn>
            <TorqBtn
              :variant="selectedComponent === 'input' ? 'primary' : 'secondary'"
              size="sm"
              @click="selectedComponent = 'input'"
            >
              Input
            </TorqBtn>
            <TorqBtn
              :variant="selectedComponent === 'textfield' ? 'primary' : 'secondary'"
              size="sm"
              @click="selectedComponent = 'textfield'"
            >
              TextField
            </TorqBtn>
            <TorqBtn
              :variant="selectedComponent === 'card' ? 'primary' : 'secondary'"
              size="sm"
              @click="selectedComponent = 'card'"
            >
              Card
            </TorqBtn>
            <TorqBtn
              :variant="selectedComponent === 'alert' ? 'primary' : 'secondary'"
              size="sm"
              @click="selectedComponent = 'alert'"
            >
              Alert
            </TorqBtn>
            <TorqBtn
              :variant="selectedComponent === 'badge' ? 'primary' : 'secondary'"
              size="sm"
              @click="selectedComponent = 'badge'"
            >
              Badge
            </TorqBtn>
          </div>
        </TorqCard>

          <!-- Button Detail -->
        <div v-if="selectedComponent === 'button'">
          <TorqCard title="Componente Botão" subtitle="Botão interativo com múltiplas variantes" padding="lg" class="mb-8">
            <div class="space-y-8">
              <div>
                <h3 class="text-lg font-semibold text-fg mb-4">Variantes</h3>
                <div class="space-y-4">
                  <div>
                    <div class="flex gap-2 mb-2">
                      <TorqBtn variant="primary">Primary</TorqBtn>
                      <TorqBtn variant="primary" :loading="true">Loading</TorqBtn>
                      <TorqBtn variant="primary" :disabled="true">Disabled</TorqBtn>
                    </div>
                    <p class="text-xs text-fg-secondary">Para ações principais</p>
                  </div>

                  <div>
                    <div class="flex gap-2 mb-2">
                      <TorqBtn variant="secondary">Secundário</TorqBtn>
                      <TorqBtn variant="secondary" :loading="true">Carregando</TorqBtn>
                      <TorqBtn variant="secondary" :disabled="true">Desabilitado</TorqBtn>
                    </div>
                    <p class="text-xs text-fg-secondary">Para ações secundárias</p>
                  </div>

                  <div>
                    <div class="flex gap-2 mb-2">
                      <TorqBtn variant="ghost">Ghost</TorqBtn>
                      <TorqBtn variant="ghost" :loading="true">Carregando</TorqBtn>
                      <TorqBtn variant="ghost" :disabled="true">Desabilitado</TorqBtn>
                    </div>
                    <p class="text-xs text-fg-secondary">Para ações sutis</p>
                  </div>

                  <div>
                    <div class="grid grid-cols-2 gap-2 mb-2">
                      <TorqBtn variant="success" block>Sucesso</TorqBtn>
                      <TorqBtn variant="warning" block>Atenção</TorqBtn>
                      <TorqBtn variant="danger" block>Perigo</TorqBtn>
                      <TorqBtn variant="info" block>Info</TorqBtn>
                    </div>
                    <p class="text-xs text-fg-secondary">Para ações específicas de status</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 class="text-lg font-semibold text-fg mb-4">Tamanhos</h3>
                <div class="flex gap-2 items-center">
                  <TorqBtn size="sm">Pequeno</TorqBtn>
                  <TorqBtn size="md">Médio</TorqBtn>
                  <TorqBtn size="lg">Grande</TorqBtn>
                </div>
              </div>

              <div>
                <h3 class="text-lg font-semibold text-fg mb-4">Block</h3>
                <div class="space-y-2">
                  <TorqBtn block>Botão Block</TorqBtn>
                  <TorqBtn variant="primary" block>Block Principal</TorqBtn>
                </div>
              </div>
            </div>
          </TorqCard>

          <TorqCard title="Uso" padding="lg">
            <div class="space-y-4">
              <div>
                <h4 class="font-mono text-sm text-fg mb-2">Basic</h4>
                <div class="p-4 bg-bg-tertiary rounded-lg border border-border">
                  <code class="text-xs text-fg-secondary">&lt;TorqBtn&gt;Click me&lt;/TorqBtn&gt;</code>
                </div>
              </div>

              <div>
                <h4 class="font-mono text-sm text-fg mb-2">With Variant</h4>
                <div class="p-4 bg-bg-tertiary rounded-lg border border-border">
                  <code class="text-xs text-fg-secondary">&lt;TorqBtn variant="primary"&gt;Primary&lt;/TorqBtn&gt;</code>
                </div>
              </div>

              <div>
                <h4 class="font-mono text-sm text-fg mb-2">With State</h4>
                <div class="p-4 bg-bg-tertiary rounded-lg border border-border">
                  <code class="text-xs text-fg-secondary">&lt;TorqBtn :loading="true"&gt;Loading&lt;/TorqBtn&gt;</code>
                </div>
              </div>
            </div>
          </TorqCard>
        </div>

        <!-- TextField Detail -->
        <div v-else-if="selectedComponent === 'textfield'">
          <TorqCard title="Componente TextField" subtitle="Campo de texto avançado com formatação e validação" padding="lg" class="mb-8">
            <div class="space-y-8">
              <div>
                <h3 class="text-lg font-semibold text-fg mb-4">Exemplos Básicos</h3>
                <div class="space-y-4">
                  <TorqTextField label="Nome" hint="Digite seu nome" :habilitado="true" />
                  <TorqTextField label="CPF" hint="Digite o CPF" cpf :habilitado="true" :clearable="true" />
                  <TorqTextField label="Telefone" hint="Digite o telefone" :habilitado="true" :clearable="true" />
                </div>
              </div>

              <div>
                <h3 class="text-lg font-semibold text-fg mb-4">Estados</h3>
                <div class="space-y-4">
                  <TorqTextField label="Campo Normal" hint="Campo habilitado" :habilitado="true" />
                  <TorqTextField label="Campo Desabilitado" hint="Campo desabilitado" :habilitado="false" />
                  <TorqTextField label="Campo Obrigatório" hint="Campo obrigatório" :obrigatorio="true" :habilitado="true" />
                </div>
              </div>

              <div>
                <h3 class="text-lg font-semibold text-fg mb-4">Com Clear</h3>
                <div class="space-y-4">
                  <TorqTextField label="Campo com Limpar" hint="Use o botão para limpar" :habilitado="true" :clearable="true" />
                </div>
              </div>
            </div>
          </TorqCard>

          <TorqCard title="Uso" padding="lg">
            <div class="space-y-4">
              <div>
                <h4 class="font-mono text-sm text-fg mb-2">Básico</h4>
                <div class="p-4 bg-bg-tertiary rounded-lg border border-border">
                  <code class="text-xs text-fg-secondary">&lt;TorqTextField label="Nome" :habilitado="true" /&gt;</code>
                </div>
              </div>

              <div>
                <h4 class="font-mono text-sm text-fg mb-2">Com CPF</h4>
                <div class="p-4 bg-bg-tertiary rounded-lg border border-border">
                  <code class="text-xs text-fg-secondary">&lt;TorqTextField label="CPF" cpf :habilitado="true" :clearable="true" /&gt;</code>
                </div>
              </div>

              <div>
                <h4 class="font-mono text-sm text-fg mb-2">Com Validação</h4>
                <div class="p-4 bg-bg-tertiary rounded-lg border border-border">
                  <code class="text-xs text-fg-secondary">&lt;TorqTextField label="Email" type="email" :obrigatorio="true" :habilitado="true" /&gt;</code>
                </div>
              </div>
            </div>
          </TorqCard>
        </div>

        <!-- Other components placeholder -->
        <div v-else-if="selectedComponent">
          <TorqCard title="Em Breve" padding="lg">
            <p class="text-fg-secondary">Documentação detalhada para {{ selectedComponent }} estará disponível em breve.</p>
          </TorqCard>
        </div>
      </div>

      <!-- Examples -->
      <div v-else-if="currentComponent === 'examples'">
        <TorqCard padding="md" class="mb-8">
          <div class="flex gap-2">
            <TorqBtn variant="secondary" size="sm" @click="currentComponent = 'overview'">
              ← Voltar
            </TorqBtn>
          </div>
        </TorqCard>

        <TorqCard title="Exemplo: Formulário de Contato" subtitle="Exemplo de uso em situações reais" padding="lg" class="mb-8">
          <div class="grid md:grid-cols-2 gap-8">
            <div class="space-y-4">
              <h3 class="text-lg font-semibold text-fg">Form</h3>

              <TorqInput
                v-model="name"
                label="Nome"
                placeholder="Digite seu nome completo"
                :required="true"
                :showDirty="true"
              />

              <TorqInput
                v-model="email"
                label="Email"
                type="email"
                placeholder="seu@email.com"
                :required="true"
                :showDirty="true"
              />

              <TorqTextField
                v-model="cpf"
                label="CPF"
                hint="Digite o CPF"
                cpf
                :habilitado="true"
                :clearable="true"
                showDirty
              />

              <TorqTextField
                v-model="phone"
                label="Telefone"
                hint="Digite o telefone com DDD"
                :habilitado="true"
                :clearable="true"
                showDirty
              />

              <div class="flex gap-3">
                <TorqBtn variant="primary" block @click="handleSubmit">Enviar</TorqBtn>
                <TorqBtn variant="secondary" @click="handleClear">Limpar</TorqBtn>
              </div>
            </div>

            <div class="space-y-4">
              <h3 class="text-lg font-semibold text-fg">Preview</h3>
              <div class="p-6 bg-bg-tertiary rounded-lg border border-border">
                <div class="space-y-3">
                  <div>
                    <div class="text-sm text-fg-secondary mb-1">Nome:</div>
                    <div class="font-medium text-fg">{{ name || "Não fornecido" }}</div>
                  </div>
                  <div>
                    <div class="text-sm text-fg-secondary mb-1">Email:</div>
                    <div class="font-medium text-fg">{{ email || "Não fornecido" }}</div>
                  </div>
                  <div>
                    <div class="text-sm text-fg-secondary mb-1">CPF:</div>
                    <div class="font-medium text-fg">{{ cpf || "Não fornecido" }}</div>
                  </div>
                  <div>
                    <div class="text-sm text-fg-secondary mb-1">Telefone:</div>
                    <div class="font-medium text-fg">{{ phone || "Não fornecido" }}</div>
                  </div>
                  <div class="pt-3 border-t border-border">
                    <TorqBadge :variant="name && email ? 'success' : 'default'">
                      {{ name && email ? 'Completo' : 'Incompleto' }}
                    </TorqBadge>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="mt-6 space-y-3">
            <TorqAlert v-if="showSuccess" variant="success" :closable="true" @close="showSuccess = false">
              Formulário enviado com sucesso!
            </TorqAlert>

            <TorqAlert v-if="showError" variant="error" :closable="true" @close="showError = false">
              Por favor, preencha todos os campos obrigatórios.
            </TorqAlert>
          </div>
        </TorqCard>
      </div>
    </TorqSection>
  </div>
</template>
