import { expect } from "@storybook/test";
import type { Meta, StoryObj } from "@storybook/vue3";
import { ref } from "vue";

import {
  TorqSkeleton,
  TorqSkeletonText,
  TorqSkeletonAvatar,
  TorqSkeletonCard,
  TorqSkeletonTable,
  TorqSkeletonButton,
  TorqSkeletonInput,
  TorqCard,
  TorqBtn,
} from "@torq/ds";

const meta: Meta<typeof TorqSkeleton> = {
  title: "Components/Skeleton Loading",
  component: TorqSkeleton,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
# Skeleton Loading - Sistema Completo do Design System Torq

Sistema padronizado de skeleton loading para indicar carregamento de conteúdo.

## Por que usar Skeleton Loading?

- **Melhor UX**: Usuários percebem o site como mais rápido
- **Reduz ansiedade**: Mostra que algo está acontecendo
- **Contexto visual**: Indica a estrutura do conteúdo que está chegando
- **Profissional**: Mais moderno que spinners simples

## Componentes Disponíveis

### Componentes Base
- \`TorqSkeleton\` - Componente base configurável
- \`TorqSkeletonText\` - Linhas de texto
- \`TorqSkeletonAvatar\` - Avatares/círculos
- \`TorqSkeletonCard\` - Cards completos
- \`TorqSkeletonTable\` - Tabelas
- \`TorqSkeletonButton\` - Botões
- \`TorqSkeletonInput\` - Campos de formulário

## Uso Básico

\`\`\`vue
<template>
  <!-- Skeleton enquanto carrega -->
  <TorqSkeletonText :lines="3" :loading="isLoading" />

  <!-- Conteúdo real quando carregado -->
  <div v-if="!isLoading">
    Conteúdo carregado
  </div>
</template>
\`\`\`

## Acessibilidade

Todos os componentes skeleton incluem:
- Atributos ARIA apropriados (\`aria-busy\`, \`aria-live\`)
- Texto para leitores de tela
- Respeito a \`prefers-reduced-motion\`

## Quando usar Skeleton vs Spinner?

### Use Skeleton para:
- Listas e tabelas
- Cards e containers
- Páginas completas
- Conteúdo com estrutura clara

### Use Spinner para:
- Botões em loading
- Campos de formulário inline
- Dropdowns pequenos
- Operações rápidas (< 1s)
        `,
      },
    },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Story 1: Componente Base
