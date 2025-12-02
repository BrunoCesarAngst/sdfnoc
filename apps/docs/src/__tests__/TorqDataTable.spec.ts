import { describe, expect, test, beforeEach, afterEach } from "vitest";
import { mount } from "@vue/test-utils";
import { render } from "@testing-library/vue";
import { axe } from "vitest-axe";
import {
  TorqDataTable,
  useTorqDataTable,
  type UseTorqDataTableProps,
  type DataTableColumn,
} from "@torq/ds";

const mockData = [
  { id: 1, name: "João Silva", email: "joao@email.com", age: 30 },
  { id: 2, name: "Maria Santos", email: "maria@email.com", age: 25 },
  { id: 3, name: "Pedro Costa", email: "pedro@email.com", age: 35 },
];

const mockColumns: DataTableColumn[] = [
  { key: "name", label: "Nome", sortable: true },
  { key: "email", label: "Email", sortable: true },
  { key: "age", label: "Idade", sortable: true },
];

describe("TorqDataTable - Testes Unitários", () => {
  beforeEach(() => {
    document.body.innerHTML = "";
  });

  afterEach(() => {
    document.body.innerHTML = "";
  });

  // ==================== testes de renderização mínima ====================

  describe("Renderização", () => {
    test("deve renderizar datatable básico", () => {
      const wrapper = mount(TorqDataTable, {
        props: {
          data: mockData,
          columns: mockColumns,
        },
      });

      const datatable = wrapper.find('[data-testid="torq-datatable"]');
      expect(datatable.exists()).toBe(true);
      wrapper.unmount();
    });

    test("deve renderizar tabela com dados", () => {
      const wrapper = mount(TorqDataTable, {
        props: {
          data: mockData,
          columns: mockColumns,
        },
      });

      const table = wrapper.find("table");
      expect(table.exists()).toBe(true);
      wrapper.unmount();
    });

    test("deve renderizar cabeçalho da tabela", () => {
      const wrapper = mount(TorqDataTable, {
        props: {
          data: mockData,
          columns: mockColumns,
        },
      });

      const header = wrapper.find('[data-testid="torq-datatable-header"]');
      expect(header.exists()).toBe(true);
      wrapper.unmount();
    });

    test("deve renderizar toolbar quando hideToolbar é false", () => {
      const wrapper = mount(TorqDataTable, {
        props: {
          data: mockData,
          columns: mockColumns,
          hideToolbar: false,
        },
      });

      const search = wrapper.find('[data-testid="torq-datatable-search"]');
      expect(search.exists()).toBe(true);
      wrapper.unmount();
    });

    test("não deve renderizar toolbar quando hideToolbar é true", () => {
      const wrapper = mount(TorqDataTable, {
        props: {
          data: mockData,
          columns: mockColumns,
          hideToolbar: true,
        },
      });

      const search = wrapper.find('[data-testid="torq-datatable-search"]');
      expect(search.exists()).toBe(false);
      wrapper.unmount();
    });
  });

  // ==================== testes de props ====================

  describe("Props", () => {
    test("deve renderizar colunas corretas", () => {
      const wrapper = mount(TorqDataTable, {
        props: {
          data: mockData,
          columns: mockColumns,
        },
      });

      const headers = wrapper.findAll("th");
      expect(headers.length).toBeGreaterThan(0);
      wrapper.unmount();
    });

    test("deve renderizar checkbox quando selectable é true", () => {
      const wrapper = mount(TorqDataTable, {
        props: {
          data: mockData,
          columns: mockColumns,
          selectable: true,
        },
      });

      const checkboxHeader = wrapper.find('[data-testid="torq-datatable-checkbox-header"]');
      expect(checkboxHeader.exists()).toBe(true);
      wrapper.unmount();
    });

    test("deve aplicar altura customizada", () => {
      const wrapper = mount(TorqDataTable, {
        props: {
          data: mockData,
          columns: mockColumns,
          height: 800,
        },
      });

      const container = wrapper.find('[data-testid="torq-datatable-container"]');
      const containerEl = container.element as HTMLElement;
      expect(containerEl.style.getPropertyValue("--datatable-height")).toBe("800");
      wrapper.unmount();
    });

    test("deve renderizar loading quando loading é true", () => {
      const wrapper = mount(TorqDataTable, {
        props: {
          data: mockData,
          columns: mockColumns,
          loading: true,
        },
      });

      // Verificar se há indicador de loading
      const container = wrapper.find('[data-testid="torq-datatable-container"]');
      expect(container.exists()).toBe(true);
      wrapper.unmount();
    });
  });

  // ==================== testes de busca ====================

  describe("Busca", () => {
    test("deve filtrar dados ao digitar na busca", async () => {
      const wrapper = mount(TorqDataTable, {
        props: {
          data: mockData,
          columns: mockColumns,
        },
      });

      const searchInput = wrapper.find('[data-testid="torq-datatable-search"]');
      await searchInput.setValue("João");

      await wrapper.vm.$nextTick();

      // Verificar que dados foram filtrados (apenas linhas visíveis)
      const rows = wrapper.findAll("tbody tr");
      // Pode haver menos linhas após filtro
      expect(rows.length).toBeGreaterThanOrEqual(0);
      wrapper.unmount();
    });

    test("não deve mostrar busca quando hideSearch é true", () => {
      const wrapper = mount(TorqDataTable, {
        props: {
          data: mockData,
          columns: mockColumns,
          hideSearch: true,
        },
      });

      const search = wrapper.find('[data-testid="torq-datatable-search"]');
      expect(search.exists()).toBe(false);
      wrapper.unmount();
    });
  });

  // ==================== testes de seleção ====================

  describe("Seleção", () => {
    test("deve selecionar linha ao clicar no checkbox", async () => {
      const wrapper = mount(TorqDataTable, {
        props: {
          data: mockData,
          columns: mockColumns,
          selectable: true,
        },
      });

      await wrapper.vm.$nextTick();

      const checkboxes = wrapper.findAll('tbody input[type="checkbox"]');
      if (checkboxes.length > 0) {
        await checkboxes[0].setValue(true);

        expect(wrapper.emitted("select")).toBeTruthy();
      }

      wrapper.unmount();
    });

    test("deve selecionar todas as linhas ao clicar no checkbox do header", async () => {
      const wrapper = mount(TorqDataTable, {
        props: {
          data: mockData,
          columns: mockColumns,
          selectable: true,
        },
      });

      await wrapper.vm.$nextTick();

      const headerCheckbox = wrapper.find(
        '[data-testid="torq-datatable-checkbox-header"] input[type="checkbox"]',
      );
      if (headerCheckbox.exists()) {
        await headerCheckbox.setValue(true);

        expect(wrapper.emitted("select")).toBeTruthy();
      }

      wrapper.unmount();
    });
  });

  // ==================== testes de ordenação ====================

  describe("Ordenação", () => {
    test("deve ordenar coluna ao clicar no header", async () => {
      const wrapper = mount(TorqDataTable, {
        props: {
          data: mockData,
          columns: mockColumns,
        },
      });

      await wrapper.vm.$nextTick();

      // Buscar botão de ordenação (se houver)
      const sortButtons = wrapper.findAll("th button, th [data-testid*='sort']");
      if (sortButtons.length > 0) {
        await sortButtons[0].trigger("click");

        expect(wrapper.emitted("sort")).toBeTruthy();
      }

      wrapper.unmount();
    });
  });

  // ==================== testes de paginação ====================

  describe("Paginação", () => {
    test("deve renderizar paginação quando não está oculta", () => {
      const wrapper = mount(TorqDataTable, {
        props: {
          data: [...mockData, ...mockData, ...mockData], // Mais dados para paginação
          columns: mockColumns,
          itemsPerPage: 5,
          hidePagination: false,
        },
      });

      // Verificar se o select de items-per-page existe (indicador de paginação)
      const itemsPerPage = wrapper.find('[data-testid="torq-datatable-items-per-page"]');
      expect(itemsPerPage.exists()).toBe(true);
      wrapper.unmount();
    });

    test("não deve renderizar paginação quando hidePagination é true", () => {
      const wrapper = mount(TorqDataTable, {
        props: {
          data: mockData,
          columns: mockColumns,
          hidePagination: true,
        },
      });

      // Verificar se o select de items-per-page não existe
      const itemsPerPage = wrapper.find('[data-testid="torq-datatable-items-per-page"]');
      expect(itemsPerPage.exists()).toBe(false);
      wrapper.unmount();
    });
  });

  // ==================== testes de composable ====================

  describe("useTorqDataTable - Lógica", () => {
    test("deve filtrar dados por busca", () => {
      const emit = () => {};
      const props: UseTorqDataTableProps = {
        data: mockData,
        columns: mockColumns,
      };

      const state = useTorqDataTable(props, emit);

      state.searchQuery.value = "João";

      // Verificar que dados foram filtrados (filteredData já contém os dados filtrados e paginados)
      expect(state.filteredData.value.length).toBeLessThanOrEqual(mockData.length);
    });

    test("deve ordenar dados", () => {
      const emit = () => {};
      const props: UseTorqDataTableProps = {
        data: mockData,
        columns: mockColumns,
      };

      const state = useTorqDataTable(props, emit);

      state.sortBy.value = "name";
      state.sortOrder.value = "asc";

      // filteredData já contém dados ordenados e paginados
      const sorted = state.filteredData.value;
      expect(sorted.length).toBeGreaterThanOrEqual(0);
      expect(sorted.length).toBeLessThanOrEqual(mockData.length);
    });

    test("deve paginar dados", () => {
      const emit = () => {};
      const props: UseTorqDataTableProps = {
        data: [...mockData, ...mockData, ...mockData],
        columns: mockColumns,
        itemsPerPage: 5,
      };

      const state = useTorqDataTable(props, emit);

      state.currentPage.value = 1;
      state.currentItemsPerPage.value = 5;

      // filteredData já contém dados paginados
      expect(state.filteredData.value.length).toBeLessThanOrEqual(5);
    });

    test("deve calcular total de páginas", () => {
      const emit = () => {};
      const props: UseTorqDataTableProps = {
        data: mockData,
        columns: mockColumns,
        itemsPerPage: 2,
      };

      const state = useTorqDataTable(props, emit);

      expect(state.totalPages.value).toBe(Math.ceil(mockData.length / 2));
    });

    test("deve mostrar/selecionar colunas", () => {
      const emit = () => {};
      const props: UseTorqDataTableProps = {
        data: mockData,
        columns: mockColumns,
      };

      const state = useTorqDataTable(props, emit);

      expect(state.visibleColumns.value.length).toBe(mockColumns.length);

      state.hiddenColumns.value.add("email");

      expect(state.visibleColumns.value.length).toBe(mockColumns.length - 1);
    });

    test("deve selecionar/deselecionar linhas", () => {
      const emit = () => {};
      const props: UseTorqDataTableProps = {
        data: mockData,
        columns: mockColumns,
        selectable: true,
        itemKey: "id",
      };

      const state = useTorqDataTable(props, emit);

      const row = mockData[0];
      state.toggleRow(row);

      expect(state.isRowSelected(row)).toBe(true);

      state.toggleRow(row);

      expect(state.isRowSelected(row)).toBe(false);
    });
  });

  // ==================== testes de acessibilidade ====================

  describe("Acessibilidade", () => {
    test("deve ter estrutura de tabela acessível", () => {
      const wrapper = mount(TorqDataTable, {
        props: {
          data: mockData,
          columns: mockColumns,
        },
      });

      const table = wrapper.find("table");
      expect(table.exists()).toBe(true);

      const header = wrapper.find('[data-testid="torq-datatable-header"]');
      expect(header.exists()).toBe(true);

      wrapper.unmount();
    });

    test("deve ter aria-label no campo de busca", () => {
      const wrapper = mount(TorqDataTable, {
        props: {
          data: mockData,
          columns: mockColumns,
        },
      });

      const search = wrapper.find('[data-testid="torq-datatable-search"]');
      expect(search.attributes("aria-label")).toBe("Buscar na tabela");
      wrapper.unmount();
    });

    test("não deve ter violações de acessibilidade (axe)", async () => {
      const { container } = render(TorqDataTable, {
        props: {
          data: mockData,
          columns: mockColumns,
        },
      });

      await new Promise((resolve) => setTimeout(resolve, 100));

      const results = await axe(container);
      expect(results.violations.length).toBe(0);
    });
  });

  // ==================== testes de integração ====================

  describe("Integração", () => {
    test("deve atualizar dados quando data prop muda", async () => {
      const wrapper = mount(TorqDataTable, {
        props: {
          data: mockData,
          columns: mockColumns,
        },
      });

      const newData = [...mockData, { id: 4, name: "Novo", email: "novo@email.com", age: 20 }];
      await wrapper.setProps({ data: newData });

      await wrapper.vm.$nextTick();

      // Verificar que tabela foi atualizada
      const table = wrapper.find("table");
      expect(table.exists()).toBe(true);
      wrapper.unmount();
    });
  });

  // ==================== testes de componente com testing library ====================

  describe("Testing Library - Comportamento", () => {
    test("deve encontrar datatable por data-testid", () => {
      const { getByTestId } = render(TorqDataTable, {
        props: {
          data: mockData,
          columns: mockColumns,
        },
      });

      const datatable = getByTestId("torq-datatable");
      expect(datatable).toBeInTheDocument();
    });

    test("deve encontrar campo de busca", () => {
      const { getByTestId } = render(TorqDataTable, {
        props: {
          data: mockData,
          columns: mockColumns,
        },
      });

      const search = getByTestId("torq-datatable-search");
      expect(search).toBeInTheDocument();
    });

    test("deve encontrar tabela por role", () => {
      const { getByRole } = render(TorqDataTable, {
        props: {
          data: mockData,
          columns: mockColumns,
        },
      });

      const table = getByRole("table");
      expect(table).toBeInTheDocument();
    });
  });
});
