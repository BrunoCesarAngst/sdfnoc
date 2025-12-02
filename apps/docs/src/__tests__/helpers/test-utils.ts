/**
 * ============================================================================
 * UTILITÁRIOS DE TESTE - HELPERS REUTILIZÁVEIS
 * ============================================================================
 *
 * Este arquivo contém funções auxiliares que podem ser usadas em todos os
 * testes do projeto. Isso evita duplicação de código e torna os testes mais
 * limpos e fáceis de manter.
 *
 * CONCEITO: DRY (Don't Repeat Yourself)
 * Quando você tem o mesmo código repetido em vários lugares, extraia para
 * uma função reutilizável. Isso facilita manutenção e mudanças futuras.
 */

import type { VueWrapper } from "@vue/test-utils";

/**
 * FUNÇÃO: normalizeSnapshotHtml
 * ==============================
 *
 * O QUE FAZ:
 * Remove partes do HTML que mudam entre diferentes execuções dos testes,
 * mas que não afetam o comportamento ou aparência real do componente.
 *
 * POR QUE É NECESSÁRIO:
 * - O Vue gera hashes aleatórios (data-v-abc123) para estilos escopados
 * - Esses hashes mudam entre builds
 * - Se não removermos, os snapshots vão falhar mesmo sem mudanças reais
 *
 * EXEMPLOS DO QUE É NORMALIZADO:
 * - data-v-7a2b3c4d → data-v-hash
 * - <!-- comentários variáveis --> → <!--v-if-->
 * - Espaços extras entre tags
 *
 * @param html - String HTML para normalizar
 * @returns HTML normalizado e estável para snapshots
 */
export function normalizeSnapshotHtml(html: string): string {
  return (
    html
      // Normaliza data-v-* para um valor consistente (hash do Vue scoped styles)
      .replace(/data-v-[a-f0-9]+/g, "data-v-hash")
      // Remove comentários HTML descritivos (mas preserva <!--v-if-->)
      .replace(/<!--(?!\/?v-if).*?-->/g, "<!--v-if-->")
      // Normaliza todos os comentários Vue vazios para um formato consistente
      .replace(/<!---->/g, "<!--v-if-->")
      // Remove espaços em branco extras entre tags
      .replace(/>\s+</g, "><")
  );
}

/**
 * FUNÇÃO: cleanupComponent
 * ========================
 *
 * O QUE FAZ:
 * Limpa adequadamente um componente Vue após o teste, removendo-o do DOM.
 *
 * POR QUE É IMPORTANTE:
 * - Evita vazamento de memória (memory leaks)
 * - Garante que cada teste comece com um DOM limpo
 * - Previne interferência entre testes
 *
 * EXEMPLO DE USO:
 * ```typescript
 * const wrapper = mount(MeuComponente);
 * // ... seus testes aqui ...
 * cleanupComponent(wrapper);
 * ```
 *
 * @param wrapper - Wrapper do componente Vue montado
 */
export function cleanupComponent(wrapper: VueWrapper): void {
  if (wrapper) {
    wrapper.unmount();
  }
}

/**
 * FUNÇÃO: getButtonElement
 * ========================
 *
 * O QUE FAZ:
 * Retorna o elemento <button> de um wrapper de forma segura.
 *
 * POR QUE USAR:
 * - Centraliza a lógica de busca do botão
 * - Facilita mudanças futuras (se mudarmos o seletor)
 * - Torna o código dos testes mais legível
 *
 * @param wrapper - Wrapper do componente
 * @returns Elemento button do DOM
 */
export function getButtonElement(wrapper: VueWrapper): HTMLButtonElement {
  return wrapper.find("button").element as HTMLButtonElement;
}

/**
 * FUNÇÃO: getButtonClasses
 * ========================
 *
 * O QUE FAZ:
 * Retorna as classes CSS aplicadas ao botão como um array.
 *
 * POR QUE É ÚTIL:
 * - Facilita verificações de classes específicas
 * - Retorna um array fácil de trabalhar com métodos como .includes()
 *
 * @param wrapper - Wrapper do componente
 * @returns Array com todas as classes CSS do botão
 */
