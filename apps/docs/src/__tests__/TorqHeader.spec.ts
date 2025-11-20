import { describe, expect, test, beforeEach, afterEach, vi } from "vitest";
import { mount } from "@vue/test-utils";
import { TorqHeader, type TorqHeaderNavigationItem } from "@torq/ds";

describe("TorqHeader - Testes Unitários", () => {
  beforeEach(() => {
    document.body.innerHTML = "";
    vi.clearAllMocks();
  });

  afterEach(() => {
    document.body.innerHTML = "";
    vi.restoreAllMocks();
  });

  // ==================== testes de renderização ====================

  describe("Renderização", () => {
    test("deve renderizar header básico", () => {
      const wrapper = mount(TorqHeader, {
        props: {
          appName: "Test App",
        },
      });

      const header = wrapper.find('header[data-component="torq-header"]');
      expect(header.exists()).toBe(true);
      expect(header.attributes("role")).toBe("banner");
      wrapper.unmount();
    });

    test("deve renderizar com appName", () => {
      const wrapper = mount(TorqHeader, {
        props: {
          appName: "Minha Aplicação",
        },
      });

      expect(wrapper.text()).toContain("Minha Aplicação");
      wrapper.unmount();
    });

    test("deve renderizar com appSubtitle", () => {
      const wrapper = mount(TorqHeader, {
        props: {
          appName: "App",
          appSubtitle: "Subtítulo",
        },
      });

      expect(wrapper.text()).toContain("Subtítulo");
      wrapper.unmount();
    });

    test("deve renderizar com logo", () => {
      const wrapper = mount(TorqHeader, {
        props: {
          appName: "App",
          logo: {
            src: "/logo.png",
            alt: "Logo",
          },
        },
      });

      const logo = wrapper.find("img.torq-header-logo");
      expect(logo.exists()).toBe(true);
      expect(logo.attributes("src")).toBe("/logo.png");
      expect(logo.attributes("alt")).toBe("Logo");
      wrapper.unmount();
    });
  });

  // ==================== testes de posicionamento fixo ====================

  describe("Posicionamento Fixo", () => {
    test("deve ter classe fixed e z-index alto", () => {
      const wrapper = mount(TorqHeader, {
        props: {
          appName: "Test App",
        },
      });

      const header = wrapper.find('header[data-component="torq-header"]');
      const classes = header.classes();

      // Verificar que tem fixed
      expect(classes.some((cls) => cls.includes("fixed"))).toBe(true);
      expect(classes.some((cls) => cls.includes("top-0"))).toBe(true);

      // Verificar z-index alto (z-[9999])
      expect(classes.some((cls) => cls.includes("z-[9999]"))).toBe(true);

      wrapper.unmount();
    });

    test("deve ter transições suaves", () => {
      const wrapper = mount(TorqHeader, {
        props: {
          appName: "Test App",
        },
      });

      const header = wrapper.find('header[data-component="torq-header"]');
      const classes = header.classes();

      expect(classes.some((cls) => cls.includes("transition-all"))).toBe(true);
      expect(classes.some((cls) => cls.includes("duration-300"))).toBe(true);

      wrapper.unmount();
    });
  });

  // ==================== testes de props ====================

  describe("Props", () => {
    test("deve renderizar navegação quando navigationItems fornecidos", () => {
      const navigationItems: TorqHeaderNavigationItem[] = [
        { id: "home", label: "Home", to: "/" },
        { id: "about", label: "About", to: "/about" },
      ];

      const wrapper = mount(TorqHeader, {
        props: {
          appName: "Test App",
          navigationItems,
        },
      });

      expect(wrapper.text()).toContain("Home");
      expect(wrapper.text()).toContain("About");
      wrapper.unmount();
    });

    test("deve destacar item ativo", () => {
      const navigationItems: TorqHeaderNavigationItem[] = [
        { id: "home", label: "Home", to: "/" },
        { id: "about", label: "About", to: "/about" },
      ];

      const wrapper = mount(TorqHeader, {
        props: {
          appName: "Test App",
          navigationItems,
          activePath: "/about",
        },
      });

      // Verificar que o item ativo tem aria-current
      const buttons = wrapper.findAll("button");
      const aboutButton = buttons.find((btn) => btn.attributes("aria-current") === "page");
      expect(aboutButton?.exists()).toBe(true);
      expect(aboutButton?.text()).toContain("About");
      wrapper.unmount();
    });

    test("deve mostrar busca quando showSearch é true", () => {
      const wrapper = mount(TorqHeader, {
        props: {
          appName: "Test App",
          showSearch: true,
        },
      });

      const searchInput = wrapper.find('input[type="search"]');
      expect(searchInput.exists()).toBe(true);
      wrapper.unmount();
    });

    test("não deve mostrar busca quando showSearch é false", () => {
      const wrapper = mount(TorqHeader, {
        props: {
          appName: "Test App",
          showSearch: false,
        },
      });

      const searchInput = wrapper.find('input[type="search"]');
      expect(searchInput.exists()).toBe(false);
      wrapper.unmount();
    });

    test("deve mostrar toggle de tema quando showThemeToggle é true", () => {
      const wrapper = mount(TorqHeader, {
        props: {
          appName: "Test App",
          showThemeToggle: true,
        },
      });

      // Procurar pelo botão de tema (pode ter aria-label)
      const themeButton = wrapper.find('button[aria-label*="tema"]');
      expect(themeButton.exists()).toBe(true);
      wrapper.unmount();
    });

    test("não deve mostrar toggle de tema quando showThemeToggle é false", () => {
      const wrapper = mount(TorqHeader, {
        props: {
          appName: "Test App",
          showThemeToggle: false,
        },
      });

      const themeButton = wrapper.find('button[aria-label*="tema"]');
      expect(themeButton.exists()).toBe(false);
      wrapper.unmount();
    });

    test("deve usar searchPlaceholder customizado", () => {
      const wrapper = mount(TorqHeader, {
        props: {
          appName: "Test App",
          showSearch: true,
          searchPlaceholder: "Buscar produtos...",
        },
      });

      const searchInput = wrapper.find('input[type="search"]');
      expect(searchInput.attributes("placeholder")).toBe("Buscar produtos...");
      wrapper.unmount();
    });
  });

  // ==================== testes de eventos ====================

  describe("Eventos", () => {
    test("deve emitir logo-click ao clicar no logo", async () => {
      const wrapper = mount(TorqHeader, {
        props: {
          appName: "Test App",
        },
      });

      const logoButton = wrapper.find("button.torq-header-brand-button");
      await logoButton.trigger("click");

      expect(wrapper.emitted("logo-click")).toBeTruthy();
      wrapper.unmount();
    });

    test("deve emitir navigate ao clicar em item de navegação", async () => {
      const navigationItems: TorqHeaderNavigationItem[] = [{ id: "home", label: "Home", to: "/" }];

      const wrapper = mount(TorqHeader, {
        props: {
          appName: "Test App",
          navigationItems,
        },
      });

      // Encontrar o botão de navegação (não o botão do logo)
      const navButtons = wrapper.findAll("button");
      const navButton = navButtons.find((btn) => btn.text().includes("Home"));

      if (navButton) {
        await navButton.trigger("click");
        expect(wrapper.emitted("navigate")).toBeTruthy();
        expect(wrapper.emitted("navigate")?.[0]?.[0]).toMatchObject({
          id: "home",
          label: "Home",
        });
      }
      wrapper.unmount();
    });

    test("deve emitir toggle-theme ao clicar no botão de tema", async () => {
      const wrapper = mount(TorqHeader, {
        props: {
          appName: "Test App",
          showThemeToggle: true,
        },
      });

      const themeButton = wrapper.find('button[aria-label*="tema"]');
      await themeButton.trigger("click");

      expect(wrapper.emitted("toggle-theme")).toBeTruthy();
      wrapper.unmount();
    });

    test("deve emitir search ao submeter busca", async () => {
      const wrapper = mount(TorqHeader, {
        props: {
          appName: "Test App",
          showSearch: true,
          searchTerm: "busca teste",
        },
      });

      const searchInput = wrapper.find('input[type="search"]');
      await searchInput.setValue("nova busca");
      await searchInput.trigger("keyup.enter");

      expect(wrapper.emitted("search")).toBeTruthy();
      wrapper.unmount();
    });

    test("deve emitir update:search-term ao digitar", async () => {
      const wrapper = mount(TorqHeader, {
        props: {
          appName: "Test App",
          showSearch: true,
        },
      });

      const searchInput = wrapper.find('input[type="search"]');
      await searchInput.setValue("digitação");

      expect(wrapper.emitted("update:search-term")).toBeTruthy();
      wrapper.unmount();
    });

    test("deve emitir mobile-menu-toggle ao abrir/fechar menu mobile", async () => {
      const navigationItems: TorqHeaderNavigationItem[] = [{ id: "home", label: "Home", to: "/" }];

      const wrapper = mount(TorqHeader, {
        props: {
          appName: "Test App",
          navigationItems,
        },
        // Simular tela pequena para mostrar botão mobile
        global: {
          mocks: {
            $window: {
              innerWidth: 500,
            },
          },
        },
      });

      // Procurar botão de menu mobile (visível em telas pequenas)
      const mobileButton = wrapper.find('button[aria-label*="menu"]');
      if (mobileButton.exists()) {
        await mobileButton.trigger("click");
        expect(wrapper.emitted("mobile-menu-toggle")).toBeTruthy();
      }

      wrapper.unmount();
    });
  });

  // ==================== testes de slots ====================

  describe("Slots", () => {
    test("deve renderizar slot logo", () => {
      const wrapper = mount(TorqHeader, {
        props: {
          appName: "Test App",
        },
        slots: {
          logo: "<div>Logo Customizado</div>",
        },
      });

      expect(wrapper.text()).toContain("Logo Customizado");
      wrapper.unmount();
    });

    test("deve renderizar slot navigation", () => {
      const wrapper = mount(TorqHeader, {
        props: {
          appName: "Test App",
        },
        slots: {
          navigation: "<div>Navegação Customizada</div>",
        },
      });

      expect(wrapper.text()).toContain("Navegação Customizada");
      wrapper.unmount();
    });

    test("deve renderizar slot quick-actions", () => {
      const wrapper = mount(TorqHeader, {
        props: {
          appName: "Test App",
        },
        slots: {
          "quick-actions": "<button>Ação Rápida</button>",
        },
      });

      expect(wrapper.text()).toContain("Ação Rápida");
      wrapper.unmount();
    });

    test("deve renderizar slot actions", () => {
      const wrapper = mount(TorqHeader, {
        props: {
          appName: "Test App",
        },
        slots: {
          actions: "<button>Ação Customizada</button>",
        },
      });

      expect(wrapper.text()).toContain("Ação Customizada");
      wrapper.unmount();
    });

    test("deve renderizar slot avatar", () => {
      const wrapper = mount(TorqHeader, {
        props: {
          appName: "Test App",
        },
        slots: {
          avatar: "<div>Avatar</div>",
        },
      });

      expect(wrapper.text()).toContain("Avatar");
      wrapper.unmount();
    });

    test("deve renderizar slot secondary-left", () => {
      const wrapper = mount(TorqHeader, {
        props: {
          appName: "Test App",
        },
        slots: {
          "secondary-left": "<div>Breadcrumb</div>",
        },
      });

      expect(wrapper.text()).toContain("Breadcrumb");
      wrapper.unmount();
    });

    test("deve renderizar slot secondary-right", () => {
      const wrapper = mount(TorqHeader, {
        props: {
          appName: "Test App",
        },
        slots: {
          "secondary-right": "<div>Actions Right</div>",
        },
      });

      expect(wrapper.text()).toContain("Actions Right");
      wrapper.unmount();
    });
  });

  // ==================== testes de acessibilidade ====================

  describe("Acessibilidade", () => {
    test("deve ter role banner", () => {
      const wrapper = mount(TorqHeader, {
        props: {
          appName: "Test App",
        },
      });

      const header = wrapper.find('header[data-component="torq-header"]');
      expect(header.attributes("role")).toBe("banner");
      wrapper.unmount();
    });

    test("deve ter aria-label no header", () => {
      const wrapper = mount(TorqHeader, {
        props: {
          appName: "Test App",
        },
      });

      const header = wrapper.find('header[data-component="torq-header"]');
      expect(header.attributes("aria-label")).toBe("Cabeçalho principal");
      wrapper.unmount();
    });

    test("deve ter role navigation na navegação principal", () => {
      const navigationItems: TorqHeaderNavigationItem[] = [{ id: "home", label: "Home", to: "/" }];

      const wrapper = mount(TorqHeader, {
        props: {
          appName: "Test App",
          navigationItems,
        },
      });

      const nav = wrapper.find('nav[role="navigation"]');
      expect(nav.exists()).toBe(true);
      expect(nav.attributes("aria-label")).toBe("Navegação principal");
      wrapper.unmount();
    });

    test("deve ter aria-current no item ativo", () => {
      const navigationItems: TorqHeaderNavigationItem[] = [
        { id: "home", label: "Home", to: "/" },
        { id: "about", label: "About", to: "/about" },
      ];

      const wrapper = mount(TorqHeader, {
        props: {
          appName: "Test App",
          navigationItems,
          activePath: "/about",
        },
      });

      const aboutButton = wrapper
        .findAll("button")
        .find((btn) => btn.attributes("aria-current") === "page");

      expect(aboutButton?.exists()).toBe(true);
      wrapper.unmount();
    });

    test("deve ter aria-label no botão de tema", () => {
      const wrapper = mount(TorqHeader, {
        props: {
          appName: "Test App",
          showThemeToggle: true,
        },
      });

      const themeButton = wrapper.find('button[aria-label*="tema"]');
      expect(themeButton.exists()).toBe(true);
      expect(themeButton.attributes("aria-label")).toBeTruthy();
      wrapper.unmount();
    });
  });

  // ==================== testes de menu mobile ====================

  describe("Menu Mobile", () => {
    test("deve mostrar botão de menu mobile quando há navegação", () => {
      const navigationItems: TorqHeaderNavigationItem[] = [{ id: "home", label: "Home", to: "/" }];

      const wrapper = mount(TorqHeader, {
        props: {
          appName: "Test App",
          navigationItems,
        },
      });

      // O botão mobile pode estar oculto em telas grandes, mas deve existir no DOM
      const mobileButton = wrapper.find('button[aria-controls="torq-header-mobile-menu"]');
      // Verificar que existe, mesmo que oculto
      expect(mobileButton.exists()).toBe(true);
      wrapper.unmount();
    });

    test("deve ter aria-expanded no botão mobile", () => {
      const navigationItems: TorqHeaderNavigationItem[] = [{ id: "home", label: "Home", to: "/" }];

      const wrapper = mount(TorqHeader, {
        props: {
          appName: "Test App",
          navigationItems,
        },
      });

      const mobileButton = wrapper.find('button[aria-controls="torq-header-mobile-menu"]');
      expect(mobileButton.attributes("aria-expanded")).toBeDefined();
      wrapper.unmount();
    });

    test("deve renderizar menu mobile quando aberto", async () => {
      const navigationItems: TorqHeaderNavigationItem[] = [{ id: "home", label: "Home", to: "/" }];

      const wrapper = mount(TorqHeader, {
        props: {
          appName: "Test App",
          navigationItems,
        },
      });

      const mobileButton = wrapper.find('button[aria-controls="torq-header-mobile-menu"]');
      await mobileButton.trigger("click");

      const mobileMenu = wrapper.find("#torq-header-mobile-menu");
      // O menu pode estar em transição, mas deve existir
      expect(mobileMenu.exists()).toBe(true);
      wrapper.unmount();
    });
  });

  // ==================== testes de breadcrumb ====================

  describe("Breadcrumb", () => {
    test("deve renderizar breadcrumb quando breadcrumbItems fornecido", () => {
      const breadcrumbItems = [{ label: "Home", to: { path: "/" } }, { label: "Sobre" }];

      const wrapper = mount(TorqHeader, {
        props: {
          appName: "Test App",
          breadcrumbItems,
        },
      });

      // Verificar que o breadcrumb foi renderizado
      const secondaryRow = wrapper.find(".torq-header-secondary-row");
      expect(secondaryRow.exists()).toBe(true);
      wrapper.unmount();
    });

    test("deve usar slot secondary-left quando fornecido", () => {
      const wrapper = mount(TorqHeader, {
        props: {
          appName: "Test App",
        },
        slots: {
          "secondary-left": "<div>Breadcrumb Customizado</div>",
        },
      });

      expect(wrapper.text()).toContain("Breadcrumb Customizado");
      wrapper.unmount();
    });
  });

  // ==================== testes de scroll ====================

  describe("Scroll Behavior", () => {
    test("deve adicionar classe scrolled quando scroll > 10", async () => {
      const wrapper = mount(TorqHeader, {
        props: {
          appName: "Test App",
        },
      });

      // Simular scroll
      Object.defineProperty(window, "scrollY", {
        writable: true,
        configurable: true,
        value: 20,
      });

      const scrollEvent = new Event("scroll");
      window.dispatchEvent(scrollEvent);

      // Aguardar próximo tick
      await new Promise((resolve) => setTimeout(resolve, 50));

      const header = wrapper.find('header[data-component="torq-header"]');
      expect(header.classes()).toContain("torq-header-scrolled");

      wrapper.unmount();
    });
  });
});
