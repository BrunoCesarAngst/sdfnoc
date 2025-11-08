import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { mount } from "@vue/test-utils";
import { defineComponent } from "vue";
import { useTorqNotifications } from "@torq/ds";

describe("useTorqNotifications", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("deve criar instância com valores padrão", () => {
    const TestComponent = defineComponent({
      setup() {
        const notifications = useTorqNotifications();
        return { notifications };
      },
      template: "<div>Test</div>",
    });

    const wrapper = mount(TestComponent);
    const { notifications } = wrapper.vm as {
      notifications: ReturnType<typeof useTorqNotifications>;
    };

    expect(notifications.notifications.value).toEqual([]);
  });

  it("deve adicionar notificação", () => {
    const TestComponent = defineComponent({
      setup() {
        const notifications = useTorqNotifications();
        const id = notifications.add({
          variant: "info",
          message: "Test message",
        });
        return { notifications, id };
      },
      template: "<div>Test</div>",
    });

    const wrapper = mount(TestComponent);
    const { notifications } = wrapper.vm as {
      notifications: ReturnType<typeof useTorqNotifications>;
    };

    expect(notifications.notifications.value.length).toBe(1);
    expect(notifications.notifications.value[0].message).toBe("Test message");
    expect(notifications.notifications.value[0].variant).toBe("info");
  });

  it("deve remover notificação por ID", () => {
    const TestComponent = defineComponent({
      setup() {
        const notifications = useTorqNotifications();
        const id = notifications.info("Test");
        notifications.remove(id);
        return { notifications };
      },
      template: "<div>Test</div>",
    });

    const wrapper = mount(TestComponent);
    const { notifications } = wrapper.vm as {
      notifications: ReturnType<typeof useTorqNotifications>;
    };

    expect(notifications.notifications.value.length).toBe(0);
  });

  it("deve limpar todas as notificações", () => {
    const TestComponent = defineComponent({
      setup() {
        const notifications = useTorqNotifications();
        notifications.info("Test 1");
        notifications.info("Test 2");
        notifications.clear();
        return { notifications };
      },
      template: "<div>Test</div>",
    });

    const wrapper = mount(TestComponent);
    const { notifications } = wrapper.vm as {
      notifications: ReturnType<typeof useTorqNotifications>;
    };

    expect(notifications.notifications.value.length).toBe(0);
  });

  it("deve auto-remover notificação após duração", () => {
    const TestComponent = defineComponent({
      setup() {
        const notifications = useTorqNotifications({ defaultDuration: 1000 });
        notifications.info("Test");
        return { notifications };
      },
      template: "<div>Test</div>",
    });

    const wrapper = mount(TestComponent);
    const { notifications } = wrapper.vm as {
      notifications: ReturnType<typeof useTorqNotifications>;
    };

    expect(notifications.notifications.value.length).toBe(1);

    vi.advanceTimersByTime(1000);

    expect(notifications.notifications.value.length).toBe(0);
  });

  it("deve limitar número máximo de notificações", () => {
    const TestComponent = defineComponent({
      setup() {
        const notifications = useTorqNotifications({ maxNotifications: 3 });
        notifications.info("Test 1");
        notifications.info("Test 2");
        notifications.info("Test 3");
        notifications.info("Test 4");
        notifications.info("Test 5");
        return { notifications };
      },
      template: "<div>Test</div>",
    });

    const wrapper = mount(TestComponent);
    const { notifications } = wrapper.vm as {
      notifications: ReturnType<typeof useTorqNotifications>;
    };

    expect(notifications.notifications.value.length).toBeLessThanOrEqual(3);
  });

  it("deve ter métodos helper para cada variante", () => {
    const TestComponent = defineComponent({
      setup() {
        const notifications = useTorqNotifications();
        notifications.info("Info message");
        notifications.success("Success message");
        notifications.warning("Warning message");
        notifications.error("Error message");
        return { notifications };
      },
      template: "<div>Test</div>",
    });

    const wrapper = mount(TestComponent);
    const { notifications } = wrapper.vm as {
      notifications: ReturnType<typeof useTorqNotifications>;
    };

    expect(notifications.notifications.value.length).toBe(4);
    expect(notifications.notifications.value[0].variant).toBe("info");
    expect(notifications.notifications.value[1].variant).toBe("success");
    expect(notifications.notifications.value[2].variant).toBe("warning");
    expect(notifications.notifications.value[3].variant).toBe("error");
  });
});
