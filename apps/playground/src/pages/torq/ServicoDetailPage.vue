<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { TorqBtn, getGlobalNotifications, TorqSkeletonForm } from "@torq/ds";
import TorqToolbarCard from "@/components/TorqToolbarCard.vue";
import TorqTable from "@/components/TorqTable.vue";
import { TorqCheckbox, TorqInput, TorqSelect } from "@/components";
import TorqDialogWrapper from "@/components/TorqDialogWrapper.vue";
import type { Servico, ServicoFilial } from "@/types";
import { useServicoStore } from "@/stores/servico";

const route = useRoute();
const router = useRouter();
const servicoStore = useServicoStore();
const notifications = getGlobalNotifications();

const carregando = ref(false);
const erroCarregamento = ref<string | null>(null);
const dialogExclusaoAberto = ref(false);

const filiaisCatalogo: ServicoFilial[] = [
  {
    id: 4,
    codigo: "SP01",
    nome: "São Paulo",
    nomeIngles: "São Paulo",
    nomeEspanhol: "São Paulo",
    nomeInternacionalizado: "SP01 - São Paulo",
  },
  {
    id: 5,
    codigo: "RJ01",
    nome: "Rio de Janeiro",
    nomeIngles: "Rio de Janeiro",
    nomeEspanhol: "Río de Janeiro",
    nomeInternacionalizado: "RJ01 - Rio de Janeiro",
  },
  {
    id: 6,
    codigo: "MG01",
    nome: "Belo Horizonte",
    nomeIngles: "Belo Horizonte",
    nomeEspanhol: "Belo Horizonte",
    nomeInternacionalizado: "MG01 - Belo Horizonte",
  },
];

const filialSelecionada = ref<ServicoFilial | null>(null);

function criarServicoVazio(): Servico {
  return {
    id: 0,
    uuid: globalThis.crypto?.randomUUID?.() ?? `svc-${Date.now()}`,
    codigoServico: "",
    texto: "",
    textoIngles: "",
    textoEspanhol: "",
    nome: "",
    nomeIngles: "",
    nomeEspanhol: "",
    apenasGeor: false,
    filiais: [],
  };
}

const formulario = reactive<Servico>(criarServicoVazio());
const isNovo = computed(() => route.name === "torq-servico-novo");
const titulo = computed(() =>
  isNovo.value ? "Novo Serviço" : `Editar serviço ${formulario.codigoServico || ""}`,
);
const podeRemover = computed(() => !isNovo.value && Boolean(formulario.id));

const colunasFiliais = [
  { key: "codigo", label: "Código", width: "120px" },
  { key: "nome", label: "Nome" },
  { key: "nomeInternacionalizado", label: "Internacional", width: "220px" },
  { key: "acoes", label: "Ações", width: "140px" },
];

async function carregarServico() {
  carregando.value = true;
  erroCarregamento.value = null;
  try {
    if (isNovo.value) {
      Object.assign(formulario, criarServicoVazio());
      formulario.filiais = [];
      return;
    }
    const idParam = Number(route.params.id);
    if (Number.isNaN(idParam)) {
      throw new Error("Identificador inválido.");
    }
    await servicoStore.selecionar(idParam);
    if (servicoStore.selecionado) {
      Object.assign(formulario, JSON.parse(JSON.stringify(servicoStore.selecionado)));
    }
  } catch (error) {
    erroCarregamento.value = (error as Error).message;
  } finally {
    carregando.value = false;
  }
}

async function salvarServico() {
  try {
    carregando.value = true;
    const salvo = await servicoStore.salvar({ ...formulario });
    notifications?.success("Serviço salvo com sucesso.", "Serviços", 4000);
    if (isNovo.value && salvo) {
      router.replace({ name: "torq-servico-detalhe", params: { id: salvo.id } });
    }
  } catch (error) {
    notifications?.error((error as Error).message, "Erro ao salvar", 6000);
  } finally {
    carregando.value = false;
  }
}

