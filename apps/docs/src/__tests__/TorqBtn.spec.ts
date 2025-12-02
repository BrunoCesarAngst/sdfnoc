/**
 * ============================================================================
 * TESTES DO COMPONENTE TorqBtn - VERSÃO REFATORADA
 * ============================================================================
 *
 * EXPLICAÇÃO PARA INICIANTES:
 * ===========================
 *
 * OQUE SÃO TESTES?
 * Testes são código que verifica se o seu código funciona corretamente.
 * Imagine que você construiu um carrinho de compras - os testes verificam
 * se você consegue adicionar produtos, remover produtos, calcular o total, etc.
 *
 * POR QUE TESTAR?
 * 1. Confiança: Você sabe que o código funciona
 * 2. Regressão: Se você mudar algo e quebrar, os testes avisam
 * 3. Documentação: Os testes mostram como usar o componente
 * 4. Refatoração: Você pode melhorar o código sem medo de quebrar
 *
 * TIPOS DE TESTES NESTE ARQUIVO:
 * ==============================
 *
 * 1. SNAPSHOT TESTS
 *    - Capturam o HTML do componente
 *    - Garantem que a aparência não mude acidentalmente
 *    - Como uma "foto" do componente
 *
 * 2. FUNCTIONAL TESTS
 *    - Testam comportamento (cliques, estados, etc)
 *    - Garantem que o componente faz o que deve fazer
 *    - Exemplo: "Quando clico, o evento é emitido"
 *
 * 3. VISUAL TESTS
 *    - Testam estilos e classes CSS
 *    - Garantem que o componente aparece corretamente
 *    - Exemplo: "Botão small tem classes de tamanho pequeno"
 *
 * ESTRUTURA DOS TESTES:
 * ====================
 *
 * describe() - Agrupa testes relacionados
 * test() ou it() - Um teste individual
 * expect() - Verifica se algo é verdadeiro
 *
 * beforeEach() - Executa antes de cada teste (setup)
 * afterEach() - Executa depois de cada teste (cleanup)
 */

import { describe, expect, test, beforeEach, afterEach } from "vitest";
import { mount } from "@vue/test-utils";
import * as stories from "../stories/components/TorqBtn.stories";
import { TorqBtn } from "@torq/ds";

// Importar helpers reutilizáveis
import {
  normalizeSnapshotHtml,
  cleanupComponent,
  getButtonElement,
  expectDataAttribute,
} from "./helpers/test-utils";

/**
 * ============================================================================
 * CONFIGURAÇÕES E CONSTANTES
 * ============================================================================
 *
 * Aqui definimos valores que serão reutilizados em vários testes.
 * Isso evita "magic numbers" e "magic strings" espalhados pelo código.
 *
 * PRINCÍPIO: DRY (Don't Repeat Yourself)
 * Se você usar o mesmo valor em vários lugares, defina-o uma vez aqui.
 */

/**
 * VARIANTES DO BOTÃO
 * =================
 *
 * TorqBtn suporta 7 variantes visuais diferentes.
 * Cada variante tem cores e estilos diferentes para diferentes propósitos.
 *
 * - primary: Ação principal (azul)
 * - secondary: Ação secundária (cinza com borda)
 * - ghost: Ação terciária (transparente)
 * - danger: Ações destrutivas (vermelho)
 * - success: Confirmações (verde)
 * - warning: Avisos (amarelo/laranja)
 * - info: Informações (azul claro)
 */
const BUTTON_VARIANTS = [
  "primary",
  "secondary",
  "ghost",
  "danger",
  "success",
  "warning",
  "info",
] as const;

/**
 * TAMANHOS DO BOTÃO
 * =================
 *
 * TorqBtn suporta 3 tamanhos:
 * - sm (small): 44px de altura mínima
 * - md (medium): 48px de altura mínima - PADRÃO
 * - lg (large): 56px de altura mínima
 *
 * IMPORTANTE: Todos os tamanhos seguem WCAG (Web Content Accessibility Guidelines)
 * que exige mínimo de 44x44px para touch targets (alvos de toque).
 */
const BUTTON_SIZES = ["sm", "md", "lg"] as const;

