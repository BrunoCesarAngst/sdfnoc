<script setup lang="ts">
import { ref, computed, watch } from "vue";
import {
  TorqCard,
  TorqBtn,
  TorqSection,
  TorqBreadcrumb,
  TorqInput,
  TorqSwitch,
  TorqIcon,
  getGlobalNotifications,
} from "@torq/ds";

// Sistema de notificações - usando instância global para funcionar com o container do AppLayout
// IMPORTANTE: getGlobalNotifications() retorna a mesma instância criada no AppLayout
const notifications = getGlobalNotifications();

// Função de teste para verificar se as notificações funcionam
const testarNotificacao = () => {
  // eslint-disable-next-line no-console
  console.log("🔔 Testando notificação...");
  // eslint-disable-next-line no-console
  console.log("📦 Instância de notificações:", notifications);
  // eslint-disable-next-line no-console
  console.log("📋 Notificações antes:", notifications.notifications.value);

  const id = notifications.success("Notificação de teste funcionando!", "Teste", 5000);

  // eslint-disable-next-line no-console
  console.log("✅ ID da notificação criada:", id);
  // eslint-disable-next-line no-console
  console.log("📋 Notificações depois:", notifications.notifications.value);
  // eslint-disable-next-line no-console
  console.log("📊 Total de notificações:", notifications.notifications.value.length);
};

// ============================================
// CONFIGURADOR DE PRODUTO - NOTEBOOK
// ============================================

interface Acessorio {
  id: string;
  nome: string;
  preco: number;
  selecionado: boolean;
}

interface Configuracao {
  modelo: string;
  processador: string;
  memoria: string;
  armazenamento: string;
  placaVideo: string;
  garantia: number;
  acessorios: Acessorio[];
}

const configuracao = ref<Configuracao>({
  modelo: "",
  processador: "",
  memoria: "",
  armazenamento: "",
  placaVideo: "",
  garantia: 12,
  acessorios: [],
});

const acessoriosDisponiveis = ref<Acessorio[]>([
  { id: "mouse", nome: "Mouse Gamer", preco: 150, selecionado: false },
  { id: "teclado", nome: "Teclado Mecânico", preco: 350, selecionado: false },
  { id: "webcam", nome: "Webcam HD", preco: 280, selecionado: false },
  { id: "headset", nome: "Headset com Microfone", preco: 420, selecionado: false },
  { id: "suporte", nome: "Suporte Ergonômico", preco: 180, selecionado: false },
]);

const modelos = [
  { value: "basic", label: "Notebook Básico", precoBase: 2500 },
  { value: "pro", label: "Notebook Profissional", precoBase: 4500 },
  { value: "gamer", label: "Notebook Gamer", precoBase: 7500 },
];

const processadores = [
  { value: "i5", label: "Intel Core i5", preco: 0 },
  { value: "i7", label: "Intel Core i7", preco: 800 },
  { value: "i9", label: "Intel Core i9", preco: 1500 },
  { value: "ryzen5", label: "AMD Ryzen 5", preco: 0 },
  { value: "ryzen7", label: "AMD Ryzen 7", preco: 700 },
];

const memorias = [
  { value: "8gb", label: "8GB RAM", preco: 0 },
  { value: "16gb", label: "16GB RAM", preco: 400 },
  { value: "32gb", label: "32GB RAM", preco: 900 },
];

const armazenamentos = [
  { value: "256gb", label: "256GB SSD", preco: 0 },
  { value: "512gb", label: "512GB SSD", preco: 300 },
  { value: "1tb", label: "1TB SSD", preco: 600 },
  { value: "2tb", label: "2TB SSD", preco: 1200 },
];

const placasVideo = [
  { value: "integrada", label: "Placa Integrada", preco: 0 },
  { value: "gtx1650", label: "NVIDIA GTX 1650", preco: 800 },
  { value: "rtx3050", label: "NVIDIA RTX 3050", preco: 1500 },
  { value: "rtx4060", label: "NVIDIA RTX 4060", preco: 2200 },
];

const salvando = ref(false);

