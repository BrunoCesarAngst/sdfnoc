import { describe, it, expect, beforeEach } from 'vitest';
import { mount } from '@vue/test-utils';
import { defineComponent } from 'vue';
import { useTorqErrorHandler } from '@torq/ds';

describe('useTorqErrorHandler', () => {
  beforeEach(() => {
    // Limpar erros antes de cada teste
    const { clearAllErrors } = useTorqErrorHandler();
    clearAllErrors();
  });

  it('deve criar instância com valores padrão', () => {
    const TestComponent = defineComponent({
      setup() {
        const errorHandler = useTorqErrorHandler();
        return { errorHandler };
      },
      template: '<div>Test</div>',
    });

    const wrapper = mount(TestComponent);
    const { errorHandler } = wrapper.vm as { errorHandler: ReturnType<typeof useTorqErrorHandler> };

    expect(errorHandler.currentError.value).toBeNull();
    expect(errorHandler.errors.value).toEqual([]);
  });

  it('deve aceitar opções de configuração', () => {
    const TestComponent = defineComponent({
      setup() {
        const errorHandler = useTorqErrorHandler({
          componentName: 'TestComponent',
          showNotifications: true,
        });
        return { errorHandler };
      },
      template: '<div>Test</div>',
    });

    const wrapper = mount(TestComponent);
    const { errorHandler } = wrapper.vm as { errorHandler: ReturnType<typeof useTorqErrorHandler> };

    expect(errorHandler).toBeDefined();
  });

  it('deve tratar erro de formatação', () => {
    const TestComponent = defineComponent({
      setup() {
        const errorHandler = useTorqErrorHandler({ componentName: 'TestComponent' });
        const error = new Error('Format error');
        const handled = errorHandler.handleFormatError(error, 'number', 123);
        return { errorHandler, handled };
      },
      template: '<div>Test</div>',
    });

    const wrapper = mount(TestComponent);
    const { errorHandler } = wrapper.vm as { errorHandler: ReturnType<typeof useTorqErrorHandler> };

    expect(errorHandler.currentError.value).not.toBeNull();
    expect(errorHandler.currentError.value?.category).toBe('format');
    expect(errorHandler.errors.value.length).toBeGreaterThan(0);
  });

  it('deve tratar erro de validação', () => {
    const TestComponent = defineComponent({
      setup() {
        const errorHandler = useTorqErrorHandler({ componentName: 'TestComponent' });
        const error = new Error('Validation error');
        errorHandler.handleValidationError(error, 'email', 'invalid@');
        return { errorHandler };
      },
      template: '<div>Test</div>',
    });

    const wrapper = mount(TestComponent);
    const { errorHandler } = wrapper.vm as { errorHandler: ReturnType<typeof useTorqErrorHandler> };

    expect(errorHandler.currentError.value?.category).toBe('validation');
  });

  it('deve tratar erro de componente', () => {
    const TestComponent = defineComponent({
      setup() {
        const errorHandler = useTorqErrorHandler({ componentName: 'TestComponent' });
        const error = new Error('Component error');
        errorHandler.handleComponentError(error, 'loadData');
        return { errorHandler };
      },
      template: '<div>Test</div>',
    });

    const wrapper = mount(TestComponent);
    const { errorHandler } = wrapper.vm as { errorHandler: ReturnType<typeof useTorqErrorHandler> };

    expect(errorHandler.currentError.value?.category).toBe('component');
    expect(errorHandler.currentError.value?.context.source).toBe('TestComponent');
  });

  it('deve tratar erro de rede', () => {
    const TestComponent = defineComponent({
      setup() {
        const errorHandler = useTorqErrorHandler({ componentName: 'TestComponent' });
        const error = new Error('Network error');
        errorHandler.handleNetworkError(error, 'https://api.example.com');
        return { errorHandler };
      },
      template: '<div>Test</div>',
    });

    const wrapper = mount(TestComponent);
    const { errorHandler } = wrapper.vm as { errorHandler: ReturnType<typeof useTorqErrorHandler> };

    expect(errorHandler.currentError.value?.category).toBe('network');
  });

  it('deve tratar erro desconhecido', () => {
    const TestComponent = defineComponent({
      setup() {
        const errorHandler = useTorqErrorHandler({ componentName: 'TestComponent' });
        const error = new Error('Unknown error');
        errorHandler.handleUnknownError(error);
        return { errorHandler };
      },
      template: '<div>Test</div>',
    });

    const wrapper = mount(TestComponent);
    const { errorHandler } = wrapper.vm as { errorHandler: ReturnType<typeof useTorqErrorHandler> };

    expect(errorHandler.currentError.value?.category).toBe('unknown');
  });

  it('deve limpar erro atual', () => {
    const TestComponent = defineComponent({
      setup() {
        const errorHandler = useTorqErrorHandler({ componentName: 'TestComponent' });
        errorHandler.handleFormatError(new Error('Test'), 'number', 123);
        errorHandler.clearError();
        return { errorHandler };
      },
      template: '<div>Test</div>',
    });

    const wrapper = mount(TestComponent);
    const { errorHandler } = wrapper.vm as { errorHandler: ReturnType<typeof useTorqErrorHandler> };

    expect(errorHandler.currentError.value).toBeNull();
  });

  it('deve limpar todos os erros', () => {
    const TestComponent = defineComponent({
      setup() {
        const errorHandler = useTorqErrorHandler({ componentName: 'TestComponent' });
        errorHandler.handleFormatError(new Error('Test 1'), 'number', 1);
        errorHandler.handleFormatError(new Error('Test 2'), 'number', 2);
        errorHandler.clearAllErrors();
        return { errorHandler };
      },
      template: '<div>Test</div>',
    });

    const wrapper = mount(TestComponent);
    const { errorHandler } = wrapper.vm as { errorHandler: ReturnType<typeof useTorqErrorHandler> };

    expect(errorHandler.currentError.value).toBeNull();
    expect(errorHandler.errors.value.length).toBe(0);
  });

  it('deve atualizar lista de erros após novo erro', () => {
    const TestComponent = defineComponent({
      setup() {
        const errorHandler = useTorqErrorHandler({ componentName: 'TestComponent' });
        const initialCount = errorHandler.errors.value.length;
        errorHandler.handleFormatError(new Error('Test'), 'number', 123);
        const afterCount = errorHandler.errors.value.length;
        return { errorHandler, initialCount, afterCount };
      },
      template: '<div>Test</div>',
    });

    const wrapper = mount(TestComponent);
    const { afterCount, initialCount } = wrapper.vm as { afterCount: number; initialCount: number };

    expect(afterCount).toBeGreaterThan(initialCount);
  });
});

