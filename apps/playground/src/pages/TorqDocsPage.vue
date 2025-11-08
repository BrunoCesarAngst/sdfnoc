<script setup lang="ts">
import { TorqCard, TorqSection, TorqDivider } from "@torq/ds";
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <h1 class="text-3xl font-bold text-fg">Playground Torq</h1>
      <p class="text-lg text-fg-secondary max-w-3xl">
        Este guia resume como o playground replica os fluxos dos módulos Engineering e Rules Editor.
        Cada tela está conectada a serviços mockados que validam JSONs estruturados e disparam
        notificações, permitindo testar front-end e regras sem depender de um backend real.
      </p>
    </TorqSection>

    <TorqCard class="space-y-4 p-6">
      <h2 class="text-2xl font-semibold text-fg">Modelagem de Dados</h2>
      <p class="text-sm text-fg-secondary">
        As interfaces em
        <code class="font-mono text-xs bg-bg-secondary px-1 py-0.5 rounded">src/types</code>
        espelham os JSONs consumidos pelos serviços Grails. Isso garante interoperabilidade entre o
        mock e a futura API.
      </p>
      <ul class="list-disc list-inside text-sm text-fg-secondary space-y-1">
        <li><strong>Opcional</strong>: valida atributos 40/80/329 antes de salvar.</li>
        <li><strong>Serviço</strong>: mantém filiais vinculadas e permite múltiplos idiomas.</li>
        <li><strong>Entidade</strong>: árvore com tabs para atributos, tabelas e regras.</li>
        <li>
          <strong>Regra</strong>: exige entidade vinculada e publica eventos de AtualizacaoMotor ao
          remover.
        </li>
      </ul>
    </TorqCard>

    <TorqCard class="space-y-4 p-6">
      <h2 class="text-2xl font-semibold text-fg">Serviços Mockados</h2>
      <p class="text-sm text-fg-secondary">
        Os mocks em
        <code class="font-mono text-xs bg-bg-secondary px-1 py-0.5 rounded">src/mocks</code> expõem
        os mesmos métodos que o backend: <code class="font-mono text-xs">listar</code>,
        <code class="font-mono text-xs">buscarPorId</code>,
        <code class="font-mono text-xs">salvar</code> e
        <code class="font-mono text-xs">remover</code>. Cada operação inclui
        <em>delay</em> artificial e validações para simular respostas reais.
      </p>
      <TorqDivider />
      <p class="text-sm text-fg-secondary">
        O <code class="font-mono text-xs">motorEventBus</code> replica o evento
        <code class="font-mono text-xs">AtualizacaoMotor</code>. Ao excluir uma regra, a store de
        notificações adiciona um cartão ao painel lateral.
      </p>
    </TorqCard>

    <TorqCard class="space-y-4 p-6">
      <h2 class="text-2xl font-semibold text-fg">Componentes Compostos</h2>
      <ul class="list-disc list-inside text-sm text-fg-secondary space-y-1">
        <li>
          <strong>TorqToolbarCard</strong>: Toolbar + Card com slots para ações, ícone e busca.
        </li>
        <li>
          <strong>TorqTable</strong>: Wrapper de
          <code class="font-mono text-xs">TorqDataTable</code> com busca contextual e slots forward.
        </li>
        <li>
          <strong>TorqDialogWrapper</strong>: Padroniza título, descrição e botões
          (ghost/primary/danger).
        </li>
        <li>
          <strong>TorqNotificationPanel</strong>: Consome o Pinia
          <code class="font-mono text-xs">useNotificacaoStore</code> e mostra eventos do motor.
        </li>
      </ul>
    </TorqCard>

    <TorqCard class="space-y-4 p-6">
      <h2 class="text-2xl font-semibold text-fg">Fluxos Implementados</h2>
      <ol class="list-decimal list-inside text-sm text-fg-secondary space-y-2">
        <li>
          <strong>Entidades</strong>: árvore navegável &rarr; tabs de edição &rarr; salvar com
          feedback.
        </li>
        <li>
          <strong>Opcionais</strong>: lista + formulário com validação cruzada e diálogo de remoção.
        </li>
        <li><strong>Serviços</strong>: gerenciamento de filiais, multi-idioma e toggles GEOR.</li>
        <li>
          <strong>Regras</strong>: filtro por código, editor JSON, escopos dinamicamente adicionados
          e remoção com evento.
        </li>
      </ol>
      <p class="text-xs text-fg-tertiary">
        Todos os fluxos utilizam Pinia para sincronizar estado com o mock. A troca para uma API real
        exige apenas substituir as classes em <code class="font-mono">src/mocks</code> por chamadas
        HTTP.
      </p>
    </TorqCard>
  </div>
</template>