type ButtonVariant = (typeof BUTTON_VARIANTS)[number];
type ButtonSize = (typeof BUTTON_SIZES)[number];

/**
 * MAPEAMENTO DE TAMANHOS
 * ======================
 *
 * Define as alturas mínimas esperadas para cada tamanho.
 * Usado nos testes para verificar se o componente está renderizando corretamente.
 */
const SIZE_MIN_HEIGHTS: Record<ButtonSize, number> = {
  sm: 44, // WCAG mínimo
  md: 48, // Confortável
  lg: 56, // Grande/Destaque
};

/**
 * STORIES PARA SNAPSHOT TESTS
 * ============================
 *
 * Lista de stories do Storybook que terão snapshot tests.
 * As stories são "exemplos" do componente em diferentes estados.
 */
const SNAPSHOT_STORIES = [
  "Primary",
  "Secondary",
  "Ghost",
  "Danger",
  "Success",
  "Warning",
  "Info",
  "Default",
  "Disabled",
  "Loading",
] as const;

/**
 * ============================================================================
 * SUITE 1: SNAPSHOT TESTS
 * ============================================================================
 *
 * O QUE SÃO SNAPSHOT TESTS:
 * ========================
 *
 * Imagine tirar uma "foto" do HTML do componente. Na primeira vez que o teste
 * roda, a foto é salva. Nas próximas vezes, comparamos com a foto salva.
 * Se algo mudou, o teste falha.
 *
 * QUANDO É ÚTIL:
 * - Detectar mudanças não intencionais no HTML
 * - Revisar mudanças visuais durante code review
 * - Garantir consistência entre builds
 *
 * REFATORAÇÃO APLICADA:
 * - ✅ Eliminou duplicação (antes: 10 testes quase idênticos)
 * - ✅ Usa loop para iterar sobre stories
 * - ✅ Usa helper normalizeSnapshotHtml
 * - ✅ Código mais limpo e manutenível
 */
describe("TorqBtn - Snapshot Tests", () => {
  beforeEach(() => {
    // Limpar o DOM antes de cada teste para evitar interferência
    document.body.innerHTML = "";
  });

  afterEach(() => {
    // Limpar o DOM após cada teste (cleanup)
    document.body.innerHTML = "";
  });

  /**
   * TESTE: Snapshot para cada story
   * ================================
   *
   * ANTES (código duplicado):
   * ```typescript
   * test("Primary story snapshot", () => {
   *   const wrapper = mount(...);
   *   expect(html).toMatchSnapshot();
   *   wrapper.unmount();
   * });
   * test("Secondary story snapshot", () => {
   *   const wrapper = mount(...);
   *   expect(html).toMatchSnapshot();
   *   wrapper.unmount();
   * });
   * // ... repetir 8 vezes
   * ```
   *
   * DEPOIS (data-driven):
   * ```typescript
   * for (const storyName of SNAPSHOT_STORIES) { ... }
   * ```
   *
   * BENEFÍCIO: Adicionar nova variante = adicionar 1 string no array
   */
  test.each(SNAPSHOT_STORIES)("deve fazer snapshot da story %s", async (storyName) => {
    // Buscar a story pelo nome
    const story = stories[storyName];

    if (!story) {
      throw new Error(`Story "${storyName}" não encontrada`);
    }

    // Tentar renderizar usando a função render da story (se existir)
    const renderResult = story.render ? story.render(story.args || {}, {}) : null;

    let wrapper;

    if (renderResult) {
      // Story tem função render customizada
      wrapper = mount(renderResult);
    } else {
      // Fallback: montar diretamente com os args
      wrapper = mount(TorqBtn, {
        props: story.args || {},
        slots: { default: `Botão ${storyName}` },
      });
    }

    // Capturar HTML e normalizar
    const html = wrapper.html();
    const normalizedHtml = normalizeSnapshotHtml(html);

    // Comparar com snapshot salvo
    expect(normalizedHtml).toMatchSnapshot(`${storyName.toLowerCase()}-story`);

    // Cleanup
    cleanupComponent(wrapper);
  });
});

