import { describe, expect, test, beforeEach, afterEach } from "vitest";
import { mount } from "@vue/test-utils";
import * as stories from "../stories/components/TorqBtn.stories";
import { TorqBtn } from "@torq/ds";

/**
 * Normaliza o HTML para snapshot tests, removendo valores que variam entre builds:
 * - data-v-* (scoped styles do Vue) - hash que muda entre builds
 * - Comentários Vue que variam (<!--v-if--> vs <!---->)
 * - Comentários HTML descritivos (<!-- texto -->) que não fazem parte do output renderizado
 */
function normalizeSnapshotHtml(html: string): string {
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

describe("TorqBtn - Snapshot Tests com Portable Stories", () => {
  beforeEach(() => {
    // Limpar o body antes de cada teste
    document.body.innerHTML = "";
  });

  afterEach(() => {
    // Limpar após cada teste
    document.body.innerHTML = "";
  });

  // Teste de snapshot para story Primary
  test("Primary story snapshot", async () => {
    const { Primary } = stories;

    // Renderizar usando a função render da story com os args
    const renderResult = Primary.render ? Primary.render(Primary.args || {}, {} as any) : null;

    if (renderResult) {
      // Criar componente Vue a partir do resultado do render
      const wrapper = mount(renderResult);
      expect(normalizeSnapshotHtml(wrapper.html())).toMatchSnapshot("primary-story");
      wrapper.unmount();
    } else {
      // Fallback: montar diretamente com os args
      const wrapper = mount(TorqBtn, {
        props: Primary.args || {},
        slots: { default: "Botão Primary" },
      });
      expect(normalizeSnapshotHtml(wrapper.html())).toMatchSnapshot("primary-story");
      wrapper.unmount();
    }
  });

  // Teste de snapshot para story Secondary
  test("Secondary story snapshot", async () => {
    const { Secondary } = stories;

    const renderResult = Secondary.render
      ? Secondary.render(Secondary.args || {}, {} as any)
      : null;

    if (renderResult) {
      const wrapper = mount(renderResult);
      expect(normalizeSnapshotHtml(wrapper.html())).toMatchSnapshot("secondary-story");
      wrapper.unmount();
    } else {
      const wrapper = mount(TorqBtn, {
        props: Secondary.args || {},
        slots: { default: "Botão Secondary" },
      });
      expect(normalizeSnapshotHtml(wrapper.html())).toMatchSnapshot("secondary-story");
      wrapper.unmount();
    }
  });

  // Teste de snapshot para story Ghost
  test("Ghost story snapshot", async () => {
    const { Ghost } = stories;

    const renderResult = Ghost.render ? Ghost.render(Ghost.args || {}, {} as any) : null;

    if (renderResult) {
      const wrapper = mount(renderResult);
      expect(normalizeSnapshotHtml(wrapper.html())).toMatchSnapshot("ghost-story");
      wrapper.unmount();
    } else {
      const wrapper = mount(TorqBtn, {
        props: Ghost.args || {},
        slots: { default: "Botão Ghost" },
      });
      expect(normalizeSnapshotHtml(wrapper.html())).toMatchSnapshot("ghost-story");
      wrapper.unmount();
    }
  });

  // Teste de snapshot para story Default
  test("Default story snapshot", async () => {
    const { Default } = stories;

    const renderResult = Default.render ? Default.render(Default.args || {}, {} as any) : null;

    if (renderResult) {
      const wrapper = mount(renderResult);
      expect(normalizeSnapshotHtml(wrapper.html())).toMatchSnapshot("default-story");
      wrapper.unmount();
    } else {
      const wrapper = mount(TorqBtn, {
        props: Default.args || {},
        slots: { default: "Botão Padrão" },
      });
      expect(normalizeSnapshotHtml(wrapper.html())).toMatchSnapshot("default-story");
      wrapper.unmount();
    }
  });

  // Teste de snapshot para story Disabled
  test("Disabled story snapshot", async () => {
    const { Disabled } = stories;

    const renderResult = Disabled.render ? Disabled.render(Disabled.args || {}, {} as any) : null;

    if (renderResult) {
      const wrapper = mount(renderResult);
      expect(normalizeSnapshotHtml(wrapper.html())).toMatchSnapshot("disabled-story");
      wrapper.unmount();
    } else {
      const wrapper = mount(TorqBtn, {
        props: Disabled.args || {},
        slots: { default: "Botão Desabilitado" },
      });
      expect(normalizeSnapshotHtml(wrapper.html())).toMatchSnapshot("disabled-story");
      wrapper.unmount();
    }
  });

  // Teste de snapshot para story Loading
  test("Loading story snapshot", async () => {
    const { Loading } = stories;

    const renderResult = Loading.render ? Loading.render(Loading.args || {}, {} as any) : null;

    if (renderResult) {
      const wrapper = mount(renderResult);
      expect(normalizeSnapshotHtml(wrapper.html())).toMatchSnapshot("loading-story");
      wrapper.unmount();
    } else {
      const wrapper = mount(TorqBtn, {
        props: Loading.args || {},
        slots: { default: "Carregando..." },
      });
      expect(normalizeSnapshotHtml(wrapper.html())).toMatchSnapshot("loading-story");
      wrapper.unmount();
    }
  });

  // Teste de snapshot para story Danger
  test("Danger story snapshot", async () => {
    const { Danger } = stories;

    const renderResult = Danger.render ? Danger.render(Danger.args || {}, {} as any) : null;

    if (renderResult) {
      const wrapper = mount(renderResult);
      expect(normalizeSnapshotHtml(wrapper.html())).toMatchSnapshot("danger-story");
      wrapper.unmount();
    } else {
      const wrapper = mount(TorqBtn, {
        props: Danger.args || {},
        slots: { default: "Botão Danger" },
      });
      expect(normalizeSnapshotHtml(wrapper.html())).toMatchSnapshot("danger-story");
      wrapper.unmount();
    }
  });

  // Teste de snapshot para story Success
  test("Success story snapshot", async () => {
    const { Success } = stories;

    const renderResult = Success.render ? Success.render(Success.args || {}, {} as any) : null;

    if (renderResult) {
      const wrapper = mount(renderResult);
      expect(normalizeSnapshotHtml(wrapper.html())).toMatchSnapshot("success-story");
      wrapper.unmount();
    } else {
      const wrapper = mount(TorqBtn, {
        props: Success.args || {},
        slots: { default: "Botão Success" },
      });
      expect(normalizeSnapshotHtml(wrapper.html())).toMatchSnapshot("success-story");
      wrapper.unmount();
    }
  });

  // Teste de snapshot para story Warning
  test("Warning story snapshot", async () => {
    const { Warning } = stories;

    const renderResult = Warning.render ? Warning.render(Warning.args || {}, {} as any) : null;

    if (renderResult) {
      const wrapper = mount(renderResult);
      expect(normalizeSnapshotHtml(wrapper.html())).toMatchSnapshot("warning-story");
      wrapper.unmount();
    } else {
      const wrapper = mount(TorqBtn, {
        props: Warning.args || {},
        slots: { default: "Botão Warning" },
      });
      expect(normalizeSnapshotHtml(wrapper.html())).toMatchSnapshot("warning-story");
      wrapper.unmount();
    }
  });

  // Teste de snapshot para story Info
  test("Info story snapshot", async () => {
    const { Info } = stories;

    const renderResult = Info.render ? Info.render(Info.args || {}, {} as any) : null;

    if (renderResult) {
      const wrapper = mount(renderResult);
      expect(normalizeSnapshotHtml(wrapper.html())).toMatchSnapshot("info-story");
      wrapper.unmount();
    } else {
      const wrapper = mount(TorqBtn, {
        props: Info.args || {},
        slots: { default: "Botão Info" },
      });
      expect(normalizeSnapshotHtml(wrapper.html())).toMatchSnapshot("info-story");
      wrapper.unmount();
    }
  });
});

describe("TorqBtn - Testes de Proporções de Padding por Tamanho", () => {
  beforeEach(() => {
    document.body.innerHTML = "";
  });

  afterEach(() => {
    document.body.innerHTML = "";
  });

  // Teste específico para verificar padding de cada tamanho
  test("deve aplicar padding correto para size sm (px-4 = 16px)", () => {
    const wrapper = mount(TorqBtn, {
      props: { size: "sm", variant: "primary" },
      slots: { default: "Small" },
    });

    const button = wrapper.find("button");
    const classes = button.classes();

    // Verificar que px-4 está presente
    expect(classes).toContain("px-4");
    expect(classes).toContain("py-2.5");
    expect(classes).toContain("text-sm");
    expect(classes).toContain("min-h-[44px]");

    // Verificar que NÃO tem padding maior
    expect(classes).not.toContain("px-6");
    expect(classes).not.toContain("px-8");
    expect(classes).not.toContain("px-10");

    // Verificar data-size
    expect(button.attributes("data-size")).toBe("sm");

    wrapper.unmount();
  });

  test("deve aplicar padding correto para size md (px-6 = 24px)", () => {
    const wrapper = mount(TorqBtn, {
      props: { size: "md", variant: "primary" },
      slots: { default: "Medium" },
    });

    const button = wrapper.find("button");
    const classes = button.classes();

    // Verificar que px-6 está presente
    expect(classes).toContain("px-6");
    expect(classes).toContain("py-3");
    expect(classes).toContain("text-base");
    expect(classes).toContain("min-h-[48px]");

    // Verificar que NÃO tem padding de outros tamanhos
    expect(classes).not.toContain("px-4");
    expect(classes).not.toContain("px-8");
    expect(classes).not.toContain("px-10");

    // Verificar data-size
    expect(button.attributes("data-size")).toBe("md");

    wrapper.unmount();
  });

  test("deve aplicar padding correto para size lg com proporções adequadas", () => {
    const wrapper = mount(TorqBtn, {
      props: { size: "lg", variant: "primary" },
      slots: { default: "Large" },
    });

    const button = wrapper.find("button");
    const classes = button.classes();

    // Verificar que as classes corretas de tamanho lg estão presentes
    expect(classes).toContain("px-6"); // lg usa px-6 (24px)
    expect(classes).toContain("py-4"); // lg usa py-4 (16px)
    expect(classes).toContain("text-lg");
    expect(classes).toContain("min-h-[56px]");

    // Verificar que NÃO tem padding de outros tamanhos
    expect(classes).not.toContain("px-4"); // sm
    expect(classes).not.toContain("py-2.5"); // sm
    expect(classes).not.toContain("py-3"); // md

    // Verificar data-size
    expect(button.attributes("data-size")).toBe("lg");

    wrapper.unmount();
  });

  // Teste para verificar proporções entre tamanhos
  test("deve manter proporções corretas entre os tamanhos", () => {
    const smWrapper = mount(TorqBtn, {
      props: { size: "sm", variant: "primary" },
      slots: { default: "Small" },
    });

    const mdWrapper = mount(TorqBtn, {
      props: { size: "md", variant: "primary" },
      slots: { default: "Medium" },
    });

    const lgWrapper = mount(TorqBtn, {
      props: { size: "lg", variant: "primary" },
      slots: { default: "Large" },
    });

    const smClasses = smWrapper.find("button").classes();
    const mdClasses = mdWrapper.find("button").classes();
    const lgClasses = lgWrapper.find("button").classes();

    // Verificar que cada tamanho tem seu padding específico (baseado no recipe)
    expect(smClasses).toContain("px-4"); // sm: 16px
    expect(mdClasses).toContain("px-6"); // md: 24px
    expect(lgClasses).toContain("px-6"); // lg: 24px (mantém largura, aumenta altura)

    // Verificar altura vertical crescente
    expect(smClasses).toContain("py-2.5");
    expect(mdClasses).toContain("py-3");
    expect(lgClasses).toContain("py-4");

    // Verificar que não há padding duplo (span interno não deve ter padding)
    const smSpan = smWrapper.find("span");
    const mdSpan = mdWrapper.find("span");
    const lgSpan = lgWrapper.find("span");

    if (smSpan.exists()) {
      const smSpanClasses = smSpan.classes();
      // O span interno NÃO deve ter classes de padding (px-*)
      expect(smSpanClasses.filter((c) => c.startsWith("px-"))).toHaveLength(0);
    }

    if (mdSpan.exists()) {
      const mdSpanClasses = mdSpan.classes();
      expect(mdSpanClasses.filter((c) => c.startsWith("px-"))).toHaveLength(0);
    }

    if (lgSpan.exists()) {
      const lgSpanClasses = lgSpan.classes();
      expect(lgSpanClasses.filter((c) => c.startsWith("px-"))).toHaveLength(0);
    }

    smWrapper.unmount();
    mdWrapper.unmount();
    lgWrapper.unmount();
  });

  // Teste para verificar que o fallback funciona corretamente
  test("deve usar md como fallback quando size não é especificado", () => {
    const wrapper = mount(TorqBtn, {
      props: { variant: "primary" },
      slots: { default: "Default" },
    });

    const button = wrapper.find("button");
    const classes = button.classes();

    // Deve ter px-6 (md) como padrão
    expect(classes).toContain("px-6");
    expect(button.attributes("data-size")).toBe("md");

    wrapper.unmount();
  });

  // Teste para verificar que props.size é usado diretamente
  test("deve aplicar classes corretas baseado em props.size diretamente", () => {
    const lgWrapper = mount(TorqBtn, {
      props: { size: "lg", variant: "primary" },
      slots: { default: "Large Button" },
    });

    const button = lgWrapper.find("button");
    const classes = button.classes();

    // Verificar que px-6 está presente para size lg (conforme recipe)
    expect(classes).toContain("px-6");
    expect(classes).toContain("py-4");
    // Verificar que não tem outros paddings
    expect(classes).not.toContain("px-4");
    expect(classes).not.toContain("py-2.5");
    expect(classes).not.toContain("py-3");

    // Verificar que o span interno NÃO tem padding
    const span = lgWrapper.find("span");
    if (span.exists()) {
      const spanClasses = span.classes();
      const paddingClasses = spanClasses.filter((c) => c.startsWith("px-"));
      expect(paddingClasses).toHaveLength(0);
    }

    lgWrapper.unmount();
  });
});