// Preço total calculado
const precoTotal = computed(() => {
  let total = 0;

  // Preço base do modelo
  const modeloSelecionado = modelos.find((m) => m.value === configuracao.value.modelo);
  if (modeloSelecionado) {
    total += modeloSelecionado.precoBase;
  }

  // Processador
  const proc = processadores.find((p) => p.value === configuracao.value.processador);
  if (proc) total += proc.preco;

  // Memória
  const mem = memorias.find((m) => m.value === configuracao.value.memoria);
  if (mem) total += mem.preco;

  // Armazenamento
  const arm = armazenamentos.find((a) => a.value === configuracao.value.armazenamento);
  if (arm) total += arm.preco;

  // Placa de vídeo
  const gpu = placasVideo.find((p) => p.value === configuracao.value.placaVideo);
  if (gpu) total += gpu.preco;

  // Garantia estendida
  if (configuracao.value.garantia > 12) {
    total += (configuracao.value.garantia - 12) * 150;
  }

  // Acessórios
  acessoriosDisponiveis.value.forEach((acessorio: Acessorio) => {
    if (acessorio.selecionado) {
      total += acessorio.preco;
    }
  });

  return total;
});

// Validação de compatibilidade
const validarCompatibilidade = () => {
  const problemas: string[] = [];

  // Notebook Gamer precisa de placa de vídeo dedicada
  if (configuracao.value.modelo === "gamer" && configuracao.value.placaVideo === "integrada") {
    problemas.push("Notebook Gamer requer placa de vídeo dedicada");
  }

  // Processador i9 precisa de pelo menos 16GB RAM
  if (configuracao.value.processador === "i9" && configuracao.value.memoria === "8gb") {
    problemas.push("Processador i9 recomenda pelo menos 16GB de RAM");
  }

  // RTX 4060 precisa de pelo menos 16GB RAM
  if (configuracao.value.placaVideo === "rtx4060" && configuracao.value.memoria === "8gb") {
    problemas.push("RTX 4060 recomenda pelo menos 16GB de RAM para melhor performance");
  }

  return problemas;
};

// Watch para validações em tempo real
watch(
  () => [configuracao.value.modelo, configuracao.value.placaVideo],
  () => {
    const problemas = validarCompatibilidade();
    if (problemas.length > 0 && configuracao.value.modelo && configuracao.value.placaVideo) {
      notifications.warning(problemas[0], "Aviso de Compatibilidade", 6000);
    }
  },
);

watch(
  () => [configuracao.value.processador, configuracao.value.memoria],
  () => {
    const problemas = validarCompatibilidade();
    if (problemas.length > 0 && configuracao.value.processador && configuracao.value.memoria) {
      const problema = problemas.find((p) => p.includes("RAM") || p.includes("i9"));
      if (problema) {
        notifications.warning(problema, "Recomendação de Hardware", 5000);
      }
    }
  },
);

// ============================================
// AÇÕES DO CONFIGURADOR
// ============================================

// Selecionar modelo
const selecionarModelo = (modelo: string) => {
  configuracao.value.modelo = modelo;

  // Resetar configurações incompatíveis
  if (modelo === "basic") {
    configuracao.value.placaVideo = "integrada";
    notifications.info(
      "Modelo básico selecionado. Placa de vídeo ajustada para integrada.",
      "Configuração Ajustada",
      4000,
    );
  } else if (modelo === "gamer") {
    if (configuracao.value.placaVideo === "integrada") {
      configuracao.value.placaVideo = "gtx1650";
      notifications.warning(
        "Placa de vídeo ajustada para GTX 1650 (mínimo para modelo gamer)",
        "Ajuste Automático",
        5000,
      );
    }
  }

  notifications.success(
    `Modelo ${modelos.find((m) => m.value === modelo)?.label} selecionado!`,
    "Modelo Selecionado",
    3000,
  );
};