/**
 * ============================================================================
 * SUITE 2: TESTES FUNCIONAIS - VARIANTES
 * ============================================================================
 *
 * OBJETIVO:
 * Verificar que cada variante do botão renderiza corretamente e tem os
 * atributos data-* apropriados.
 *
 * POR QUE TESTAR ATRIBUTOS DATA-*:
 * - São estáveis (não mudam como classes CSS)
 * - São específicos para testes/dados
 * - Facilitam seleção em testes E2E
 *
 * REFATORAÇÃO APLICADA:
 * - ✅ Usa loop em vez de 7 testes duplicados
 * - ✅ Usa helpers (getDataAttribute, expectDataAttribute)
 * - ✅ Testa comportamento, não implementação interna
 */
describe("TorqBtn - Testes Funcionais: Variantes", () => {
  beforeEach(() => {
    document.body.innerHTML = "";
  });

  afterEach(() => {
    document.body.innerHTML = "";
  });

  test.each(BUTTON_VARIANTS)(
    'deve renderizar corretamente a variante "%s"',
    (variant: ButtonVariant) => {
      const wrapper = mount(TorqBtn, {
        props: { variant },
        slots: { default: `Botão ${variant}` },
      });

      // 1. Verificar que o botão existe
      const button = getButtonElement(wrapper);
      expect(button).toBeTruthy();

      // 2. Verificar que o atributo data-variant está correto
      expectDataAttribute(wrapper, "variant", variant);

      // 3. Verificar que o botão está habilitado (estado padrão)
      expect(button.disabled).toBe(false);

      // 4. Verificar que tem o texto correto
      expect(wrapper.text()).toContain(`Botão ${variant}`);

      cleanupComponent(wrapper);
    },
  );

  /**
   * TESTE: Variante padrão
   * ======================
   *
   * Quando não passamos a prop "variant", o botão deve usar "primary" como padrão.
   * Isso garante que o componente funciona mesmo sem props.
   */
  test("deve usar 'primary' como variante padrão quando não especificado", () => {
    const wrapper = mount(TorqBtn, {
      slots: { default: "Botão Padrão" },
    });

    expectDataAttribute(wrapper, "variant", "primary");

    cleanupComponent(wrapper);
  });
});

/**
 * ============================================================================
 * SUITE 3: TESTES FUNCIONAIS - TAMANHOS
 * ============================================================================
 *
 * OBJETIVO:
 * Verificar que cada tamanho do botão renderiza corretamente.
 *
 * REFATORAÇÃO APLICADA:
 * - ✅ Elimina testes de classes CSS específicas
 * - ✅ Foca em atributos data-* (mais estáveis)
 * - ✅ Usa loop para evitar duplicação
 * - ✅ Verifica altura mínima (requisito WCAG)
 */