async function removerServico() {
  if (!formulario.id) return;
  try {
    carregando.value = true;
    await servicoStore.remover(formulario.id);
    notifications?.success("Serviço removido.", "Serviços", 4000);
    router.push({ name: "torq-servicos" });
  } catch (error) {
    notifications?.error((error as Error).message, "Erro ao remover", 6000);
  } finally {
    carregando.value = false;
    dialogExclusaoAberto.value = false;
  }
}

function adicionarFilial() {
  if (!filialSelecionada.value) return;
  const jaExiste = formulario.filiais.some((filial) => filial.id === filialSelecionada.value?.id);
  if (!jaExiste && filialSelecionada.value) {
    formulario.filiais.push({ ...filialSelecionada.value });
  }
  filialSelecionada.value = null;
}

function removerFilial(id: number) {
  formulario.filiais = formulario.filiais.filter((filial) => filial.id !== id);
}

function voltar() {
  router.push({ name: "torq-servicos" });
}

watch(
  () => [route.params.id, route.name],
  () => {
    carregarServico();
  },
  { immediate: true },
);

onMounted(() => {
  if (!servicoStore.itens.length) {
    servicoStore.carregar();
  }
});
</script>

<template>
  <TorqToolbarCard
    :title="titulo"
    subtitle="Gerencie metadados e filiais que prestam o serviço"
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
        v-if="podeRemover"
        variant="danger"
        size="lg"
        :disabled="carregando"
        @click="dialogExclusaoAberto = true"
      >
        Remover
      </TorqBtn>
      <TorqBtn
        variant="primary"
        size="lg"
        :loading="carregando"
        @click="salvarServico"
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
          v-model="formulario.codigoServico"
          label="Código do serviço"
          required
        />
        <TorqInput
          v-model="formulario.nome"
          label="Nome"
          required
        />
        <TorqInput
          v-model="formulario.nomeIngles"
          label="Nome (EN)"
        />
        <TorqInput
          v-model="formulario.nomeEspanhol"
          label="Nome (ES)"
        />
        <TorqCheckbox
          v-model="formulario.apenasGeor"
          label="Disponível apenas para GEOR"
        />
        <TorqInput
          v-model="formulario.uuid"
          label="UUID"
          readonly
        />
      </section>

      <section class="grid gap-4 md:grid-cols-3">
        <TorqInput
          v-model="formulario.texto"
          label="Descrição"
        />
        <TorqInput
          v-model="formulario.textoIngles"
          label="Descrição (EN)"
        />
        <TorqInput
          v-model="formulario.textoEspanhol"
          label="Descrição (ES)"
        />
      </section>

      <section class="space-y-4">
        <div class="flex flex-col gap-4 md:flex-row md:items-end">
          <div class="flex-1">
            <TorqSelect
              v-model="filialSelecionada"
              :itens="filiaisCatalogo"
              item-text="nomeInternacionalizado"
              item-value="id"
              label="Adicionar filial"
              hint="Selecione uma filial disponível"
              clearable
            />
          </div>
          <TorqBtn
            variant="secondary"
            size="lg"
            class="whitespace-nowrap"
            @click="adicionarFilial"
          >
            Adicionar
          </TorqBtn>
        </div>

        <TorqTable
          title="Filiais"
          :columns="colunasFiliais"
          :items="formulario.filiais as unknown as Record<string, unknown>[]"
          search-placeholder="Buscar filial"
        >
          <template #actions>
            <p class="text-fg-secondary text-sm">
              {{ formulario.filiais.length }} filial(is) vinculada(s)
            </p>
          </template>

          <template #cell-acoes="{ row }">
            <TorqBtn
              variant="ghost"
              size="sm"
              @click="removerFilial(row.id)"
            >
              Remover
            </TorqBtn>
          </template>
        </TorqTable>
      </section>
    </div>
  </TorqToolbarCard>

  <TorqDialogWrapper
    v-model="dialogExclusaoAberto"
    title="Remover serviço"
    description="Tem certeza que deseja remover este serviço do mock?"
    confirm-label="Remover"
    cancel-label="Cancelar"
    confirm-variant="danger"
    :loading="carregando"
    @confirm="removerServico"
  >
    <p class="text-fg-secondary text-sm">
      {{ formulario.nome }}
    </p>
  </TorqDialogWrapper>
</template>
