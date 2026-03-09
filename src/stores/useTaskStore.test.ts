import { describe, it, expect, vi, beforeEach } from "vitest";
import { useTaskStore } from "@/stores/useTaskStore";

// Mock api
vi.mock("@/lib/api", () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
    put: vi.fn(),
    delete: vi.fn(),
  },
}));

describe("useTaskStore", () => {
  beforeEach(() => {
    useTaskStore.setState({ tasks: [], loading: false, inboxCount: 0 });
  });

  it("has correct initial state", () => {
    const state = useTaskStore.getState();
    expect(state.tasks).toEqual([]);
    expect(state.loading).toBe(false);
    expect(state.inboxCount).toBe(0);
  });

  it("exposes fetchTasks, createTask, updateTask, completeTask, deleteTask", () => {
    const state = useTaskStore.getState();
    expect(typeof state.fetchTasks).toBe("function");
    expect(typeof state.createTask).toBe("function");
    expect(typeof state.updateTask).toBe("function");
    expect(typeof state.completeTask).toBe("function");
    expect(typeof state.deleteTask).toBe("function");
  });
});
