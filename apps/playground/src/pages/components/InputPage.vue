<script setup lang="ts">
import { ref } from "vue";
import { z } from "zod";
import { TorqInput, TorqCard, TorqSection, TorqBreadcrumb } from "@torq/ds";

// Refs para exemplos básicos
const name = ref("");
const email = ref("");
const password = ref("");
const phone = ref("");
const search = ref("");

// Refs para estados
const disabledField = ref("Campo desabilitado");
const readonlyField = ref("Campo somente leitura");
const requiredField = ref("");

// Refs para validação
const emailValidation = ref("");
const errorValidation = ref("");
const successValidation = ref("");
const minLengthField = ref("");

// Refs para funcionalidades
const hintField = ref("");
const prefixField = ref("");
const suffixField = ref("");
const clearableField = ref("");
const characterCountField = ref("");
const loadingField = ref("");
const passwordField = ref("");

// Refs para variantes
const defaultVariant = ref("");
const successVariant = ref("");
const warningVariant = ref("");
const errorVariant = ref("");

// Refs para combinações
const variantWithClear = ref("");
const variantWithSuffix = ref("");
const variantCombined = ref("");
const passwordComplete = ref("");

// Estados
const isLoading = ref(false);

// Schemas Zod
const emailSchema = z.string().email("Email inválido").optional().or(z.literal(""));
const requiredSchema = z.string().min(1, "Campo obrigatório");
const minLengthSchema = z.string().min(3, "Mínimo 3 caracteres");

// Simular loading
const simulateLoading = () => {
  isLoading.value = !isLoading.value;
  if (isLoading.value) {
    setTimeout(() => {
      isLoading.value = false;
    }, 3000);
  }
};
</script>