// Calcular preço
const calcularPreco = () => {
  if (!configuracao.value.modelo) {
    notifications.error(
      "Por favor, selecione um modelo primeiro.",
      "Configuração Incompleta",
      4000,
    );
    return;
  }

  const problemas = validarCompatibilidade();
  if (problemas.length > 0) {
    notifications.warning(
      `Atenção: ${problemas.length} problema(s) de compatibilidade detectado(s).`,
      "Verifique a Configuração",
      6000,
    );
  } else {
    notifications.success(
      `Preço calculado: R$ ${precoTotal.value.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}`,
      "Cálculo Realizado",
      4000,
    );
  }
};

// Adicionar/remover acessório
const toggleAcessorio = (acessorio: Acessorio): void => {
  acessorio.selecionado = !acessorio.selecionado;

  if (acessorio.selecionado) {
    notifications.success(
      `${acessorio.nome} adicionado à configuração`,
      "Acessório Adicionado",
      3000,
    );
  } else {
    notifications.info(`${acessorio.nome} removido da configuração`, "Acessório Removido", 2000);
  }
};

// Validar configuração completa
const validarConfiguracao = (): boolean => {
  if (!configuracao.value.modelo) {
    notifications.error("Selecione um modelo de notebook", "Configuração Incompleta", 4000);
    return false;
  }

  if (!configuracao.value.processador) {
    notifications.error("Selecione um processador", "Configuração Incompleta", 4000);
    return false;
  }

  if (!configuracao.value.memoria) {
    notifications.error("Selecione a quantidade de memória RAM", "Configuração Incompleta", 4000);
    return false;
  }

  if (!configuracao.value.armazenamento) {
    notifications.error("Selecione o armazenamento", "Configuração Incompleta", 4000);
    return false;
  }

  if (!configuracao.value.placaVideo) {
    notifications.error("Selecione a placa de vídeo", "Configuração Incompleta", 4000);
    return false;
  }

  const problemas = validarCompatibilidade();
  if (problemas.length > 0) {
    notifications.warning(
      `Existem ${problemas.length} problema(s) de compatibilidade. Deseja continuar mesmo assim?`,
      "Aviso de Compatibilidade",
      0, // Persistente
    );
    return false;
  }

  return true;
};

// Salvar configuração
const salvarConfiguracao = async () => {
  if (!validarConfiguracao()) {
    return;
  }

  salvando.value = true;
  const notifId = notifications.info(
    "Salvando sua configuração...",
    "Salvando",
    0, // Persistente durante o processo
  );

  try {
    // Simula chamada de API
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Remove notificação de progresso
    notifications.remove(notifId);

    // Sucesso
    notifications.success(
      "Configuração salva com sucesso! Você receberá um email com os detalhes.",
      "Configuração Salva",
      6000,
    );

    // Limpa formulário após sucesso
    setTimeout(() => {
      configuracao.value = {
        modelo: "",
        processador: "",
        memoria: "",
        armazenamento: "",
        placaVideo: "",
        garantia: 12,
        acessorios: [],
      };
      acessoriosDisponiveis.value.forEach((a: Acessorio) => (a.selecionado = false));
    }, 1000);
  } catch {
    notifications.remove(notifId);
    notifications.error(
      "Erro ao salvar configuração. Tente novamente ou entre em contato com o suporte.",
      "Erro ao Salvar",
      6000,
    );
  } finally {
    salvando.value = false;
  }
};

// Limpar configuração
const limparConfiguracao = () => {
  configuracao.value = {
    modelo: "",
    processador: "",
    memoria: "",
    armazenamento: "",
    placaVideo: "",
    garantia: 12,
    acessorios: [],
  };
  acessoriosDisponiveis.value.forEach((a: Acessorio) => (a.selecionado = false));

  notifications.info(
    "Configuração limpa. Você pode começar uma nova configuração.",
    "Configuração Limpa",
    3000,
  );
};

// Exportar configuração
const exportarConfiguracao = (): void => {
  if (!validarConfiguracao()) {
    return;
  }

  // Simula download
  notifications.info("Preparando arquivo de configuração...", "Exportando", 2000);

  setTimeout(() => {
    notifications.success("Configuração exportada com sucesso!", "Exportação Concluída", 4000);
  }, 2000);
};
</script>