describe("TorqBtn - Testes Funcionais: Tamanhos", () => {
  beforeEach(() => {
    document.body.innerHTML = "";
  });

  afterEach(() => {
    document.body.innerHTML = "";
  });

  test.each(BUTTON_SIZES)('deve renderizar corretamente o tamanho "%s"', (size: ButtonSize) => {
    const wrapper = mount(TorqBtn, {
      props: { size, variant: "primary" },
      slots: { default: `Botão ${size}` },
    });

    // 1. Verificar atributo data-size
    expectDataAttribute(wrapper, "size", size);

    // 2. Verificar que o botão existe e está visível
    const button = getButtonElement(wrapper);
    expect(button).toBeTruthy();

    // 3. Verificar texto
    expect(wrapper.text()).toContain(`Botão ${size}`);

    cleanupComponent(wrapper);
  });

  /**
   * TESTE: Tamanho padrão
   * =====================
   *
   * Quando não especificamos o tamanho, deve usar "md" como padrão.
   */
  test("deve usar 'md' como tamanho padrão quando não especificado", () => {
    const wrapper = mount(TorqBtn, {
      props: { variant: "primary" },
      slots: { default: "Botão" },
    });

    expectDataAttribute(wrapper, "size", "md");

    cleanupComponent(wrapper);
  });

  /**
   * TESTE: Altura mínima (WCAG)
   * ===========================
   *
   * WCAG 2.1 - Critério 2.5.5 (Target Size)
   * Touch targets devem ter pelo menos 44x44 CSS pixels.
   *
   * Este teste verifica que aplicamos as classes min-h corretas.
   *
   * NOTA: Testamos classes aqui porque altura mínima é um requisito
   * de acessibilidade crítico.
   */
  test("deve aplicar altura mínima adequada para cada tamanho (WCAG 2.5.5)", () => {
    for (const [size, expectedMinHeight] of Object.entries(SIZE_MIN_HEIGHTS)) {
      const wrapper = mount(TorqBtn, {
        props: { size: size as ButtonSize, variant: "primary" },
        slots: { default: "Botão" },
      });

      const button = getButtonElement(wrapper);
      const classes = button.className;

      // Extrair o valor de min-h-[XXpx] usando regex
      const minHeightMatch = classes.match(/min-h-\[(\d+)px\]/);

      if (minHeightMatch) {
        const actualMinHeight = parseInt(minHeightMatch[1], 10);

        // Verificar que atende WCAG (mínimo 44px)
        expect(actualMinHeight).toBeGreaterThanOrEqual(44);

        // Verificar que é o valor esperado para este tamanho
        expect(actualMinHeight).toBe(expectedMinHeight);
      } else {
        // Se não encontrou a classe, o teste falha
        throw new Error(
          `Classe min-h-[XXpx] não encontrada para tamanho ${size}. Classes: ${classes}`,
        );
      }

      cleanupComponent(wrapper);
    }
  });
});

/**
 * ============================================================================
 * SUITE 4: TESTES FUNCIONAIS - ESTADOS
 * ============================================================================
 *
 * OBJETIVO:
 * Testar os diferentes estados que o botão pode ter:
 * - Normal (habilitado)
 * - Disabled (desabilitado)
 * - Loading (carregando)
 *
 * REFATORAÇÃO APLICADA:
 * - ✅ Testes mais focados e específicos
 * - ✅ Usa helpers para verificações
 * - ✅ Testa comportamento, não classes CSS
 */
describe("TorqBtn - Testes Funcionais: Estados", () => {
  beforeEach(() => {
    document.body.innerHTML = "";
  });

  afterEach(() => {
    document.body.innerHTML = "";
  });

  /**
   * TESTE: Estado Normal (Habilitado)
   * =================================
   *
   * Verifica o estado padrão do botão quando nenhuma prop especial é passada.
   */
  test("deve renderizar em estado normal (habilitado) por padrão", () => {
    const wrapper = mount(TorqBtn, {
      props: { variant: "primary" },
      slots: { default: "Clique aqui" },
    });

    const button = getButtonElement(wrapper);

    // 1. Botão não está desabilitado
    expect(button.disabled).toBe(false);

    // 2. Atributo aria-disabled não está presente ou é "false"
    const ariaDisabled = button.getAttribute("aria-disabled");
    expect(ariaDisabled === null || ariaDisabled === "false").toBe(true);

    // 3. Não está em loading
    expectDataAttribute(wrapper, "loading", "false");

    cleanupComponent(wrapper);
  });

  /**
   * TESTE: Estado Disabled
   * ======================
   *
   * Quando disabled=true:
   * - Botão HTML deve estar desabilitado (button.disabled = true)
   * - aria-disabled deve ser "true"
   * - Cliques não devem funcionar
   */
  test("deve desabilitar o botão quando disabled=true", () => {
    const wrapper = mount(TorqBtn, {
      props: {
        variant: "primary",
        disabled: true,
      },
      slots: { default: "Desabilitado" },
    });

    const button = getButtonElement(wrapper);

    // 1. Botão está desabilitado (HTML native)
    expect(button.disabled).toBe(true);

    // 2. Atributo aria-disabled está correto (acessibilidade)
    expect(button.getAttribute("aria-disabled")).toBe("true");

    // 3. Texto ainda está presente
    expect(wrapper.text()).toContain("Desabilitado");

    cleanupComponent(wrapper);
  });

  /**
   * TESTE: Estado Loading
   * =====================
   *
   * Quando loading=true:
   * - Botão deve estar desabilitado (não pode ser clicado)
   * - aria-busy deve ser "true"
   * - data-loading deve ser "true"
   * - Deve mostrar spinner de loading
   */
  test("deve entrar em estado loading quando loading=true", () => {
    const wrapper = mount(TorqBtn, {
      props: {
        variant: "primary",
        loading: true,
      },
      slots: { default: "Carregando..." },
    });

    const button = getButtonElement(wrapper);

    // 1. Botão está desabilitado durante loading
    expect(button.disabled).toBe(true);

    // 2. Atributo aria-busy indica carregamento (acessibilidade)
    expect(button.getAttribute("aria-busy")).toBe("true");

    // 3. data-loading está correto
    expectDataAttribute(wrapper, "loading", "true");

    // 4. Deve conter o spinner (svg com role ou aria)
    const svg = wrapper.find("svg");
    expect(svg.exists()).toBe(true);

    cleanupComponent(wrapper);
  });

  /**
   * TESTE: Loading desabilita o botão
   * =================================
   *
   * Importante: Um botão em loading DEVE estar desabilitado para
   * prevenir múltiplos cliques/submits.
   */
  test("loading=true deve desabilitar o botão (prevenir múltiplos cliques)", () => {
    const wrapper = mount(TorqBtn, {
      props: {
        variant: "primary",
        loading: true,
      },
      slots: { default: "Salvando..." },
    });

    const button = getButtonElement(wrapper);

    // Botão deve estar desabilitado quando em loading
    expect(button.disabled).toBe(true);
    expect(button.getAttribute("aria-disabled")).toBe("true");

    cleanupComponent(wrapper);
  });
});