<template>
  <div class="space-y-6">
    <!-- Header -->
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'Input' },
        ]"
      />
      <h1 class="text-fg mt-4 mb-2 text-4xl font-bold">TorqInput</h1>
      <p class="text-fg-secondary text-lg">
        Campo de entrada de texto moderno e completo, seguindo padrões WCAG 2.2. Suporta helper
        text, prefix/suffix, clear button, character counter, loading state, password visibility
        toggle e bordas estruturais de 1px com focus ring externo.
      </p>
    </TorqSection>

    <!-- Uso Básico -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Uso Básico</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Campo de entrada simples com label e placeholder. O label aparece quando o campo está focado
        ou tem valor.
      </p>
      <div class="max-w-md space-y-4">
        <TorqInput
          v-model="name"
          label="Nome"
          placeholder="Digite seu nome"
        />
        <TorqInput
          v-model="email"
          type="email"
          label="Email"
          placeholder="email@example.com"
        />
      </div>
      <div
        v-if="name || email"
        class="bg-bg-secondary mt-4 rounded-lg p-3"
      >
        <p class="text-fg text-sm">
          <strong>Valores digitados:</strong>
        </p>
        <p class="text-fg-secondary mt-1 text-sm">
          Nome:
          <span class="text-primary-600 dark:text-primary-400 font-mono">{{
            name || "(vazio)"
          }}</span>
        </p>
        <p class="text-fg-secondary text-sm">
          Email:
          <span class="text-primary-600 dark:text-primary-400 font-mono">{{
            email || "(vazio)"
          }}</span>
        </p>
      </div>
    </TorqCard>

    <!-- Tipos de Input -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Tipos de Input</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Suporte completo para tipos HTML5. Campos do tipo password têm toggle automático de
        visibilidade.
      </p>
      <div class="max-w-md space-y-4">
        <TorqInput
          v-model="email"
          type="email"
          label="Email"
          placeholder="email@example.com"
        />
        <TorqInput
          v-model="password"
          type="password"
          label="Senha"
          placeholder="Digite sua senha"
          hint="Use pelo menos 8 caracteres"
        />
        <p class="text-fg-secondary -mt-2 text-xs">
          💡 Campos do tipo password têm toggle automático para mostrar/ocultar senha (ícone de
          olho)
        </p>
        <TorqInput
          v-model="phone"
          type="tel"
          label="Telefone"
          placeholder="(00) 00000-0000"
        />
        <TorqInput
          v-model="search"
          type="search"
          label="Buscar"
          placeholder="Digite sua busca..."
        />
      </div>
    </TorqCard>

    <!-- Tamanhos -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Tamanhos</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Três tamanhos disponíveis para diferentes contextos e densidades de informação.
      </p>
      <div class="max-w-md space-y-4">
        <TorqInput
          v-model="name"
          label="Small (sm)"
          size="sm"
          placeholder="Altura: 32px"
        />
        <TorqInput
          v-model="name"
          label="Medium (md)"
          size="md"
          placeholder="Altura: 40px - Padrão"
        />
        <TorqInput
          v-model="name"
          label="Large (lg)"
          size="lg"
          placeholder="Altura: 48px"
        />
      </div>
    </TorqCard>

    <!-- Estados -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Estados</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Estados visuais para feedback ao usuário. Cada estado tem aparência distinta e mantém
        acessibilidade.
      </p>
      <div class="max-w-md space-y-4">
        <TorqInput
          v-model="name"
          label="Normal"
          placeholder="Campo normal e habilitado"
        />
        <TorqInput
          v-model="disabledField"
          label="Desabilitado"
          placeholder="Campo desabilitado"
          disabled
        />
        <TorqInput
          v-model="readonlyField"
          label="Somente Leitura"
          placeholder="Campo somente leitura"
          readonly
        />
        <TorqInput
          v-model="requiredField"
          label="Obrigatório"
          placeholder="Campo obrigatório"
          required
        />
      </div>
    </TorqCard>

    <!-- Bordas e Focus Ring WCAG 2.2 -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Bordas e Focus Ring (WCAG 2.2)</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        O TorqInput implementa padrões de acessibilidade WCAG 2.2 para bordas e focus rings,
        seguindo Material Design 3 e GOV.UK. As bordas são estruturais (1px) e o focus ring é
        externo (3px com offset 2px) para garantir contraste adequado.
      </p>
      <div class="max-w-md space-y-4">
        <div>
          <TorqInput
            v-model="name"
            label="Teste de Focus Ring"
            placeholder="Pressione Tab para ver o focus ring"
            hint="Use Tab para navegar e ver o focus ring externo de 3px"
          />
          <p class="text-fg-secondary mt-1 text-xs">
            💡 Pressione
            <kbd class="rounded bg-gray-100 px-1.5 py-0.5 text-xs dark:bg-gray-800">Tab</kbd> para
            ver o focus ring externo (3px, offset 2px)
          </p>
        </div>
        <div>
          <TorqInput
            v-model="name"
            label="Teste de Hover"
            placeholder="Passe o mouse sobre o campo"
            hint="A borda fica ligeiramente mais escura no hover"
          />
          <p class="text-fg-secondary mt-1 text-xs">
            💡 Passe o mouse sobre o campo para ver o hover state
          </p>
        </div>
        <div>
          <TorqInput
            v-model="name"
            label="Borda de 1px Estrutural"
            placeholder="Borda que não desloca layout"
            hint="Borda de 1px que permanece constante, focus ring é externo"
          />
          <p class="text-fg-secondary mt-1 text-xs">
            💡 Borda de 1px estrutural - não muda no foco (evita deslocamento de layout)
          </p>
        </div>
      </div>
      <div class="bg-bg-secondary mt-4 rounded-lg p-3">
        <p class="text-fg-secondary text-sm">
          <strong>Características WCAG 2.2 Compliant:</strong>
        </p>
        <ul class="text-fg-secondary mt-2 list-inside list-disc space-y-1 text-sm">
          <li>
            <strong>Borda estrutural de 1px</strong> - não muda de espessura no foco (evita
            deslocamento de layout)
          </li>
          <li>
            <strong>Focus ring externo de 3px</strong> com offset de 2px (≥2px de perímetro conforme
            WCAG 2.2)
          </li>
          <li>
            <strong>Contraste ≥ 3:1</strong> entre focus ring e estado sem foco (WCAG 2.2 Focus
            Appearance)
          </li>
          <li>
            <strong>focus-visible:</strong> Focus ring aparece apenas em navegação por teclado (não
            em cliques de mouse)
          </li>
          <li>
            <strong>Ring no wrapper:</strong> Cerca o componente inteiro usando
            <code class="rounded bg-gray-100 px-1 py-0.5 text-xs dark:bg-gray-800">:has()</code>
            (padrão Material Design 3)
          </li>
          <li>
            <strong>Hover state:</strong> Borda ligeiramente mais escura para feedback visual
            consistente
          </li>
        </ul>
      </div>
    </TorqCard>

    <!-- Variantes Visuais -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Variantes Visuais</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Diferentes estilos visuais para o input baseados no estado de validação. Cada variante tem
        cor de borda (1px), fundo e ícone distintos. O ícone de variante
        <strong>sempre aparece</strong> quando há uma variante definida, mesmo quando há outros
        elementos (clear button, suffix, etc).
      </p>
      <div class="max-w-md space-y-4">
        <div>
          <TorqInput
            v-model="defaultVariant"
            label="Default"
            variant="default"
            placeholder="Variante padrão"
          />
          <p class="text-fg-secondary mt-1 text-xs">Borda cinza (1px), sem ícone - estado normal</p>
        </div>
        <div>
          <TorqInput
            v-model="successVariant"
            label="Success"
            variant="success"
            placeholder="Campo válido"
          />
          <p class="text-fg-secondary mt-1 text-xs">
            Borda verde (1px), fundo verde claro, ícone de check ✓ (sempre visível)
          </p>
        </div>
        <div>
          <TorqInput
            v-model="warningVariant"
            label="Warning"
            variant="warning"
            placeholder="Atenção necessária"
          />
          <p class="text-fg-secondary mt-1 text-xs">
            Borda amarela (1px), fundo amarelo claro, ícone de alerta ⚠ (sempre visível)
          </p>
        </div>
        <div>
          <TorqInput
            v-model="errorVariant"
            label="Error"
            variant="error"
            placeholder="Campo com erro"
          />
          <p class="text-fg-secondary mt-1 text-xs">
            Borda vermelha (1px), fundo vermelho claro, ícone de erro ✗ (sempre visível)
          </p>
        </div>
      </div>

      <!-- Variantes com outras funcionalidades -->
      <div class="mt-6">
        <h3 class="text-fg mb-3 text-lg font-semibold">Variantes com Outras Funcionalidades</h3>
        <p class="text-fg-secondary mb-4 text-sm">
          Os ícones de variante aparecem mesmo quando há outras funcionalidades ativas:
        </p>
        <div class="max-w-md space-y-4">
          <div>
            <TorqInput
              v-model="variantWithClear"
              label="Success com Clear Button"
              variant="success"
              placeholder="Digite algo para ver o clear button"
              clearable
            />
            <p class="text-fg-secondary mt-1 text-xs">
              ✓ Ícone de success + botão de limpar aparecem juntos
            </p>
          </div>
          <div>
            <TorqInput
              v-model="variantWithSuffix"
              label="Warning com Suffix"
              variant="warning"
              placeholder="100"
              suffix="kg"
            />
            <p class="text-fg-secondary mt-1 text-xs">
              ⚠ Ícone de warning + suffix aparecem juntos
            </p>
          </div>
          <div>
            <TorqInput
              v-model="variantCombined"
              label="Error com Clear e Suffix"
              variant="error"
              placeholder="Digite algo"
              clearable
              suffix="%"
            />
            <p class="text-fg-secondary mt-1 text-xs">
              ✗ Ícone de error + clear button + suffix aparecem juntos
            </p>
          </div>
        </div>
      </div>

      <div class="bg-bg-secondary mt-4 rounded-lg p-3">
        <p class="text-fg-secondary text-sm">
          <strong>Nota:</strong> As variantes são usadas para indicar estados de validação. O estado
          "error" é automaticamente aplicado quando há um erro de validação. Cada variante possui:
        </p>
        <ul class="text-fg-secondary mt-2 list-inside list-disc space-y-1 text-sm">
          <li>
            <strong>Borda estrutural de 1px</strong> que não desloca layout (WCAG 2.2 compliant)
          </li>
          <li>
            <strong>Focus ring externo de 3px</strong> com offset de 2px para contraste ≥ 3:1
            (aparece apenas em navegação por teclado)
          </li>
          <li>
            <strong>Hover state</strong> com borda ligeiramente mais escura para feedback visual
          </li>
          <li>Fundo levemente colorido para destacar o estado</li>
          <li>
            <strong>Ícone indicativo sempre visível</strong> no lado direito do campo (mesmo com
            clear button, suffix, etc)
          </li>
          <li>Suporte completo para modo escuro</li>
        </ul>
        <p class="text-fg-secondary mt-3 text-sm">
          <strong>Importante:</strong> O ícone de variante só não aparece durante o estado de
          loading (o spinner tem prioridade).
        </p>
      </div>
    </TorqCard>

    <!-- Validação -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Validação com Zod</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Validação integrada com Zod schema. A validação pode ocorrer ao perder o foco (padrão) ou
        durante a digitação.
      </p>
      <div class="max-w-md space-y-4">
        <TorqInput
          v-model="emailValidation"
          type="email"
          label="Email com Validação"
          placeholder="email@example.com"
          :zod-schema="emailSchema"
          validate-on-input
          hint="Validação em tempo real"
        />
        <TorqInput
          v-model="errorValidation"
          label="Campo Obrigatório"
          placeholder="Digite algo e apague para ver o erro"
          :zod-schema="requiredSchema"
          hint="Deixe vazio e perca o foco para ver o erro"
        />
        <TorqInput
          v-model="successValidation"
          label="Campo Válido"
          placeholder="Digite pelo menos 3 caracteres"
          :zod-schema="minLengthSchema"
          hint="Digite 3 ou mais caracteres para ver sucesso"
        />
      </div>
      <div class="bg-bg-secondary mt-4 rounded-lg p-3">
        <p class="text-fg-secondary text-sm">
          <strong>Comportamento:</strong> Quando há erro de validação, a variante "error" é
          automaticamente aplicada e o ícone de erro aparece no lado direito do campo.
        </p>
      </div>
    </TorqCard>

    <!-- Helper Text -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Helper Text (Hint)</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Mensagem de ajuda que aparece abaixo do campo quando não há erro. Útil para orientar o
        usuário sobre o que digitar ou como preencher o campo.
      </p>
      <div class="max-w-md space-y-4">
        <TorqInput
          v-model="hintField"
          label="Campo com Helper Text"
          placeholder="Digite algo"
          hint="Esta é uma mensagem de ajuda que orienta o usuário sobre o que digitar"
        />
        <TorqInput
          v-model="email"
          type="email"
          label="Email com Hint"
          placeholder="email@example.com"
          hint="Digite um endereço de email válido"
        />
        <TorqInput
          v-model="minLengthField"
          label="Campo com Mínimo de Caracteres"
          placeholder="Digite pelo menos 3 caracteres"
          hint="Mínimo de 3 caracteres são necessários"
          :minlength="3"
        />
      </div>
      <div class="bg-bg-secondary mt-4 rounded-lg p-3">
        <p class="text-fg-secondary text-sm">
          <strong>Nota:</strong> O helper text desaparece quando há uma mensagem de erro, dando
          prioridade ao feedback de validação. O helper text é referenciado em
          <code class="rounded bg-gray-100 px-1 py-0.5 text-xs dark:bg-gray-800"
            >aria-describedby</code
          >
          para acessibilidade.
        </p>
      </div>
    </TorqCard>

    <!-- Prefix e Suffix -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Prefix e Suffix</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Texto ou símbolo que aparece antes (prefix) ou depois (suffix) do input. Útil para indicar
        unidades, moedas ou outros contextos. O prefix aparece à esquerda e o suffix à direita,
        junto com outros elementos do suffix (clear button, password toggle, etc).
      </p>
      <div class="max-w-md space-y-4">
        <TorqInput
          v-model="prefixField"
          label="Com Prefix (R$)"
          placeholder="0,00"
          prefix="R$"
          hint="Digite o valor em reais"
        />
        <TorqInput
          v-model="suffixField"
          label="Com Suffix (kg)"
          placeholder="0"
          suffix="kg"
          hint="Peso em quilogramas"
        />
        <TorqInput
          v-model="prefixField"
          label="Com Prefix e Suffix"
          placeholder="100"
          prefix="R$"
          suffix=",00"
          hint="Valor monetário completo"
        />
        <TorqInput
          v-model="prefixField"
          label="Prefix com Clear Button"
          placeholder="Digite algo"
          prefix="R$"
          clearable
          hint="Prefix e clear button funcionam juntos"
        />
      </div>
    </TorqCard>

    <!-- Clear Button -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Clear Button</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Botão "X" que aparece automaticamente quando há valor no campo. Permite limpar o campo com
        um clique. O botão só aparece quando o campo não está desabilitado ou somente leitura.
      </p>
      <div class="max-w-md space-y-4">
        <TorqInput
          v-model="clearableField"
          label="Campo com Clear Button"
          placeholder="Digite algo para ver o botão X"
          clearable
          hint="Digite algo e veja o botão de limpar aparecer"
        />
        <TorqInput
          v-model="email"
          type="email"
          label="Email com Clear"
          placeholder="email@example.com"
          clearable
        />
        <TorqInput
          v-model="name"
          label="Clear com Helper Text"
          placeholder="Digite algo"
          clearable
          hint="Clear button e helper text funcionam juntos"
        />
      </div>
      <div class="bg-bg-secondary mt-4 rounded-lg p-3">
        <p class="text-fg-secondary text-sm">
          <strong>Comportamento:</strong> O botão só aparece quando há valor no campo e o campo não
          está desabilitado ou somente leitura. Ao clicar, o campo é limpo e o evento
          <code class="rounded bg-gray-100 px-1 py-0.5 text-xs dark:bg-gray-800">clear</code> é
          emitido.
        </p>
      </div>
    </TorqCard>

    <!-- Character Counter -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Character Counter</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Contador que mostra quantos caracteres foram digitados em relação ao máximo permitido. Muda
        de cor quando próximo do limite para alertar o usuário.
      </p>
      <div class="max-w-md space-y-4">
        <TorqInput
          v-model="characterCountField"
          label="Campo com Contador"
          placeholder="Digite até 50 caracteres"
          :maxlength="50"
          show-character-count
          hint="O contador muda para amarelo em 90% e vermelho no limite"
        />
        <TorqInput
          v-model="name"
          label="Nome (máx. 20 caracteres)"
          placeholder="Digite seu nome"
          :maxlength="20"
          show-character-count
        />
        <TorqInput
          v-model="name"
          label="Campo com Counter e Hint"
          placeholder="Digite até 30 caracteres"
          :maxlength="30"
          show-character-count
          hint="Counter e hint aparecem juntos quando não há erro"
        />
      </div>
      <div class="bg-bg-secondary mt-4 rounded-lg p-3">
        <p class="text-fg-secondary text-sm">
          <strong>Estados visuais do contador:</strong>
        </p>
        <ul class="text-fg-secondary mt-2 list-inside list-disc space-y-1 text-sm">
          <li><strong>Normal:</strong> cinza quando abaixo de 90% do limite</li>
          <li><strong>Warning:</strong> amarelo quando ≥ 90% do limite</li>
          <li><strong>Danger:</strong> vermelho quando = 100% do limite</li>
        </ul>
        <p class="text-fg-secondary mt-3 text-sm">
          O contador é referenciado em
          <code class="rounded bg-gray-100 px-1 py-0.5 text-xs dark:bg-gray-800"
            >aria-describedby</code
          >
          para acessibilidade.
        </p>
      </div>
    </TorqCard>

    <!-- Loading State -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Loading State</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Indicador de carregamento (spinner) que aparece durante operações assíncronas, como
        validação no servidor ou busca de dados. O spinner tem prioridade sobre outros elementos do
        suffix.
      </p>
      <div class="max-w-md space-y-4">
        <TorqInput
          v-model="loadingField"
          label="Campo com Loading"
          placeholder="Digite algo"
          :loading="isLoading"
          hint="Clique no botão abaixo para simular carregamento"
        />
        <button
          type="button"
          class="bg-primary-600 hover:bg-primary-700 rounded-md px-4 py-2 text-white transition-colors"
          @click="simulateLoading"
        >
          {{ isLoading ? "Parar Loading" : "Iniciar Loading" }}
        </button>
      </div>
      <div class="bg-bg-secondary mt-4 rounded-lg p-3">
        <p class="text-fg-secondary text-sm">
          <strong>Comportamento:</strong> Quando
          <code class="rounded bg-gray-100 px-1 py-0.5 text-xs dark:bg-gray-800"
            >loading={true}</code
          >, o spinner aparece no lugar do ícone de variante. Outros elementos (clear button,
          password toggle, suffix) continuam funcionando normalmente.
        </p>
      </div>
    </TorqCard>

    <!-- Password Visibility Toggle -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Password Visibility Toggle</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Toggle automático para mostrar/ocultar senha em campos do tipo password. Aparece
        automaticamente quando
        <code class="rounded bg-gray-100 px-1 py-0.5 text-xs dark:bg-gray-800">type="password"</code
        >.
      </p>
      <div class="max-w-md space-y-4">
        <TorqInput
          v-model="passwordField"
          type="password"
          label="Senha com Toggle"
          placeholder="Digite sua senha"
          hint="Clique no ícone de olho para mostrar/ocultar senha"
        />
        <TorqInput
          v-model="passwordField"
          type="password"
          label="Password com Clear"
          placeholder="Digite sua senha"
          clearable
          hint="Password toggle e clear button funcionam juntos"
        />
      </div>
      <div class="bg-bg-secondary mt-4 rounded-lg p-3">
        <p class="text-fg-secondary text-sm">
          <strong>Comportamento:</strong> O toggle aparece automaticamente em campos do tipo
          password. Ao clicar, alterna entre
          <code class="rounded bg-gray-100 px-1 py-0.5 text-xs dark:bg-gray-800">type="text"</code>
          (mostrar) e
          <code class="rounded bg-gray-100 px-1 py-0.5 text-xs dark:bg-gray-800"
            >type="password"</code
          >
          (ocultar). O ícone muda entre olho aberto e olho fechado.
        </p>
      </div>
    </TorqCard>

    <!-- Funcionalidades Combinadas -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Funcionalidades Combinadas</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Exemplos de uso combinando múltiplas funcionalidades em um único campo. Todas as
        funcionalidades trabalham juntas harmoniosamente.
      </p>
      <div class="max-w-md space-y-4">
        <div>
          <TorqInput
            v-model="passwordComplete"
            type="password"
            label="Senha Completa"
            placeholder="Digite sua senha"
            hint="Mínimo 8 caracteres, incluindo letras e números"
            clearable
            :maxlength="50"
            show-character-count
          />
          <p class="text-fg-secondary mt-1 text-xs">
            Este campo combina: password toggle, clear button, helper text e character counter
          </p>
        </div>
        <div>
          <TorqInput
            v-model="prefixField"
            label="Valor Monetário Completo"
            placeholder="0,00"
            prefix="R$"
            suffix=",00"
            hint="Digite o valor sem vírgula ou ponto"
            clearable
            :maxlength="10"
            show-character-count
          />
          <p class="text-fg-secondary mt-1 text-xs">
            Este campo combina: prefix, suffix, clear button, helper text e character counter
          </p>
        </div>
        <div>
          <TorqInput
            v-model="variantCombined"
            label="Variante com Tudo"
            variant="success"
            placeholder="Digite algo"
            prefix="R$"
            suffix=",00"
            clearable
            :maxlength="20"
            show-character-count
            hint="Todas as funcionalidades juntas"
          />
          <p class="text-fg-secondary mt-1 text-xs">
            Este campo combina: variante success, prefix, suffix, clear button, counter e hint
          </p>
        </div>
      </div>
    </TorqCard>

    <!-- API e Props -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">API e Props</h2>
      <div class="overflow-x-auto">
        <table class="w-full border-collapse">
          <thead>
            <tr class="border-b border-gray-200 dark:border-gray-700">
              <th class="text-fg p-3 text-left text-sm font-semibold">Prop</th>
              <th class="text-fg p-3 text-left text-sm font-semibold">Tipo</th>
              <th class="text-fg p-3 text-left text-sm font-semibold">Padrão</th>
              <th class="text-fg p-3 text-left text-sm font-semibold">Descrição</th>
            </tr>
          </thead>
          <tbody class="text-fg-secondary text-sm">
            <tr class="border-b border-gray-100 dark:border-gray-800">
              <td class="p-3 font-mono text-xs">modelValue</td>
              <td class="p-3">string | number | null</td>
              <td class="p-3">-</td>
              <td class="p-3">Valor do input (v-model)</td>
            </tr>
            <tr class="border-b border-gray-100 dark:border-gray-800">
              <td class="p-3 font-mono text-xs">type</td>
              <td class="p-3">text | email | password | number | tel | url | search</td>
              <td class="p-3">"text"</td>
              <td class="p-3">Tipo do input HTML</td>
            </tr>
            <tr class="border-b border-gray-100 dark:border-gray-800">
              <td class="p-3 font-mono text-xs">label</td>
              <td class="p-3">string</td>
              <td class="p-3">undefined</td>
              <td class="p-3">Label do campo (aparece quando focado ou com valor)</td>
            </tr>
            <tr class="border-b border-gray-100 dark:border-gray-800">
              <td class="p-3 font-mono text-xs">hint</td>
              <td class="p-3">string</td>
              <td class="p-3">undefined</td>
              <td class="p-3">Mensagem de ajuda (helper text)</td>
            </tr>
            <tr class="border-b border-gray-100 dark:border-gray-800">
              <td class="p-3 font-mono text-xs">variant</td>
              <td class="p-3">default | success | warning | error</td>
              <td class="p-3">"default"</td>
              <td class="p-3">Variante visual do input</td>
            </tr>
            <tr class="border-b border-gray-100 dark:border-gray-800">
              <td class="p-3 font-mono text-xs">size</td>
              <td class="p-3">sm | md | lg</td>
              <td class="p-3">"md"</td>
              <td class="p-3">Tamanho do input</td>
            </tr>
            <tr class="border-b border-gray-100 dark:border-gray-800">
              <td class="p-3 font-mono text-xs">prefix</td>
              <td class="p-3">string</td>
              <td class="p-3">undefined</td>
              <td class="p-3">Texto antes do input (ex: "R$")</td>
            </tr>
            <tr class="border-b border-gray-100 dark:border-gray-800">
              <td class="p-3 font-mono text-xs">suffix</td>
              <td class="p-3">string</td>
              <td class="p-3">undefined</td>
              <td class="p-3">Texto depois do input (ex: "kg")</td>
            </tr>
            <tr class="border-b border-gray-100 dark:border-gray-800">
              <td class="p-3 font-mono text-xs">clearable</td>
              <td class="p-3">boolean</td>
              <td class="p-3">false</td>
              <td class="p-3">Mostrar botão de limpar quando há valor</td>
            </tr>
            <tr class="border-b border-gray-100 dark:border-gray-800">
              <td class="p-3 font-mono text-xs">showCharacterCount</td>
              <td class="p-3">boolean</td>
              <td class="p-3">false</td>
              <td class="p-3">Mostrar contador de caracteres</td>
            </tr>
            <tr class="border-b border-gray-100 dark:border-gray-800">
              <td class="p-3 font-mono text-xs">loading</td>
              <td class="p-3">boolean</td>
              <td class="p-3">false</td>
              <td class="p-3">Mostrar spinner de carregamento</td>
            </tr>
            <tr class="border-b border-gray-100 dark:border-gray-800">
              <td class="p-3 font-mono text-xs">disabled</td>
              <td class="p-3">boolean</td>
              <td class="p-3">false</td>
              <td class="p-3">Desabilitar o campo</td>
            </tr>
            <tr class="border-b border-gray-100 dark:border-gray-800">
              <td class="p-3 font-mono text-xs">readonly</td>
              <td class="p-3">boolean</td>
              <td class="p-3">false</td>
              <td class="p-3">Campo somente leitura</td>
            </tr>
            <tr class="border-b border-gray-100 dark:border-gray-800">
              <td class="p-3 font-mono text-xs">required</td>
              <td class="p-3">boolean</td>
              <td class="p-3">false</td>
              <td class="p-3">Campo obrigatório</td>
            </tr>
            <tr class="border-b border-gray-100 dark:border-gray-800">
              <td class="p-3 font-mono text-xs">maxlength</td>
              <td class="p-3">number</td>
              <td class="p-3">undefined</td>
              <td class="p-3">Comprimento máximo</td>
            </tr>
            <tr class="border-b border-gray-100 dark:border-gray-800">
              <td class="p-3 font-mono text-xs">zodSchema</td>
              <td class="p-3">ZodSchema</td>
              <td class="p-3">undefined</td>
              <td class="p-3">Schema Zod para validação</td>
            </tr>
          </tbody>
        </table>
      </div>
    </TorqCard>

    <!-- Eventos -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Eventos</h2>
      <div class="overflow-x-auto">
        <table class="w-full border-collapse">
          <thead>
            <tr class="border-b border-gray-200 dark:border-gray-700">
              <th class="text-fg p-3 text-left text-sm font-semibold">Evento</th>
              <th class="text-fg p-3 text-left text-sm font-semibold">Payload</th>
              <th class="text-fg p-3 text-left text-sm font-semibold">Descrição</th>
            </tr>
          </thead>
          <tbody class="text-fg-secondary text-sm">
            <tr class="border-b border-gray-100 dark:border-gray-800">
              <td class="p-3 font-mono text-xs">update:modelValue</td>
              <td class="p-3">string | number | null</td>
              <td class="p-3">Emitido quando o valor muda (v-model)</td>
            </tr>
            <tr class="border-b border-gray-100 dark:border-gray-800">
              <td class="p-3 font-mono text-xs">input</td>
              <td class="p-3">string | number | null</td>
              <td class="p-3">Emitido durante a digitação</td>
            </tr>
            <tr class="border-b border-gray-100 dark:border-gray-800">
              <td class="p-3 font-mono text-xs">change</td>
              <td class="p-3">string | number | null</td>
              <td class="p-3">Emitido quando o valor muda e o campo perde foco</td>
            </tr>
            <tr class="border-b border-gray-100 dark:border-gray-800">
              <td class="p-3 font-mono text-xs">focus</td>
              <td class="p-3">FocusEvent</td>
              <td class="p-3">Emitido quando o campo recebe foco</td>
            </tr>
            <tr class="border-b border-gray-100 dark:border-gray-800">
              <td class="p-3 font-mono text-xs">blur</td>
              <td class="p-3">FocusEvent</td>
              <td class="p-3">Emitido quando o campo perde foco</td>
            </tr>
            <tr class="border-b border-gray-100 dark:border-gray-800">
              <td class="p-3 font-mono text-xs">clear</td>
              <td class="p-3">-</td>
              <td class="p-3">Emitido quando o botão clear é clicado</td>
            </tr>
            <tr class="border-b border-gray-100 dark:border-gray-800">
              <td class="p-3 font-mono text-xs">validation-error</td>
              <td class="p-3">string</td>
              <td class="p-3">Emitido quando há erro de validação</td>
            </tr>
            <tr class="border-b border-gray-100 dark:border-gray-800">
              <td class="p-3 font-mono text-xs">validation-success</td>
              <td class="p-3">-</td>
              <td class="p-3">Emitido quando a validação passa</td>
            </tr>
          </tbody>
        </table>
      </div>
    </TorqCard>

    <!-- Código de Exemplo -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Exemplos de Código</h2>
      <div
        class="overflow-x-auto rounded-lg bg-[var(--color-gray-900)] p-4 dark:bg-[var(--color-gray-950)]"
      >
        <pre class="text-sm text-[var(--color-gray-50)]"><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue';
