<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { TorqBtn, getGlobalNotifications, TorqSkeletonForm } from "@torq/ds";
import TorqToolbarCard from "@/components/TorqToolbarCard.vue";
import TorqDialogWrapper from "@/components/TorqDialogWrapper.vue";
import { TorqInput, TorqSelect, TorqCheckbox } from "@/components";
import type { Opcional, OpcionalHelp } from "@/types";
import { useOpcionalStore } from "@/stores/opcional";

const route = useRoute();
const router = useRouter();
const opcionalStore = useOpcionalStore();
const notifications = getGlobalNotifications();

const confirmacaoAberta = ref(false);
const carregando = ref(false);
const erroCarregamento = ref<string | null>(null);

const opcoesComplemento = [
  { id: "NENHUMA", nome: "Nenhuma regra" },
  { id: "OPCIONAL", nome: "Depende de outro opcional" },
  { id: "ATRIBUTO", nome: "Depende de atributo" },
];

function criarHelp(): OpcionalHelp {
  return {
    id: null,
    descricao: null,
    descricaoIngles: null,
    descricaoEspanhol: null,
    linkPortugues: null,
    linkIngles: null,
    linkEspanhol: null,
  };
}

function criarOpcionalVazio(): Opcional {
  return {
    id: 0,
    codigo: 0,
    nome: "",
    habilitado: true,
    habilitadoExportacao: true,
    mostrarEmTela: true,
    aba: null,
    naoPermiteComplemento: false,
    regraComplemento: "NENHUMA",
    mostrarEmImpressao: true,
    help: criarHelp(),
  };
}

const formulario = reactive<Opcional>(criarOpcionalVazio());
const isNovo = computed(() => route.name === "torq-opcional-novo");

const titulo = computed(() =>
  isNovo.value ? "Novo Opcional" : `Editar opcional ${formulario.codigo || ""}`,
);

watch(
  () => formulario.help,
  (valor) => {
    if (!valor) {
      formulario.help = criarHelp();
    }
  },
  { immediate: true },
);

async function carregarOpcional() {
  carregando.value = true;
  erroCarregamento.value = null;
  try {
    if (isNovo.value) {
      Object.assign(formulario, criarOpcionalVazio());
      return;
    }
    const idParam = Number(route.params.id);
    if (Number.isNaN(idParam)) {
      throw new Error("Identificador inválido.");
    }
    await opcionalStore.selecionar(idParam);
    if (opcionalStore.selecionado) {
      const copia = JSON.parse(JSON.stringify(opcionalStore.selecionado)) as Opcional;
      if (!copia.help) copia.help = criarHelp();
      Object.assign(formulario, copia);
    }
  } catch (error) {
    erroCarregamento.value = (error as Error).message;
  } finally {
    carregando.value = false;
  }
}

async function salvarOpcional() {
  try {
    carregando.value = true;
    const salvo = await opcionalStore.salvar({ ...formulario });
    notifications?.success("Opcional salvo com sucesso.", "Opcionais", 4000);
    if (isNovo.value && salvo) {
      router.replace({ name: "torq-opcional-detalhe", params: { id: salvo.id } });
    }
  } catch (error) {
    notifications?.error((error as Error).message, "Erro ao salvar", 6000);
  } finally {
    carregando.value = false;
  }
}

async function removerOpcional() {
  try {
    confirmacaoAberta.value = false;
    carregando.value = true;
    await opcionalStore.remover(formulario.id);
    notifications?.success("Opcional removido.", "Opcionais", 4000);
    router.push({ name: "torq-opcionais" });
  } catch (error) {
    notifications?.error((error as Error).message, "Erro ao remover", 6000);
  } finally {
    carregando.value = false;
  }
}

function voltar() {
  router.push({ name: "torq-opcionais" });
}

watch(
  () => [route.params.id, route.name],
  () => {
    carregarOpcional();
  },
  { immediate: true },
);

onMounted(() => {
  if (!opcionalStore.itens.length) {
    opcionalStore.carregar();
  }
});
</script>

<template>
  <div class="space-y-6">
    <TorqToolbarCard
      :title="titulo"
      subtitle="Configure visibilidade, exportação e regras do opcional"
    >
      <template #actions>
        <TorqBtn
          variant="ghost"
          size="lg"
          @click="voltar"
        >
          Voltar
        </TorqBtn>
        <TorqBtn
          v-if="!isNovo"
          variant="danger"
          size="lg"
          :disabled="carregando"
          @click="confirmacaoAberta = true"
        >
          Remover
        </TorqBtn>
        <TorqBtn
          variant="primary"
          size="lg"
          :loading="carregando"
          @click="salvarOpcional"
        >
          Salvar
        </TorqBtn>
      </template>

      <div
        v-if="erroCarregamento"
        class="bg-danger-50 border-danger-200 text-danger-700 rounded-xl border p-4"
      >
        {{ erroCarregamento }}
      </div>

      <!-- Skeleton durante carregamento inicial -->
      <TorqSkeletonForm
        v-else-if="carregando && !formulario.id && !isNovo"
        :fields="8"
        :columns="2"
      />

      <div
        v-else
        class="space-y-6"
      >
        <section class="grid gap-4 md:grid-cols-3">
          <TorqInput
            v-model.number="formulario.codigo"
            label="Código"
            type="number"
            required
          />
          <TorqInput
            v-model="formulario.nome"
            label="Nome"
            required
          />
          <TorqInput
            v-model="formulario.aba"
            label="Aba"
            placeholder="Nome da aba no front"
          />
        </section>

        <section class="grid gap-4 md:grid-cols-2">
          <TorqSelect
            v-model="formulario.regraComplemento"
            :itens="opcoesComplemento"
            item-text="nome"
            item-value="id"
            label="Regra de Complemento"
            clearable
          />

          <TorqInput
            v-if="formulario.help"
            v-model="formulario.help.descricao"
            label="Descrição de ajuda"
            placeholder="Mensagem exibida na interface"
          />
        </section>

        <section class="grid gap-4 md:grid-cols-2">
          <TorqCheckbox
            v-model="formulario.habilitado"
            label="Habilitado"
          />
          <TorqCheckbox
            v-model="formulario.habilitadoExportacao"
            label="Habilitado para exportação"
          />
          <TorqCheckbox
            v-model="formulario.mostrarEmTela"
            label="Mostrar na tela principal"
          />
          <TorqCheckbox
            v-model="formulario.mostrarEmImpressao"
            label="Mostrar em impressão"
          />
          <TorqCheckbox
            v-model="formulario.naoPermiteComplemento"
            label="Não permite complemento"
          />
        </section>

        <section
          v-if="formulario.help"
          class="grid gap-4 md:grid-cols-3"
        >
          <TorqInput
            v-model="formulario.help.linkPortugues"
            label="Link PT"
            type="url"
          />
          <TorqInput
            v-model="formulario.help.linkIngles"
            label="Link EN"
            type="url"
          />
          <TorqInput
            v-model="formulario.help.linkEspanhol"
            label="Link ES"
            type="url"
          />
        </section>
      </div>
    </TorqToolbarCard>

    <TorqDialogWrapper
      v-model="confirmacaoAberta"
      title="Confirmar remoção"
      description="Essa ação remove o opcional do mock e emitirá um evento de atualização do motor."
      confirm-label="Remover"
      cancel-label="Cancelar"
      :loading="carregando"
      confirm-variant="danger"
      @confirm="removerOpcional"
    >
      <p class="text-fg-secondary text-sm">
        Após remover, a lista será atualizada automaticamente e uma notificação será disparada via
        event bus.
      </p>
    </TorqDialogWrapper>
  </div>
</template>