export function getButtonClasses(wrapper: VueWrapper): string[] {
  return wrapper.find("button").classes();
}

/**
 * FUNÇÃO: hasClass
 * ================
 *
 * O QUE FAZ:
 * Verifica se um elemento possui uma classe CSS específica.
 *
 * FACILITA TESTES:
 * Em vez de: expect(wrapper.find('button').classes()).toContain('minha-classe')
 * Use: expect(hasClass(wrapper, 'minha-classe')).toBe(true)
 *
 * @param wrapper - Wrapper do componente
 * @param className - Nome da classe para verificar
 * @returns true se a classe existe, false caso contrário
 */
export function hasClass(wrapper: VueWrapper, className: string): boolean {
  return getButtonClasses(wrapper).includes(className);
}

/**
 * FUNÇÃO: getDataAttribute
 * ========================
 *
 * O QUE FAZ:
 * Retorna o valor de um atributo data-* do botão.
 *
 * POR QUE USAR:
 * - data-* attributes são a melhor prática para testes
 * - Eles não mudam quando o CSS muda
 * - São específicos para testes/dados, não para estilo
 *
 * EXEMPLO:
 * ```html
 * <button data-variant="primary" data-size="md">Click</button>
 * ```
 * ```typescript
 * getDataAttribute(wrapper, 'variant') // retorna 'primary'
 * ```
 *
 * @param wrapper - Wrapper do componente
 * @param attribute - Nome do atributo (sem o 'data-' prefix)
 * @returns Valor do atributo ou null se não existir
 */
export function getDataAttribute(wrapper: VueWrapper, attribute: string): string | null {
  return getButtonElement(wrapper).getAttribute(`data-${attribute}`);
}

/**
 * FUNÇÃO: expectDataAttribute
 * ===========================
 *
 * O QUE FAZ:
 * Verifica se um atributo data-* tem um valor específico.
 *
 * FACILITA TESTES:
 * Em vez de: expect(wrapper.find('button').attributes('data-variant')).toBe('primary')
 * Use: expectDataAttribute(wrapper, 'variant', 'primary')
 *
 * @param wrapper - Wrapper do componente
 * @param attribute - Nome do atributo (sem o 'data-' prefix)
 * @param expectedValue - Valor esperado
 */
export function expectDataAttribute(
  wrapper: VueWrapper,
  attribute: string,
  expectedValue: string,
): void {
  const actualValue = getDataAttribute(wrapper, attribute);
  if (actualValue !== expectedValue) {
    throw new Error(`Expected data-${attribute}="${expectedValue}" but got "${actualValue}"`);
  }
}

/**
 * TIPO: ComponentTestConfig
 * ==========================
 *
 * Define a configuração para testes de componentes.
 * Isso cria um "contrato" - uma estrutura que todos os testes devem seguir.
 *
 * BENEFÍCIOS:
 * - TypeScript nos avisa se esquecermos alguma propriedade
 * - Código mais previsível e fácil de entender
 * - Autocomplete no editor de código
 */
export interface ComponentTestConfig<T = Record<string, unknown>> {
  /** Nome descritivo do teste (ex: "Botão Primary") */
  name: string;
  /** Props a serem passadas para o componente */
  props: T;
  /** Conteúdo do slot default */
  slotContent?: string;
  /** Verificações esperadas após renderizar */
  expectedAttributes?: Record<string, string>;
}

