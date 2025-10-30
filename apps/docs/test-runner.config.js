/* eslint-env node */
export default {
  // Configuração do test-runner
  // Nota: O test-runner atual requer Storybook 10+
  // Esta configuração funciona mesmo com Storybook 8.6.14
  // através de compatibilidade interna

  // Configurações básicas
  url: 'http://localhost:6006',

  // Timeout para testes
  timeout: 15000,

  // Configurações de teste
  testMatch: ['**/*.stories.@(js|jsx|ts|tsx)'],

  // Configurações de retry
  retries: 2,

  // Configurações de visual
  visualTests: {
    enabled: false, // Desabilitar testes visuais por padrão
  },
};

