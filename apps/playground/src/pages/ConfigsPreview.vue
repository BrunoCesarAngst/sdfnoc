<template>
  <div class="space-y-6">
    <!-- Cabeçalho da Página -->
    <div>
      <h1 class="mb-2 text-3xl font-bold text-gray-900 dark:text-gray-100">
        Configurações de Produtos
      </h1>
      <p class="text-gray-600 dark:text-gray-400">
        Preview de configurações industriais com validação
      </p>
    </div>

    <!-- Loading -->
    <div
      v-if="loading"
      class="flex flex-col items-center justify-center space-y-4 py-16"
    >
      <TorqIcon
        icon="mdi:loading"
        class="animate-spin text-blue-600 dark:text-blue-400"
        size="48"
      />
      <p class="text-lg text-gray-600 dark:text-gray-400">Carregando configurações...</p>
    </div>

    <!-- Erro -->
    <TorqAlert
      v-if="error"
      variant="error"
    >
      {{ error }}
    </TorqAlert>

    <!-- Estado vazio -->
    <TorqCard
      v-if="!loading && configs.length === 0 && !error"
      padding="lg"
    >
      <div class="flex flex-col items-center justify-center space-y-4 py-12">
        <TorqIcon
          icon="mdi:package-variant-closed"
          size="64"
          class="text-gray-400 dark:text-gray-500"
        />
        <p class="text-lg font-medium text-gray-900 dark:text-gray-100">
          Nenhuma configuração encontrada
        </p>
        <p class="text-sm text-gray-600 dark:text-gray-400">
          Não há configurações de produtos disponíveis no momento.
        </p>
        <TorqBtn
          variant="primary"
          @click="carregarConfigs"
        >
          <TorqIcon
            icon="mdi:refresh"
            size="18"
            class="mr-2"
          />
          Tentar Novamente
        </TorqBtn>
      </div>
    </TorqCard>

    <!-- Estatísticas -->
    <div
      v-if="!loading && configs.length > 0"
      class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
    >
      <TorqCard padding="md">
        <div class="flex items-start justify-between">
          <div class="space-y-1">
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Total Configurações</p>
            <p class="text-3xl font-bold text-gray-900 dark:text-gray-100">{{ configs.length }}</p>
          </div>
          <div class="rounded-lg bg-blue-100 p-2 dark:bg-blue-900/30">
            <TorqIcon
              icon="mdi:file-document-multiple"
              size="24"
              class="text-blue-600 dark:text-blue-400"
            />
          </div>
        </div>
      </TorqCard>

      <TorqCard padding="md">
        <div class="flex items-start justify-between">
          <div class="space-y-1">
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Custo Médio</p>
            <p class="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {{ formatCurrencyBRL(custoMedio) }}
            </p>
          </div>
          <div class="rounded-lg bg-green-100 p-2 dark:bg-green-900/30">
            <TorqIcon
              icon="mdi:currency-usd"
              size="24"
              class="text-green-600 dark:text-green-400"
            />
          </div>
        </div>
      </TorqCard>

      <TorqCard padding="md">
        <div class="flex items-start justify-between">
          <div class="space-y-1">
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Peso Médio</p>
            <p class="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {{ formatPesoKg(pesoMedio) }}
            </p>
          </div>
          <div class="rounded-lg bg-yellow-100 p-2 dark:bg-yellow-900/30">
            <TorqIcon
              icon="mdi:weight"
              size="24"
              class="text-yellow-600 dark:text-yellow-400"
            />
          </div>
        </div>
      </TorqCard>

      <TorqCard padding="md">
        <div class="flex items-start justify-between">
          <div class="space-y-1">
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Prazo Médio</p>
            <p class="text-3xl font-bold text-gray-900 dark:text-gray-100">{{ prazoMedio }}</p>
            <p class="text-xs text-gray-600 dark:text-gray-400">dias</p>
          </div>
          <div class="rounded-lg bg-cyan-100 p-2 dark:bg-cyan-900/30">
            <TorqIcon
              icon="mdi:clock-outline"
              size="24"
              class="text-cyan-600 dark:text-cyan-400"
            />
          </div>
        </div>
      </TorqCard>
    </div>

    <!-- Tabela de Configurações -->
    <TorqCard
      v-if="!loading && configs.length > 0"
      title="Lista de Configurações"
      padding="none"
    >
      <div class="p-4">
        <TorqDataTable
          :columns="columns"
          :data="configs"
          :rows-per-page="10"
          :enable-search="true"
          :enable-pagination="true"
          search-placeholder="Buscar por nome, SKU ou responsável..."
        >
          <template #cell-nome="{ row }">
            <div class="font-medium">{{ row.nome }}</div>
            <div class="text-sm text-gray-500">{{ row.sku }}</div>
          </template>

          <template #cell-status="{ row }">
            <TorqChip :variant="getStatusVariant(row.status)">
              {{ getStatusLabel(row.status) }}
            </TorqChip>
          </template>

          <template #cell-custoTotalBRL="{ row }">
            {{ formatCurrencyBRL(row.custoTotalBRL) }}
          </template>

          <template #cell-pesoTotalKg="{ row }">
            {{ formatPesoKg(row.pesoTotalKg) }}
          </template>

          <template #cell-prazoEntregaDias="{ row }"> {{ row.prazoEntregaDias }} dias </template>

          <template #cell-acoes="{ row }">
            <div class="flex gap-2">
              <TorqBtn
                variant="primary"
                size="sm"
                @click="verDetalhes(row)"
              >
                <TorqIcon
                  icon="mdi:eye"
                  size="16"
                  class="mr-1"
                />
                Detalhes
              </TorqBtn>
              <TorqBtn
                variant="secondary"
                size="sm"
                @click="validarConfig(row)"
              >
                <TorqIcon
                  icon="mdi:check-decagram"
                  size="16"
                  class="mr-1"
                />
                Validar
              </TorqBtn>
            </div>
          </template>
        </TorqDataTable>
      </div>
    </TorqCard>

    <!-- Dialog de Detalhes -->
    <TorqDialog
      v-model="dialogDetalhes"
      titulo="Detalhes da Configuração"
      width="90vw"
      :height="'85vh'"
      :show-actions="false"
    >
      <div
        v-if="configSelecionada"
        class="max-h-[calc(85vh-180px)] space-y-4 overflow-y-auto pr-2"
      >
        <!-- Informações Gerais -->
        <TorqSection title="Informações Gerais">
          <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <TorqCard
              class="border border-gray-200 dark:border-gray-700"
              padding="sm"
            >
              <div class="space-y-1">
                <div
                  class="flex items-center gap-2 text-xs font-medium text-gray-600 dark:text-gray-400"
                >
                  <TorqIcon
                    icon="mdi:file-document"
                    size="14"
                  />
                  <span>Nome</span>
                </div>
                <div class="text-sm font-medium text-gray-900 dark:text-gray-100">
                  {{ configSelecionada.nome }}
                </div>
              </div>
            </TorqCard>

            <TorqCard
              class="border border-gray-200 dark:border-gray-700"
              padding="sm"
            >
              <div class="space-y-1">
                <div
                  class="flex items-center gap-2 text-xs font-medium text-gray-600 dark:text-gray-400"
                >
                  <TorqIcon
                    icon="mdi:barcode-scan"
                    size="14"
                  />
                  <span>SKU</span>
                </div>
                <div class="font-mono text-sm font-medium text-gray-900 dark:text-gray-100">
                  {{ configSelecionada.sku }}
                </div>
              </div>
            </TorqCard>

            <TorqCard
              class="border border-gray-200 dark:border-gray-700"
              padding="sm"
            >
              <div class="space-y-1.5">
                <div
                  class="flex items-center gap-2 text-xs font-medium text-gray-600 dark:text-gray-400"
                >
                  <TorqIcon
                    icon="mdi:flag"
                    size="14"
                  />
                  <span>Status</span>
                </div>
                <TorqChip
                  :variant="getStatusVariant(configSelecionada.status)"
                  size="sm"
                >
                  {{ getStatusLabel(configSelecionada.status) }}
                </TorqChip>
              </div>
            </TorqCard>

            <TorqCard
              class="border border-gray-200 dark:border-gray-700"
              padding="sm"
            >
              <div class="space-y-1">
                <div
                  class="flex items-center gap-2 text-xs font-medium text-gray-600 dark:text-gray-400"
                >
                  <TorqIcon
                    icon="mdi:tag"
                    size="14"
                  />
                  <span>Versão</span>
                </div>
                <div class="font-mono text-sm font-medium text-gray-900 dark:text-gray-100">
                  {{ configSelecionada.versao }}
                </div>
              </div>
            </TorqCard>

            <TorqCard
              class="border border-gray-200 dark:border-gray-700"
              padding="sm"
            >
              <div class="space-y-1">
                <div
                  class="flex items-center gap-2 text-xs font-medium text-gray-600 dark:text-gray-400"
                >
                  <TorqIcon
                    icon="mdi:account"
                    size="14"
                  />
                  <span>Responsável</span>
                </div>
                <div class="text-sm font-medium text-gray-900 dark:text-gray-100">
                  {{ configSelecionada.responsavel.nome }}
                </div>
                <div class="text-xs text-gray-600 dark:text-gray-400">
                  {{ configSelecionada.responsavel.email }}
                </div>
              </div>
            </TorqCard>

            <TorqCard
              class="border border-gray-200 dark:border-gray-700"
              padding="sm"
            >
              <div class="space-y-1">
                <div
                  class="flex items-center gap-2 text-xs font-medium text-gray-600 dark:text-gray-400"
                >
                  <TorqIcon
                    icon="mdi:office-building"
                    size="14"
                  />
                  <span>Departamento</span>
                </div>
                <div class="text-sm font-medium text-gray-900 dark:text-gray-100">
                  {{ configSelecionada.responsavel.departamento }}
                </div>
              </div>
            </TorqCard>
          </div>
        </TorqSection>

        <!-- Módulos -->
        <TorqSection title="Módulos">
          <div class="space-y-4">
            <!-- Mecânicos -->
            <div>
              <div class="mb-3 flex items-center gap-2">
                <TorqIcon
                  icon="mdi:cog"
                  size="20"
                  class="text-primary"
                />
                <h4 class="font-semibold text-gray-900 dark:text-gray-100">
                  Componentes Mecânicos ({{ configSelecionada.modulos.mecanicos.length }})
                </h4>
              </div>
              <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
                <TorqCard
                  v-for="mec in configSelecionada.modulos.mecanicos"
                  :key="mec.id"
                  class="border border-gray-200 dark:border-gray-700"
                  padding="sm"
                >
                  <div class="space-y-1.5">
                    <p class="text-sm font-medium text-gray-900 dark:text-gray-100">
                      {{ mec.nome }}
                    </p>
                    <div
                      class="grid grid-cols-2 gap-x-3 gap-y-1 text-xs text-gray-600 dark:text-gray-400"
                    >
                      <div><span class="font-medium">Material:</span> {{ mec.material }}</div>
                      <div><span class="font-medium">Acabamento:</span> {{ mec.acabamento }}</div>
                      <div>
                        <span class="font-medium">Peso:</span> {{ formatPesoKg(mec.pesoKg) }}
                      </div>
                      <div>
                        <span class="font-medium">Custo:</span>
                        {{ formatCurrencyBRL(mec.custoUnitarioBRL) }}
                      </div>
                    </div>
                  </div>
                </TorqCard>
              </div>
            </div>

            <!-- Elétricos -->
            <div>
              <div class="mb-3 flex items-center gap-2">
                <TorqIcon
                  icon="mdi:lightning-bolt"
                  size="20"
                  class="text-yellow-500"
                />
                <h4 class="font-semibold text-gray-900 dark:text-gray-100">
                  Componentes Elétricos ({{ configSelecionada.modulos.eletricos.length }})
                </h4>
              </div>
              <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
                <TorqCard
                  v-for="ele in configSelecionada.modulos.eletricos"
                  :key="ele.id"
                  class="border border-gray-200 dark:border-gray-700"
                  padding="sm"
                >
                  <div class="space-y-1.5">
                    <p class="text-sm font-medium text-gray-900 dark:text-gray-100">
                      {{ ele.nome }}
                    </p>
                    <div
                      class="grid grid-cols-2 gap-x-3 gap-y-1 text-xs text-gray-600 dark:text-gray-400"
                    >
                      <div><span class="font-medium">Tensão:</span> {{ ele.tensaoV }}V</div>
                      <div><span class="font-medium">Corrente:</span> {{ ele.correnteA }}A</div>
                      <div><span class="font-medium">Fase:</span> {{ ele.fase }}</div>
                      <div><span class="font-medium">Grau IP:</span> {{ ele.grauProtecaoIP }}</div>
                    </div>
                  </div>
                </TorqCard>
              </div>
            </div>

            <!-- Hidráulicos -->
            <div>
              <div class="mb-3 flex items-center gap-2">
                <TorqIcon
                  icon="mdi:water"
                  size="20"
                  class="text-cyan-500"
                />
                <h4 class="font-semibold text-gray-900 dark:text-gray-100">
                  Componentes Hidráulicos ({{ configSelecionada.modulos.hidraulicos.length }})
                </h4>
              </div>
              <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
                <TorqCard
                  v-for="hid in configSelecionada.modulos.hidraulicos"
                  :key="hid.id"
                  class="border border-gray-200 dark:border-gray-700"
                  padding="sm"
                >
                  <div class="space-y-1.5">
                    <p class="text-sm font-medium text-gray-900 dark:text-gray-100">
                      {{ hid.nome }}
                    </p>
                    <div
                      class="grid grid-cols-2 gap-x-3 gap-y-1 text-xs text-gray-600 dark:text-gray-400"
                    >
                      <div>
                        <span class="font-medium">Pressão:</span> {{ hid.pressaoNominalBar }}/{{
                          hid.pressaoMaxBar
                        }}
                        bar
                      </div>
                      <div><span class="font-medium">Vazão:</span> {{ hid.vazaoLPM }} L/min</div>
                      <div><span class="font-medium">Conexão:</span> {{ hid.conexao }}</div>
                      <div><span class="font-medium">Vedação:</span> {{ hid.materialVedacao }}</div>
                    </div>
                  </div>
                </TorqCard>
              </div>
            </div>
          </div>
        </TorqSection>

        <!-- BOM Resumido -->
        <TorqSection title="BOM - Lista de Materiais">
          <div class="space-y-2">
            <TorqCard
              v-for="item in configSelecionada.bom.slice(0, 5)"
              :key="item.id"
              class="border border-gray-200 dark:border-gray-700"
              padding="sm"
            >
              <div class="flex items-start justify-between gap-4">
                <div class="flex-1 space-y-1">
                  <p class="text-sm font-medium text-gray-900 dark:text-gray-100">
                    {{ item.descricao }}
                  </p>
                  <div class="flex items-center gap-3 text-xs text-gray-600 dark:text-gray-400">
                    <span
                      ><TorqIcon
                        icon="mdi:barcode"
                        size="12"
                        class="inline"
                      />
                      {{ item.codigo }}</span
                    >
                    <span
                      ><TorqIcon
                        icon="mdi:package-variant"
                        size="12"
                        class="inline"
                      />
                      {{ item.quantidade }} {{ item.unidade }}</span
                    >
                  </div>
                </div>
                <div class="space-y-1 text-right">
                  <p class="text-sm font-semibold text-gray-900 dark:text-gray-100">
                    {{ formatCurrencyBRL(item.custoTotalBRL) }}
                  </p>
                  <p class="text-xs text-gray-600 dark:text-gray-400">{{ item.fornecedor }}</p>
                </div>
              </div>
            </TorqCard>
            <TorqAlert
              v-if="configSelecionada.bom.length > 5"
              variant="info"
              class="mt-2"
            >
              <div class="flex items-center gap-2 text-sm">
                <TorqIcon
                  icon="mdi:information"
                  size="16"
                />
                <span
                  >Exibindo 5 de {{ configSelecionada.bom.length }} itens. Exporte o BOM completo
                  para ver todos.</span
                >
              </div>
            </TorqAlert>
          </div>
        </TorqSection>
      </div>

      <!-- Footer com botões de ação -->
      <template #footer>
        <div class="flex flex-col items-center justify-between gap-3 sm:flex-row">
          <TorqBtn
            variant="ghost"
            size="sm"
            @click="dialogDetalhes = false"
          >
            <TorqIcon
              icon="mdi:close"
              size="16"
              class="mr-2"
            />
            Fechar
          </TorqBtn>
          <div class="flex flex-col gap-3 sm:flex-row">
            <TorqBtn
              variant="secondary"
              size="sm"
              @click="exportarBOM(configSelecionada)"
            >
              <TorqIcon
                icon="mdi:download"
                size="16"
                class="mr-2"
              />
              Exportar BOM
            </TorqBtn>
            <TorqBtn
              variant="primary"
              size="sm"
              @click="validarConfig(configSelecionada)"
            >
              <TorqIcon
                icon="mdi:check-circle"
                size="16"
                class="mr-2"
              />
              Validar Configuração
            </TorqBtn>
          </div>
        </div>
      </template>
    </TorqDialog>

    <!-- Dialog de Validação -->
    <TorqDialog
      v-model="dialogValidacao"
      titulo="Resultado da Validação"
      width="600px"
    >
      <div
        v-if="resultadoValidacao"
        class="space-y-4"
      >
        <TorqAlert :variant="resultadoValidacao.valid ? 'success' : 'warning'">
          <div class="flex items-center gap-3">
            <TorqIcon
              :icon="resultadoValidacao.valid ? 'mdi:check-circle' : 'mdi:alert'"
              size="24"
              :class="resultadoValidacao.valid ? 'text-success' : 'text-warning'"
            />
            <div>
              <template v-if="resultadoValidacao.valid">
                <p class="font-semibold">Configuração válida!</p>
                <p class="text-sm">Nenhum erro ou aviso encontrado.</p>
              </template>
              <template v-else>
                <p class="font-semibold">Atenção: Problemas detectados</p>
                <p class="text-sm">
                  Foram encontrados {{ resultadoValidacao.errors.length }} problemas na
                  configuração.
                </p>
              </template>
            </div>
          </div>
        </TorqAlert>

        <div
          v-if="!resultadoValidacao.valid"
          class="space-y-2"
        >
          <TorqCard
            v-for="(erro, index) in resultadoValidacao.errors"
            :key="index"
            class="border-l-4 border-yellow-500"
            padding="md"
          >
            <div class="flex items-start gap-3">
              <TorqIcon
                :icon="erro.includes('Erro') ? 'mdi:close-circle' : 'mdi:alert-circle'"
                size="20"
                :class="
                  erro.includes('Erro')
                    ? 'text-red-600 dark:text-red-400'
                    : 'text-yellow-600 dark:text-yellow-400'
                "
                class="mt-0.5 shrink-0"
              />
              <p class="text-sm text-gray-900 dark:text-gray-100">{{ erro }}</p>
            </div>
          </TorqCard>
        </div>
      </div>
    </TorqDialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import {
  TorqCard,
  TorqDataTable,
  TorqBtn,
  TorqChip,
  TorqDialog,
  TorqSection,
  TorqAlert,
  TorqIcon,
  logger,
  type DataTableColumn,
} from "@torq/ds";
import type { ProductConfig } from "@/types";
import type { ValidationResult } from "@/mocks/validate-config";
import { formatCurrencyBRL, formatPesoKg } from "@/utils/format";
import { downloadBomJSON } from "@/utils/export-bom";