import { TorqInput } from '@torq/ds';
import { z } from 'zod';

const name = ref('');
const email = ref('');
const password = ref('');

// Schema de validação
const emailSchema = z.string().email('Email inválido');
&lt;/script&gt;

&lt;template&gt;
  &lt;!-- Básico --&gt;
  &lt;TorqInput
    v-model="name"
    label="Nome"
    placeholder="Digite seu nome"
  /&gt;

  &lt;!-- Com Helper Text --&gt;
  &lt;TorqInput
    v-model="email"
    type="email"
    label="Email"
    hint="Digite um endereço de email válido"
  /&gt;

  &lt;!-- Com Prefix e Suffix --&gt;
  &lt;TorqInput
    v-model="name"
    label="Valor"
    prefix="R$"
    suffix=",00"
  /&gt;

  &lt;!-- Com Clear Button --&gt;
  &lt;TorqInput
    v-model="name"
    label="Nome"
    clearable
  /&gt;

  &lt;!-- Com Character Counter --&gt;
  &lt;TorqInput
    v-model="name"
    label="Nome"
    :maxlength="50"
    show-character-count
  /&gt;

  &lt;!-- Com Loading --&gt;
  &lt;TorqInput
    v-model="name"
    label="Nome"
    :loading="isLoading"
  /&gt;

  &lt;!-- Password com Toggle Automático --&gt;
  &lt;TorqInput
    v-model="password"
    type="password"
    label="Senha"
    clearable
  /&gt;

  &lt;!-- Com Validação Zod --&gt;
  &lt;TorqInput
    v-model="email"
    type="email"
    label="Email"
    :zod-schema="emailSchema"
    validate-on-input
  /&gt;

  &lt;!-- Combinado --&gt;
  &lt;TorqInput
    v-model="password"
    type="password"
    label="Senha"
    hint="Mínimo 8 caracteres"
    clearable
    :maxlength="50"
    show-character-count
  /&gt;
&lt;/template&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>
