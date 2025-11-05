import { describe, expect, test, beforeEach, afterEach } from "vitest";
import { mount } from "@vue/test-utils";
import * as stories from "../stories/components/TorqBtn.stories";
import { TorqBtn } from "@torq/ds";

/**
 * Normaliza o HTML para snapshot tests, removendo valores que variam entre builds:
 * - data-v-* (scoped styles do Vue) - hash que muda entre builds
 * - Comentários Vue que variam (<!--v-if--> vs <!---->)
 */
function normalizeSnapshotHtml(html: string): string {
  return (
    html
      // Normaliza data-v-* para um valor consistente (hash do Vue scoped styles)
      .replace(/data-v-[a-f0-9]+/g, "data-v-hash")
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