const configs = ref<ProductConfig[]>([]);
const loading = ref(true);
const error = ref<string | null>(null);
const configSelecionada = ref<ProductConfig | null>(null);
const dialogDetalhes = ref(false);
const dialogValidacao = ref(false);
const resultadoValidacao = ref<ValidationResult | null>(null);

// Colunas da tabela
const columns: DataTableColumn[] = [
  { key: "nome", label: "Nome / SKU", sortable: true },
  { key: "status", label: "Status", sortable: true },
  { key: "custoTotalBRL", label: "Custo Total", sortable: true },
  { key: "pesoTotalKg", label: "Peso Total", sortable: true },
  { key: "prazoEntregaDias", label: "Prazo", sortable: true },
  { key: "responsavel.nome", label: "Responsável", sortable: true },
  { key: "acoes", label: "Ações", sortable: false },
];

// Estatísticas calculadas
const custoMedio = computed(() => {
  if (configs.value.length === 0) return 0;
  return (
    configs.value.reduce((sum: number, c: ProductConfig) => sum + c.custoTotalBRL, 0) /
    configs.value.length
  );
});

const pesoMedio = computed(() => {
  if (configs.value.length === 0) return 0;
  return (
    configs.value.reduce((sum: number, c: ProductConfig) => sum + c.pesoTotalKg, 0) /
    configs.value.length
  );
});