/**
 * FUNÇÃO: testComponentVariants
 * ==============================
 *
 * O QUE FAZ:
 * Testa múltiplas variantes de um componente de forma automática.
 *
 * POR QUE É PODEROSO:
 * Em vez de escrever 10 testes quase idênticos para 10 variantes,
 * você define as variantes em um array e esta função testa todas.
 *
 * CONCEITO: Data-Driven Testing
 * Os dados (variantes) dirigem os testes, não código duplicado.
 *
 * EXEMPLO DE USO:
 * ```typescript
 * const variants = [
 *   { name: 'Primary', props: { variant: 'primary' }, slotContent: 'Click' },
 *   { name: 'Secondary', props: { variant: 'secondary' }, slotContent: 'Click' },
 * ];
 *
 * testComponentVariants(TorqBtn, variants, (wrapper, config) => {
 *   expect(wrapper.text()).toBe(config.slotContent);
 * });
 * ```
 *
 * @param Component - Componente Vue a ser testado
 * @param configs - Array de configurações de teste
 * @param assertions - Função com asserções personalizadas
 */
export function createVariantTestRunner<T = Record<string, unknown>>(
  Component: unknown,
): (
  configs: ComponentTestConfig<T>[],
  assertions: (wrapper: VueWrapper, config: ComponentTestConfig<T>) => void | Promise<void>,
) => Promise<void> {
  return async (configs, assertions) => {
    const { mount } = await import("@vue/test-utils");

    for (const config of configs) {
      const wrapper = mount(Component as Parameters<typeof mount>[0], {
        props: config.props,
        slots: config.slotContent ? { default: config.slotContent } : undefined,
      });

      // Executar asserções customizadas
      await assertions(wrapper, config);

      // Verificar atributos esperados (se fornecidos)
      if (config.expectedAttributes) {
        for (const [attr, value] of Object.entries(config.expectedAttributes)) {
          expectDataAttribute(wrapper, attr, value);
        }
      }

      cleanupComponent(wrapper);
    }
  };
}

/**
 * FUNÇÃO: createSnapshotTestRunner
 * =================================
 *
 * O QUE FAZ:
 * Cria uma função que executa testes de snapshot para múltiplas stories.
 *
 * O QUE É SNAPSHOT TEST:
 * Um snapshot test captura o HTML renderizado do componente e salva em um arquivo.
 * Nas próximas execuções, compara o novo HTML com o salvo.
 * Se houver diferenças, o teste falha - indicando mudança não intencional.
 *
 * QUANDO USAR:
 * - Para garantir que o HTML do componente não mude acidentalmente
 * - Para revisar mudanças visuais durante code review
 * - Para componentes de UI que devem manter aparência consistente
 *
 * @param stories - Objeto com as stories do Storybook
 * @param ComponentClass - Classe/função do componente Vue
 * @returns Função que executa testes de snapshot
 */
export function createSnapshotTestRunner(
  stories: Record<string, unknown>,
  ComponentClass: unknown,
) {
  return async (
    storyNames: string[],
    options?: {
      normalizeHtml?: boolean;
      customAssertions?: (wrapper: VueWrapper, storyName: string) => void;
    },
  ) => {
    const { mount } = await import("@vue/test-utils");

    for (const storyName of storyNames) {
      const story = stories[storyName] as {
        render?: (args: Record<string, unknown>, context: unknown) => unknown;
        args?: Record<string, unknown>;
      };

      if (!story) {
        throw new Error(`Story "${storyName}" não encontrada`);
      }

      // Tentar renderizar usando a função render da story
      const renderResult = story.render ? story.render(story.args || {}, {}) : null;

      let wrapper: VueWrapper;

      if (renderResult) {
        wrapper = mount(renderResult as Parameters<typeof mount>[0]);
      } else {
        // Fallback: montar diretamente com os args
        wrapper = mount(ComponentClass as Parameters<typeof mount>[0], {
          props: story.args || {},
          slots: { default: `Botão ${storyName}` },
        });
      }

      // Asserções customizadas (se fornecidas)
      if (options?.customAssertions) {
        options.customAssertions(wrapper, storyName);
      }

      // Snapshot
      const html = wrapper.html();
      const finalHtml = options?.normalizeHtml !== false ? normalizeSnapshotHtml(html) : html;

      // Nota: O expect real será feito no teste, não aqui
      // Retornamos o HTML para o teste fazer a asserção
      return { wrapper, html: finalHtml, storyName };
    }
  };
}