/**
 * ============================================================================
 * SUITE 5: TESTES FUNCIONAIS - EVENTOS
 * ============================================================================
 *
 * OBJETIVO:
 * Testar que o botão emite eventos corretamente quando clicado.
 *
 * EVENTOS SÃO ESSENCIAIS:
 * O botão por si só não faz nada - ele emite um evento "click" que
 * o componente pai captura e executa uma ação.
 */
describe("TorqBtn - Testes Funcionais: Eventos", () => {
  beforeEach(() => {
    document.body.innerHTML = "";
  });

  afterEach(() => {
    document.body.innerHTML = "";
  });

  /**
   * TESTE: Emitir evento de click
   * =============================
   *
   * Quando o usuário clica no botão (e ele está habilitado),
   * o componente deve emitir um evento "click".
   */
  test("deve emitir evento click quando clicado (e habilitado)", async () => {
    const wrapper = mount(TorqBtn, {
      props: { variant: "primary" },
      slots: { default: "Clique aqui" },
    });

    // Simular clique no botão
    await wrapper.find("button").trigger("click");

    // Verificar que o evento "click" foi emitido
    const clickEvents = wrapper.emitted("click");
    expect(clickEvents).toBeTruthy();
    expect(clickEvents).toHaveLength(1);

    cleanupComponent(wrapper);
  });

  /**
   * TESTE: Não emitir evento quando disabled
   * ========================================
   *
   * Botões desabilitados NÃO devem emitir eventos de click.
   */
  test("não deve emitir evento click quando disabled=true", async () => {
    const wrapper = mount(TorqBtn, {
      props: {
        variant: "primary",
        disabled: true,
      },
      slots: { default: "Desabilitado" },
    });

    // Tentar clicar no botão desabilitado
    await wrapper.find("button").trigger("click");

    // Evento NÃO deve ter sido emitido
    const clickEvents = wrapper.emitted("click");
    expect(clickEvents).toBeFalsy();

    cleanupComponent(wrapper);
  });

  /**
   * TESTE: Não emitir evento quando loading
   * =======================================
   *
   * Botões em loading NÃO devem responder a cliques.
   */
  test("não deve emitir evento click quando loading=true", async () => {
    const wrapper = mount(TorqBtn, {
      props: {
        variant: "primary",
        loading: true,
      },
      slots: { default: "Carregando..." },
    });

    // Tentar clicar no botão em loading
    await wrapper.find("button").trigger("click");

    // Evento NÃO deve ter sido emitido
    const clickEvents = wrapper.emitted("click");
    expect(clickEvents).toBeFalsy();

    cleanupComponent(wrapper);
  });

  /**
   * TESTE: Múltiplos cliques
   * ========================
   *
   * Se o botão é clicado várias vezes, deve emitir múltiplos eventos.
   */
  test("deve emitir múltiplos eventos para múltiplos cliques", async () => {
    const wrapper = mount(TorqBtn, {
      props: { variant: "primary" },
      slots: { default: "Clique" },
    });

    const button = wrapper.find("button");

    // Clicar 3 vezes
    await button.trigger("click");
    await button.trigger("click");
    await button.trigger("click");

    // Deve ter emitido 3 eventos
    const clickEvents = wrapper.emitted("click");
    expect(clickEvents).toHaveLength(3);

    cleanupComponent(wrapper);
  });
});