<template>
  <div class="space-y-6">
    <!-- Breadcrumb -->
    <TorqSection>
      <TorqBreadcrumb :items="[{ label: 'Home', to: '/' }, { label: 'Notificações' }]" />
    </TorqSection>

    <!-- Cabeçalho -->
    <TorqSection>
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-fg mb-2 text-4xl font-bold">Sistema de Notificações</h1>
          <p class="text-fg-secondary text-lg">
            Demonstração prática: Configurador de Notebook com notificações em tempo real
          </p>
        </div>
        <TorqBtn
          variant="primary"
          size="sm"
          @click="testarNotificacao"
        >
          <TorqIcon
            icon="mdi:bell"
            class="mr-2"
          />
          Testar Notificação
        </TorqBtn>
      </div>
      <div class="bg-bg-secondary mt-4 rounded-lg p-3 text-sm">
        <strong class="text-fg">Debug:</strong>
        <span class="text-fg-secondary ml-2">
          Notificações ativas: {{ notifications.notifications.value.length }}
        </span>
      </div>
    </TorqSection>

    <!-- Configurador de Produto -->
    <TorqCard>
      <div class="mb-6 flex items-center justify-between">
        <div>
          <h2 class="text-fg text-2xl font-semibold">Configurador de Notebook</h2>
          <p class="text-fg-secondary mt-1 text-sm">
            Configure seu notebook e veja as notificações em ação durante o processo
          </p>
        </div>
        <div class="text-right">
          <div class="text-primary text-2xl font-bold">
            R$ {{ precoTotal.toLocaleString("pt-BR", { minimumFractionDigits: 2 }) }}
          </div>
          <div class="text-fg-secondary text-xs">Preço Total</div>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <!-- Coluna Esquerda: Configurações -->
        <div class="space-y-6">
          <!-- Modelo -->
          <div>
            <label class="text-fg mb-2 block text-sm font-medium">
              Modelo do Notebook <span class="text-danger-600">*</span>
            </label>
            <div class="grid grid-cols-1 gap-2">
              <TorqBtn
                v-for="modelo in modelos"
                :key="modelo.value"
                :variant="configuracao.modelo === modelo.value ? 'primary' : 'secondary'"
                size="sm"
                class="justify-start"
                @click="selecionarModelo(modelo.value)"
              >
                <div class="flex-1 text-left">
                  <div class="font-medium">{{ modelo.label }}</div>
                  <div class="text-xs opacity-75">
                    A partir de R$ {{ modelo.precoBase.toLocaleString("pt-BR") }}
                  </div>
                </div>
              </TorqBtn>
            </div>
          </div>

          <!-- Processador -->
          <div>
            <label class="text-fg mb-2 block text-sm font-medium">
              Processador <span class="text-danger-600">*</span>
            </label>
            <select
              v-model="configuracao.processador"
              class="border-border bg-bg text-fg focus:ring-primary-500 focus:border-primary-500 w-full rounded-md border px-4 py-2 focus:ring-2"
            >
              <option value="">Selecione...</option>
              <option
                v-for="proc in processadores"
                :key="proc.value"
                :value="proc.value"
              >
                {{ proc.label }} {{ proc.preco > 0 ? `(+R$ ${proc.preco})` : "" }}
              </option>
            </select>
          </div>

          <!-- Memória RAM -->
          <div>
            <label class="text-fg mb-2 block text-sm font-medium">
              Memória RAM <span class="text-danger-600">*</span>
            </label>
            <select
              v-model="configuracao.memoria"
              class="border-border bg-bg text-fg focus:ring-primary-500 focus:border-primary-500 w-full rounded-md border px-4 py-2 focus:ring-2"
            >
              <option value="">Selecione...</option>
              <option
                v-for="mem in memorias"
                :key="mem.value"
                :value="mem.value"
              >
                {{ mem.label }} {{ mem.preco > 0 ? `(+R$ ${mem.preco})` : "" }}
              </option>
            </select>
          </div>

          <!-- Armazenamento -->
          <div>
            <label class="text-fg mb-2 block text-sm font-medium">
              Armazenamento <span class="text-danger-600">*</span>
            </label>
            <select
              v-model="configuracao.armazenamento"
              class="border-border bg-bg text-fg focus:ring-primary-500 focus:border-primary-500 w-full rounded-md border px-4 py-2 focus:ring-2"
            >
              <option value="">Selecione...</option>
              <option
                v-for="arm in armazenamentos"
                :key="arm.value"
                :value="arm.value"
              >
                {{ arm.label }} {{ arm.preco > 0 ? `(+R$ ${arm.preco})` : "" }}
              </option>
            </select>
          </div>

          <!-- Placa de Vídeo -->
          <div>
            <label class="text-fg mb-2 block text-sm font-medium">
              Placa de Vídeo <span class="text-danger-600">*</span>
            </label>
            <select
              v-model="configuracao.placaVideo"
              class="border-border bg-bg text-fg focus:ring-primary-500 focus:border-primary-500 w-full rounded-md border px-4 py-2 focus:ring-2"
            >
              <option value="">Selecione...</option>
              <option
                v-for="gpu in placasVideo"
                :key="gpu.value"
                :value="gpu.value"
              >
                {{ gpu.label }} {{ gpu.preco > 0 ? `(+R$ ${gpu.preco})` : "" }}
              </option>
            </select>
          </div>

          <!-- Garantia -->
          <div>
            <label class="text-fg mb-2 block text-sm font-medium"> Garantia Estendida </label>
            <div class="flex items-center gap-4">
              <TorqInput
                v-model.number="configuracao.garantia"
                type="number"
                min="12"
                max="36"
                class="w-24"
              />
              <span class="text-fg-secondary text-sm">meses</span>
              <span
                v-if="configuracao.garantia > 12"
                class="text-primary text-sm"
              >
                +R$ {{ ((configuracao.garantia - 12) * 150).toLocaleString("pt-BR") }}
              </span>
            </div>
          </div>
        </div>

        <!-- Coluna Direita: Acessórios e Ações -->
        <div class="space-y-6">
          <!-- Acessórios -->
          <div>
            <label class="text-fg mb-3 block text-sm font-medium"> Acessórios Opcionais </label>
            <div class="space-y-2">
              <div
                v-for="acessorio in acessoriosDisponiveis"
                :key="acessorio.id"
                class="border-border hover:bg-bg-secondary flex cursor-pointer items-center justify-between rounded-lg border p-3 transition-colors"
                @click="() => toggleAcessorio(acessorio)"
              >
                <div class="flex items-center gap-3">
                  <TorqSwitch
                    :model-value="acessorio.selecionado"
                    @update:model-value="toggleAcessorio(acessorio)"
                  />
                  <div>
                    <div class="text-fg font-medium">{{ acessorio.nome }}</div>
                    <div class="text-fg-secondary text-xs">
                      R$ {{ acessorio.preco.toLocaleString("pt-BR") }}
                    </div>
                  </div>
                </div>
                <TorqIcon
                  :icon="acessorio.selecionado ? 'mdi:check-circle' : 'mdi:circle-outline'"
                  :size="20"
                  :class="acessorio.selecionado ? 'text-success-500' : 'text-fg-tertiary'"
                />
              </div>
            </div>
          </div>

          <!-- Resumo -->
          <div class="border-border bg-bg-secondary rounded-lg border p-4">
            <h3 class="text-fg mb-3 font-semibold">Resumo da Configuração</h3>
            <div class="space-y-2 text-sm">
              <div
                v-if="configuracao.modelo"
                class="flex justify-between"
              >
                <span class="text-fg-secondary">Modelo:</span>
                <span class="text-fg font-medium">{{
                  modelos.find((m: (typeof modelos)[0]) => m.value === configuracao.modelo)?.label
                }}</span>
              </div>
              <div
                v-if="configuracao.processador"
                class="flex justify-between"
              >
                <span class="text-fg-secondary">Processador:</span>
                <span class="text-fg font-medium">{{
                  processadores.find(
                    (p: (typeof processadores)[0]) => p.value === configuracao.processador,
                  )?.label
                }}</span>
              </div>
              <div
                v-if="configuracao.memoria"
                class="flex justify-between"
              >
                <span class="text-fg-secondary">Memória:</span>
                <span class="text-fg font-medium">{{
                  memorias.find((m: (typeof memorias)[0]) => m.value === configuracao.memoria)
                    ?.label
                }}</span>
              </div>
              <div
                v-if="configuracao.armazenamento"
                class="flex justify-between"
              >
                <span class="text-fg-secondary">Armazenamento:</span>
                <span class="text-fg font-medium">{{
                  armazenamentos.find(
                    (a: (typeof armazenamentos)[0]) => a.value === configuracao.armazenamento,
                  )?.label
                }}</span>
              </div>
              <div
                v-if="configuracao.placaVideo"
                class="flex justify-between"
              >
                <span class="text-fg-secondary">Placa de Vídeo:</span>
                <span class="text-fg font-medium">{{
                  placasVideo.find(
                    (p: (typeof placasVideo)[0]) => p.value === configuracao.placaVideo,
                  )?.label
                }}</span>
              </div>
              <div
                v-if="acessoriosDisponiveis.filter((a: Acessorio) => a.selecionado).length > 0"
                class="border-border border-t pt-2"
              >
                <div class="text-fg-secondary mb-1">Acessórios:</div>
                <div
                  v-for="acessorio in acessoriosDisponiveis.filter((a: Acessorio) => a.selecionado)"
                  :key="acessorio.id"
                  class="text-fg ml-2 text-xs"
                >
                  • {{ acessorio.nome }}
                </div>
              </div>
            </div>
          </div>

          <!-- Ações -->
          <div class="flex flex-col gap-2">
            <TorqBtn
              variant="primary"
              :disabled="!configuracao.modelo"
              class="w-full"
              @click="calcularPreco"
            >
              <TorqIcon
                icon="mdi:calculator"
                class="mr-2"
              />
              Calcular Preço
            </TorqBtn>
            <TorqBtn
              variant="success"
              :loading="salvando"
              :disabled="salvando"
              class="w-full"
              @click="salvarConfiguracao"
            >
              <TorqIcon
                icon="mdi:content-save"
                class="mr-2"
              />
              Salvar Configuração
            </TorqBtn>
            <TorqBtn
              variant="secondary"
              class="w-full"
              @click="exportarConfiguracao"
            >
              <TorqIcon
                icon="mdi:download"
                class="mr-2"
              />
              Exportar Configuração
            </TorqBtn>
            <TorqBtn
              variant="danger"
              size="sm"
              class="w-full"
              @click="limparConfiguracao"
            >
              <TorqIcon
                icon="mdi:delete-outline"
                class="mr-2"
              />
              Limpar Tudo
            </TorqBtn>
          </div>
        </div>
      </div>
    </TorqCard>

    <!-- Explicação das Notificações -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">📱 Como as Notificações Funcionam</h2>
      <div class="text-fg-secondary space-y-4 text-sm">
        <div>
          <strong class="text-fg">✅ Success (Verde):</strong> Ações bem-sucedidas como selecionar
          modelo, adicionar acessório, salvar configuração.
        </div>
        <div>
          <strong class="text-fg">⚠️ Warning (Amarelo):</strong> Avisos de compatibilidade,
          recomendações de hardware, problemas que não impedem a ação.
        </div>
        <div>
          <strong class="text-fg">❌ Error (Vermelho):</strong> Erros de validação, campos
          obrigatórios não preenchidos, falhas ao salvar.
        </div>
        <div>
          <strong class="text-fg">ℹ️ Info (Azul):</strong> Informações gerais, ajustes automáticos,
          confirmações de ações.
        </div>
        <div class="border-border border-t pt-4">
          <strong class="text-fg">💡 Dica:</strong> Experimente selecionar diferentes combinações de
          hardware para ver as notificações de compatibilidade em tempo real!
        </div>
      </div>
    </TorqCard>
  </div>
</template>