export const Base: Story = {
  render: () => ({
    components: { TorqSkeleton, TorqCard },
    template: `
      <TorqCard>
        <h3 class="text-lg font-semibold mb-4">TorqSkeleton Base</h3>
        <div class="space-y-4">
          <div>
            <p class="text-sm text-fg-secondary mb-2">Retângulo (padrão)</p>
            <TorqSkeleton :count="1" />
          </div>
          <div>
            <p class="text-sm text-fg-secondary mb-2">Círculo</p>
            <TorqSkeleton :count="1" circle />
          </div>
          <div>
            <p class="text-sm text-fg-secondary mb-2">Múltiplos elementos</p>
            <TorqSkeleton :count="3" />
          </div>
        </div>
      </TorqCard>
    `,
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const skeletons = canvasElement.querySelectorAll('[role="status"]');
    expect(skeletons.length).toBeGreaterThan(0);
  },
};

// Story 2: Skeleton Text
export const TextLoading: Story = {
  render: () => ({
    components: { TorqSkeletonText, TorqCard },
    template: `
      <TorqCard>
        <h3 class="text-lg font-semibold mb-4">TorqSkeletonText</h3>
        <div class="space-y-6">
          <div>
            <p class="text-sm text-fg-secondary mb-2">3 linhas (padrão)</p>
            <TorqSkeletonText />
          </div>
          <div>
            <p class="text-sm text-fg-secondary mb-2">5 linhas</p>
            <TorqSkeletonText :lines="5" />
          </div>
          <div>
            <p class="text-sm text-fg-secondary mb-2">Última linha 80%</p>
            <TorqSkeletonText :lines="4" last-line-width="80%" />
          </div>
        </div>
      </TorqCard>
    `,
  }),
};

// Story 3: Skeleton Avatar
export const AvatarLoading: Story = {
  render: () => ({
    components: { TorqSkeletonAvatar, TorqCard },
    template: `
      <TorqCard>
        <h3 class="text-lg font-semibold mb-4">TorqSkeletonAvatar</h3>
        <div class="flex gap-4 items-center">
          <div class="text-center">
            <TorqSkeletonAvatar size="xs" />
            <p class="text-xs text-fg-secondary mt-2">xs</p>
          </div>
          <div class="text-center">
            <TorqSkeletonAvatar size="sm" />
            <p class="text-xs text-fg-secondary mt-2">sm</p>
          </div>
          <div class="text-center">
            <TorqSkeletonAvatar size="md" />
            <p class="text-xs text-fg-secondary mt-2">md</p>
          </div>
          <div class="text-center">
            <TorqSkeletonAvatar size="lg" />
            <p class="text-xs text-fg-secondary mt-2">lg</p>
          </div>
          <div class="text-center">
            <TorqSkeletonAvatar size="xl" />
            <p class="text-xs text-fg-secondary mt-2">xl</p>
          </div>
        </div>
      </TorqCard>
    `,
  }),
};

// Story 4: Skeleton Card
export const CardLoading: Story = {
  render: () => ({
    components: { TorqSkeletonCard, TorqCard },
    template: `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <TorqCard>
          <h3 class="text-lg font-semibold mb-4">Com Header</h3>
          <TorqSkeletonCard :with-header="true" />
        </TorqCard>
        <TorqCard>
          <h3 class="text-lg font-semibold mb-4">Com Imagem</h3>
          <TorqSkeletonCard :with-image="true" />
        </TorqCard>
        <TorqCard>
          <h3 class="text-lg font-semibold mb-4">Com Footer</h3>
          <TorqSkeletonCard :with-footer="true" />
        </TorqCard>
        <TorqCard>
          <h3 class="text-lg font-semibold mb-4">Completo</h3>
          <TorqSkeletonCard
            :with-header="true"
            :with-image="true"
            :with-footer="true"
          />
        </TorqCard>
      </div>
    `,
  }),
};

// Story 5: Skeleton Table
export const TableLoading: Story = {
  render: () => ({
    components: { TorqSkeletonTable, TorqCard },
    template: `
      <TorqCard>
        <h3 class="text-lg font-semibold mb-4">TorqSkeletonTable</h3>
        <div class="space-y-6">
          <div>
            <p class="text-sm text-fg-secondary mb-2">Padrão (5 linhas, 4 colunas)</p>
            <TorqSkeletonTable />
          </div>
          <div>
            <p class="text-sm text-fg-secondary mb-2">Modo denso</p>
            <TorqSkeletonTable :rows="8" :columns="6" dense />
          </div>
        </div>
      </TorqCard>
    `,
  }),
};

// Story 6: Skeleton Button
export const ButtonLoading: Story = {
  render: () => ({
    components: { TorqSkeletonButton, TorqCard },
    template: `
      <TorqCard>
        <h3 class="text-lg font-semibold mb-4">TorqSkeletonButton</h3>
        <div class="space-y-4">
          <div class="flex gap-2 items-center">
            <TorqSkeletonButton size="xs" />
            <TorqSkeletonButton size="sm" />
            <TorqSkeletonButton size="md" />
            <TorqSkeletonButton size="lg" />
            <TorqSkeletonButton size="xl" />
          </div>
          <div>
            <p class="text-sm text-fg-secondary mb-2">Largura total (block)</p>
            <TorqSkeletonButton block />
          </div>
        </div>
      </TorqCard>
    `,
  }),
};

// Story 7: Skeleton Input
export const InputLoading: Story = {
  render: () => ({
    components: { TorqSkeletonInput, TorqCard },
    template: `
      <TorqCard>
        <h3 class="text-lg font-semibold mb-4">TorqSkeletonInput</h3>
        <div class="space-y-4 max-w-md">
          <div>
            <p class="text-sm text-fg-secondary mb-2">Com label</p>
            <TorqSkeletonInput :with-label="true" />
          </div>
          <div>
            <p class="text-sm text-fg-secondary mb-2">Com label e hint</p>
            <TorqSkeletonInput :with-label="true" :with-hint="true" />
          </div>
          <div>
            <p class="text-sm text-fg-secondary mb-2">Apenas campo</p>
            <TorqSkeletonInput :with-label="false" />
          </div>
        </div>
      </TorqCard>
    `,
  }),
};

// Story 8: Exemplo Prático - Lista de Usuários
export const PracticalExample: Story = {
  render: () => ({
    components: {
      TorqSkeletonAvatar,
      TorqSkeletonText,
      TorqCard,
      TorqBtn,
    },
    setup() {
      const loading = ref(true);

      const toggleLoading = () => {
        loading.value = !loading.value;
      };

      return { loading, toggleLoading };
    },
    template: `
      <TorqCard>
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-lg font-semibold">Lista de Usuários</h3>
          <TorqBtn @click="toggleLoading" size="sm">
            {{ loading ? 'Mostrar Conteúdo' : 'Mostrar Skeleton' }}
          </TorqBtn>
        </div>

        <!-- Estado de Loading -->
        <div v-if="loading" class="space-y-4">
          <div v-for="i in 3" :key="i" class="flex items-center gap-3 p-3 rounded-lg border border-border">
            <TorqSkeletonAvatar size="md" />
            <div class="flex-1">
              <TorqSkeletonText :lines="2" last-line-width="70%" />
            </div>
          </div>
        </div>

        <!-- Conteúdo Real -->
        <div v-else class="space-y-4">
          <div v-for="i in 3" :key="i" class="flex items-center gap-3 p-3 rounded-lg border border-border">
            <div class="w-10 h-10 rounded-full bg-primary-600 flex items-center justify-center text-white font-semibold">
              U{{ i }}
            </div>
            <div class="flex-1">
              <p class="font-semibold">Usuário {{ i }}</p>
              <p class="text-sm text-fg-secondary">usuario{{ i }}@exemplo.com</p>
            </div>
          </div>
        </div>
      </TorqCard>
    `,
  }),
};

// Story 9: Comparação Antes/Depois
export const BeforeAfter: Story = {
  render: () => ({
    components: { TorqSkeletonText, TorqCard },
    template: `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <TorqCard>
          <h3 class="text-lg font-semibold mb-4 text-danger-600">❌ Antes: Tela em Branco</h3>
          <div class="min-h-[200px] flex items-center justify-center">
            <p class="text-fg-tertiary">Nada aparece enquanto carrega...</p>
          </div>
        </TorqCard>

        <TorqCard>
          <h3 class="text-lg font-semibold mb-4 text-success-600">✅ Depois: Skeleton Loading</h3>
          <div class="space-y-3">
            <TorqSkeletonText :lines="5" />
          </div>
        </TorqCard>
      </div>
    `,
  }),
};

// Story 10: Acessibilidade
export const Accessibility: Story = {
  render: () => ({
    components: { TorqSkeletonText, TorqCard },
    template: `
      <TorqCard>
        <h3 class="text-lg font-semibold mb-4">Recursos de Acessibilidade</h3>
        <div class="space-y-4">
          <div class="p-4 bg-info-50 rounded-lg">
            <h4 class="font-semibold mb-2">✓ Atributos ARIA</h4>
            <p class="text-sm">Todos os skeletons incluem <code>aria-busy="true"</code>, <code>aria-live="polite"</code> e <code>role="status"</code></p>
          </div>

          <div class="p-4 bg-success-50 rounded-lg">
            <h4 class="font-semibold mb-2">✓ Leitores de Tela</h4>
            <p class="text-sm">Texto alternativo "Carregando..." para usuários com leitores de tela</p>
          </div>

          <div class="p-4 bg-warning-50 rounded-lg">
            <h4 class="font-semibold mb-2">✓ Prefers Reduced Motion</h4>
            <p class="text-sm">Animação desabilitada automaticamente para usuários com preferência de movimento reduzido</p>
          </div>
        </div>

        <div class="mt-6">
          <p class="text-sm text-fg-secondary mb-2">Exemplo com skeleton (inspecione o HTML):</p>
          <TorqSkeletonText :lines="2" />
        </div>
      </TorqCard>
    `,
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    // Verificar atributos de acessibilidade
    const skeleton = canvasElement.querySelector('[role="status"]');
    expect(skeleton).toBeTruthy();
    expect(skeleton?.getAttribute("aria-busy")).toBe("true");
    expect(skeleton?.getAttribute("aria-live")).toBe("polite");
  },
};