const prazoMedio = computed(() => {
  if (configs.value.length === 0) return 0;
  return Math.round(
    configs.value.reduce((sum: number, c: ProductConfig) => sum + c.prazoEntregaDias, 0) /
      configs.value.length,
  );
});

// Funções utilitárias
function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    rascunho: "Rascunho",
    em_revisao: "Em Revisão",
    aprovado: "Aprovado",
    obsoleto: "Obsoleto",
  };
  return labels[status] || status;
}

function getStatusVariant(status: string): "default" | "success" | "warning" | "error" {
  const variants: Record<string, "default" | "success" | "warning" | "error"> = {
    rascunho: "default",
    em_revisao: "warning",
    aprovado: "success",
    obsoleto: "error",
  };
  return variants[status] || "default";
}

// Carregar configurações
async function carregarConfigs() {
  try {
    loading.value = true;
    error.value = null;

    const response = await globalThis.fetch("/api/configs", {
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      const text = await response.text();
      throw new Error(
        `Erro ao carregar configurações: ${response.status} ${response.statusText}. Resposta: ${text.substring(0, 100)}`,
      );
    }

    const contentType = response.headers.get("content-type");
    if (!contentType || !contentType.includes("application/json")) {
      const text = await response.text();
      throw new Error(
        `Resposta não é JSON. Content-Type: ${contentType}. Resposta: ${text.substring(0, 200)}`,
      );
    }

    const data = await response.json();
    configs.value = data;
  } catch (err) {
    error.value = err instanceof Error ? err.message : "Erro desconhecido";
    logger.error(
      "Erro ao carregar configurações",
      err instanceof Error ? err : new Error(String(err)),
    );
  } finally {
    loading.value = false;
  }
}

// Ver detalhes
function verDetalhes(config: ProductConfig) {
  configSelecionada.value = config;
  dialogDetalhes.value = true;
}

// Validar configuração
async function validarConfig(config: ProductConfig) {
  try {
    const response = await globalThis.fetch("/api/validate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(config),
    });
    if (!response.ok) {
      throw new Error(`Erro ao validar: ${response.statusText}`);
    }
    resultadoValidacao.value = await response.json();
    dialogValidacao.value = true;
  } catch (err) {
    error.value = err instanceof Error ? err.message : "Erro ao validar";
  }
}

// Exportar BOM
function exportarBOM(config: ProductConfig) {
  downloadBomJSON(config);
}

// Carregar ao montar
onMounted(async () => {
  // Aguardar um pouco para garantir que o MSW esteja pronto
  await new Promise((resolve) => setTimeout(resolve, 100));
  carregarConfigs();
});
</script>