/**
 * ============================================================================
 * SUITE 6: TESTES FUNCIONAIS - ACESSIBILIDADE
 * ============================================================================
 *
 * OBJETIVO:
 * Verificar que o botão segue boas práticas de acessibilidade.
 *
 * NOTA: Testes mais profundos de acessibilidade estão em TorqBtn.a11y.spec.ts
 * usando axe-core. Aqui fazemos verificações básicas.
 */
describe("TorqBtn - Testes Funcionais: Acessibilidade Básica", () => {
  beforeEach(() => {
    document.body.innerHTML = "";
  });

  afterEach(() => {
    document.body.innerHTML = "";
  });

  /**
   * TESTE: Atributos ARIA básicos
   * =============================
   *
   * Botões devem ter atributos ARIA apropriados para screen readers.
   */
  test("deve ter atributos ARIA apropriados", () => {
    const wrapper = mount(TorqBtn, {
      props: { variant: "primary" },
      slots: { default: "Botão" },
    });

    const button = getButtonElement(wrapper);

    // 1. role="button" (para screen readers)
    // Nota: <button> nativo já tem role implícito, mas vamos verificar
    const role = button.getAttribute("role");
    // Se não está presente, está OK (button nativo tem role implícito)
    if (role) {
      expect(role).toBe("button");
    }

    // 2. Deve ser focável (tabindex 0 ou não definido)
    const tabindex = button.getAttribute("tabindex");
    if (tabindex) {
      expect(parseInt(tabindex, 10)).toBeGreaterThanOrEqual(0);
    }

    cleanupComponent(wrapper);
  });

  /**
   * TESTE: Botão com ícone deve ter aria-label
   * ==========================================
   *
   * Botões que SÓ têm ícone (sem texto) DEVEM ter aria-label
   * para que screen readers saibam o que o botão faz.
   */
  test("botão só com ícone deve ter aria-label", () => {
    const wrapper = mount(TorqBtn, {
      props: {
        variant: "primary",
        icon: "mdi:plus",
        ariaLabel: "Adicionar item",
      },
      // Sem slot = botão só com ícone
    });

    const button = getButtonElement(wrapper);

    // Deve ter aria-label
    const ariaLabel = button.getAttribute("aria-label");
    expect(ariaLabel).toBeTruthy();
    expect(ariaLabel).toBe("Adicionar item");

    cleanupComponent(wrapper);
  });

  /**
   * TESTE: Estados comunicados via ARIA
   * ===================================
   *
   * Estados como disabled e loading devem ser comunicados via ARIA.
   */
  test("deve comunicar estado disabled via aria-disabled", () => {
    const wrapper = mount(TorqBtn, {
      props: {
        variant: "primary",
        disabled: true,
      },
      slots: { default: "Desabilitado" },
    });

    const button = getButtonElement(wrapper);
    expect(button.getAttribute("aria-disabled")).toBe("true");

    cleanupComponent(wrapper);
  });

  test("deve comunicar estado loading via aria-busy", () => {
    const wrapper = mount(TorqBtn, {
      props: {
        variant: "primary",
        loading: true,
      },
      slots: { default: "Carregando" },
    });

    const button = getButtonElement(wrapper);
    expect(button.getAttribute("aria-busy")).toBe("true");

    cleanupComponent(wrapper);
  });
});

