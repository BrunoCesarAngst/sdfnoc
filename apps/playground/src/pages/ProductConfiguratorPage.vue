<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { TorqProductConfigurator, getGlobalNotifications, type ConfiguratorStep } from "@torq/ds";
import type { ProductConfig } from "@/types/product-config";
import { generateProductConfig } from "@/mocks/product-config.mock";

const router = useRouter();
const notifications = getGlobalNotifications();

// Dados do produto mockados
const productConfig = ref<ProductConfig>(generateProductConfig());

// Configuração das etapas do configurador
const steps: ConfiguratorStep[] = [
  {
    id: "basico",
    nome: "Dados Básicos",
    icon: "mdi:information",
    description: "Informações gerais do produto",
    sections: [
      {
        id: "identificacao",
        title: "Identificação",
        description: "Dados principais de identificação do produto",
        layout: "grid",
        columns: 2,
        fields: [
          {
            id: "nome",
            type: "text",
            label: "Nome do Produto",
            path: "nome",
            required: true,
            hint: "Nome comercial do produto",
          },
          {
            id: "sku",
            type: "text",
            label: "SKU",
            path: "sku",
            required: true,
            hint: "Código SKU único",
          },
          {
            id: "descricao",
            type: "text",
            label: "Descrição",
            path: "descricao",
            hint: "Descrição detalhada do produto",
          },
          {
            id: "status",
            type: "select",
            label: "Status",
            path: "status",
            required: true,
            options: [
              { label: "Rascunho", value: "rascunho" },
              { label: "Em Revisão", value: "em_revisao" },
              { label: "Aprovado", value: "aprovado" },
              { label: "Obsoleto", value: "obsoleto" },
            ],
          },
        ],
      },
      {
        id: "responsavel",
        title: "Responsável",
        description: "Informações do responsável pela configuração",
        layout: "grid",
        columns: 3,
        fields: [
          {
            id: "responsavel-nome",
            type: "text",
            label: "Nome",
            path: "responsavel.nome",
            required: true,
          },
          {
            id: "responsavel-email",
            type: "text",
            label: "E-mail",
            path: "responsavel.email",
            required: true,
            pattern: "^[^@]+@[^@]+\\.[^@]+$",
          },
          {
            id: "responsavel-departamento",
            type: "text",
            label: "Departamento",
            path: "responsavel.departamento",
            required: true,
          },
        ],
      },
      {
        id: "cliente",
        title: "Cliente (Opcional)",
        description: "Informações do cliente, se aplicável",
        layout: "grid",
        columns: 3,
        fields: [
          {
            id: "cliente-nome",
            type: "text",
            label: "Nome do Cliente",
            path: "cliente.nome",
          },
          {
            id: "cliente-cnpj",
            type: "text",
            label: "CNPJ",
            path: "cliente.cnpj",
          },
          {
            id: "cliente-projeto",
            type: "text",
            label: "Projeto",
            path: "cliente.projeto",
          },
        ],
      },
    ],
    validation: {
      requiredFields: ["nome", "sku", "responsavel.nome", "responsavel.email"],
    },
  },
  {
    id: "modulos",
    nome: "Módulos",
    icon: "mdi:package-variant",
    description: "Componentes que compõem o produto",
    sections: [
      {
        id: "mecanicos",
        title: "Componentes Mecânicos",
        description: "Peças estruturais e mecânicas",
        layout: "column",
        fields: [
          {
            id: "lista-mecanicos",
            type: "list",
            label: "Componentes Mecânicos",
            path: "modulos.mecanicos",
            config: {
              itemType: "mechanical",
            },
          },
        ],
      },
      {
        id: "eletricos",
        title: "Componentes Elétricos",
        description: "Sistemas e componentes elétricos",
        layout: "column",
        fields: [
          {
            id: "lista-eletricos",
            type: "list",
            label: "Componentes Elétricos",
            path: "modulos.eletricos",
            config: {
              itemType: "electrical",
            },
          },
        ],
      },
      {
        id: "hidraulicos",
        title: "Componentes Hidráulicos",
        description: "Sistemas e componentes hidráulicos",
        layout: "column",
        fields: [
          {
            id: "lista-hidraulicos",
            type: "list",
            label: "Componentes Hidráulicos",
            path: "modulos.hidraulicos",
            config: {
              itemType: "hydraulic",
            },
          },
        ],
      },
    ],
  },
  {
    id: "resumo",
    nome: "Resumo",
    icon: "mdi:check-circle",
    description: "Revisão e totalizadores da configuração",
    sections: [
      {
        id: "totais",
        title: "Totalizadores",
        description: "Valores calculados automaticamente",
        layout: "grid",
        columns: 3,
        fields: [
          {
            id: "custo-total",
            type: "money",
            label: "Custo Total (BRL)",
            path: "custoTotalBRL",
            disabled: true,
            hint: "Soma dos custos de todos os componentes",
          },
          {
            id: "peso-total",
            type: "number",
            label: "Peso Total (kg)",
            path: "pesoTotalKg",
            disabled: true,
            hint: "Soma dos pesos de todos os componentes",
          },
          {
            id: "prazo-entrega",
            type: "number",
            label: "Prazo de Entrega (dias)",
            path: "prazoEntregaDias",
            disabled: true,
            hint: "Maior prazo entre todos os componentes",
          },
        ],
      },
      {
        id: "observacoes",
        title: "Observações",
        layout: "column",
        fields: [
          {
            id: "observacoes-texto",
            type: "text",
            label: "Observações Adicionais",
            path: "observacoes",
            hint: "Informações adicionais sobre a configuração",
          },
        ],
      },
    ],
  },
];

// Handlers
async function handleSave(): Promise<void> {
  notifications?.success("Configuração salva com sucesso!", "Sucesso", 4000);
  // Aqui você faria a chamada para a API
  await new Promise((resolve) => setTimeout(resolve, 1000));
}

function handleCancel(): void {
  router.push("/");
}

function handleStepChange(): void {
  // Callback opcional para mudanças de etapa
}
</script>

<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <TorqProductConfigurator
        v-model="productConfig"
        :steps="steps"
        mode="create"
        :allow-free-navigation="true"
        :validate-on-next="true"
        title="Configurador de Produto Industrial"
        @save="handleSave"
        @cancel="handleCancel"
        @step-change="handleStepChange"
      />
    </div>
  </div>
</template>

<style scoped>
/* Estilos específicos da página se necessário */
</style>