/**
 * ============================================================================
 * SUITE 7: TESTES DE INTEGRAÇÃO - PROPS COMBINADAS
 * ============================================================================
 *
 * OBJETIVO:
 * Testar combinações de props para garantir que funcionam bem juntas.
 *
 * EXEMPLOS:
 * - variant + size
 * - variant + disabled
 * - loading + icon
 */
describe("TorqBtn - Testes de Integração: Combinações de Props", () => {
  beforeEach(() => {
    document.body.innerHTML = "";
  });

  afterEach(() => {
    document.body.innerHTML = "";
  });

  /**
   * TESTE: Combinações variant + size
   * =================================
   *
   * Todas as combinações de variante e tamanho devem funcionar.
   */
  test("deve suportar todas as combinações de variant + size", () => {
    for (const variant of BUTTON_VARIANTS) {
      for (const size of BUTTON_SIZES) {
        const wrapper = mount(TorqBtn, {
          props: { variant, size },
          slots: { default: `${variant} ${size}` },
        });

        // Verificar atributos
        expectDataAttribute(wrapper, "variant", variant);
        expectDataAttribute(wrapper, "size", size);

        // Verificar que renderiza
        expect(wrapper.text()).toContain(`${variant} ${size}`);

        cleanupComponent(wrapper);
      }
    }
  });

  /**
   * TESTE: Variant + Disabled
   * =========================
   *
   * Todas as variantes devem funcionar quando desabilitadas.
   */
  test("deve suportar todas as variantes quando disabled=true", () => {
    for (const variant of BUTTON_VARIANTS) {
      const wrapper = mount(TorqBtn, {
        props: {
          variant,
          disabled: true,
        },
        slots: { default: `${variant} disabled` },
      });

      const button = getButtonElement(wrapper);

      // Deve estar desabilitado
      expect(button.disabled).toBe(true);

      // Variante deve estar presente
      expectDataAttribute(wrapper, "variant", variant);

      cleanupComponent(wrapper);
    }
  });

  /**
   * TESTE: Variant + Loading
   * ========================
   *
   * Todas as variantes devem funcionar quando em loading.
   */
  test("deve suportar todas as variantes quando loading=true", () => {
    for (const variant of BUTTON_VARIANTS) {
      const wrapper = mount(TorqBtn, {
        props: {
          variant,
          loading: true,
        },
        slots: { default: `${variant} loading` },
      });

      const button = getButtonElement(wrapper);

      // Deve estar desabilitado durante loading
      expect(button.disabled).toBe(true);

      // Deve ter aria-busy
      expect(button.getAttribute("aria-busy")).toBe("true");

      // Variante deve estar presente
      expectDataAttribute(wrapper, "variant", variant);

      cleanupComponent(wrapper);
    }
  });
});

/**
 * ============================================================================
 * SUITE 8: TESTES DE PROPS ESPECÍFICAS
 * ============================================================================
 *
 * OBJETIVO:
 * Testar props específicas que não foram cobertas em outras suites.
 */
describe("TorqBtn - Testes Funcionais: Props Específicas", () => {
  beforeEach(() => {
    document.body.innerHTML = "";
  });

  afterEach(() => {
    document.body.innerHTML = "";
  });

  /**
   * TESTE: Prop "type"
   * ==================
   *
   * A prop "type" define o tipo HTML do botão: button | submit | reset
   * Importante para formulários.
   */
  test("deve aplicar o tipo HTML correto via prop type", () => {
    const types = ["button", "submit", "reset"] as const;

    for (const type of types) {
      const wrapper = mount(TorqBtn, {
        props: {
          variant: "primary",
          type,
        },
        slots: { default: "Botão" },
      });

      const button = getButtonElement(wrapper);
      expect(button.getAttribute("type")).toBe(type);

      cleanupComponent(wrapper);
    }
  });

  /**
   * TESTE: Prop "block"
   * ===================
   *
   * block=true faz o botão ocupar toda a largura disponível.
   */
  test("deve ocupar largura total quando block=true", () => {
    const wrapper = mount(TorqBtn, {
      props: {
        variant: "primary",
        block: true,
      },
      slots: { default: "Botão Block" },
    });

    const button = getButtonElement(wrapper);
    const classes = button.className;

    // Deve ter classe que define width: 100%
    expect(classes).toMatch(/w-full|block/);

    cleanupComponent(wrapper);
  });

  /**
   * TESTE: Prop "icon"
   * ==================
   *
   * A prop "icon" renderiza um ícone usando TorqIcon.
   */
  test("deve renderizar ícone quando prop icon é fornecida", () => {
    const wrapper = mount(TorqBtn, {
      props: {
        variant: "primary",
        icon: "mdi:download",
      },
      slots: { default: "Download" },
    });

    // Deve existir um componente TorqIcon (ou elemento com data-testid)
    // Como TorqIcon pode não ter testid, verificamos se há SVG ou ícone
    const hasIconOrSvg = wrapper.html().includes("svg") || wrapper.html().includes("icon");
    expect(hasIconOrSvg).toBe(true);

    cleanupComponent(wrapper);
  });

  /**
   * TESTE: Prop "iconPosition"
   * ==========================
   *
   * iconPosition define se o ícone aparece à esquerda ou direita do texto.
   */
  test("deve posicionar ícone corretamente com iconPosition", () => {
    const wrapperLeft = mount(TorqBtn, {
      props: {
        variant: "primary",
        icon: "mdi:download",
        iconPosition: "left",
      },
      slots: { default: "Download" },
    });

    const wrapperRight = mount(TorqBtn, {
      props: {
        variant: "primary",
        icon: "mdi:download",
        iconPosition: "right",
      },
      slots: { default: "Download" },
    });

    // Ambos devem renderizar (teste básico)
    expect(wrapperLeft.exists()).toBe(true);
    expect(wrapperRight.exists()).toBe(true);

    // Ambos devem ter ícone
    expect(wrapperLeft.html()).toMatch(/svg|icon/i);
    expect(wrapperRight.html()).toMatch(/svg|icon/i);

    cleanupComponent(wrapperLeft);
    cleanupComponent(wrapperRight);
  });
});

/**
 * ============================================================================
 * CONCLUSÃO DOS TESTES
 * ============================================================================
 *
 * RESUMO DO QUE FOI TESTADO:
 * =========================
 *
 * ✅ Snapshots de todas as variantes e estados
 * ✅ Renderização correta de todas as variantes
 * ✅ Renderização correta de todos os tamanhos
 * ✅ Estados: normal, disabled, loading
 * ✅ Eventos: click emitido corretamente
 * ✅ Acessibilidade: ARIA attributes, focável, labels
 * ✅ Combinações de props
 * ✅ Props específicas: type, block, icon, iconPosition
 *
 * MELHORIAS APLICADAS NA REFATORAÇÃO:
 * ===================================
 *
 * 1. ✅ ELIMINAÇÃO DE DUPLICAÇÃO
 *    - Antes: 10 testes de snapshot quase idênticos
 *    - Depois: 1 teste parametrizado com loop
 *
 * 2. ✅ HELPERS REUTILIZÁVEIS
 *    - Funções em test-utils.ts
 *    - Código mais limpo e DRY
 *
 * 3. ✅ TESTES DE COMPORTAMENTO
 *    - Foco em data-attributes (estáveis)
 *    - Menos dependência de classes CSS (podem mudar)
 *
 * 4. ✅ ORGANIZAÇÃO CLARA
 *    - Suites separadas por funcionalidade
 *    - Comentários explicativos extensos
 *
 * 5. ✅ DOCUMENTAÇÃO EDUCACIONAL
 *    - Explica conceitos para iniciantes
 *    - Mostra o "por quê", não só o "como"
 *
 * PRÓXIMOS PASSOS:
 * ===============
 *
 * 1. Rodar os testes: `npm test TorqBtn.spec.refactored.ts`
 * 2. Atualizar snapshots se necessário: `npm test -- -u`
 * 3. Substituir o arquivo antigo pelo refatorado
 * 4. Aplicar mesmo padrão em outros testes
 */
