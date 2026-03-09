import { describe, it, expect, vi, beforeEach } from "vitest";
import { useChatStore } from "@/stores/useChatStore";

vi.mock("@/lib/api", () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
  },
}));

describe("useChatStore", () => {
  beforeEach(() => {
    useChatStore.setState({
      messages: [],
      sessionId: null,
      isAITyping: false,
      liveContext: null,
      requiresConfirmation: false,
      confirmationOptions: [],
    });
  });

  it("has correct initial state", () => {
    const state = useChatStore.getState();
    expect(state.messages).toEqual([]);
    expect(state.isAITyping).toBe(false);
    expect(state.liveContext).toBeNull();
  });

  it("exposes sendMessage, confirmChoice, loadHistory, clearChat", () => {
    const state = useChatStore.getState();
    expect(typeof state.sendMessage).toBe("function");
    expect(typeof state.confirmChoice).toBe("function");
    expect(typeof state.loadHistory).toBe("function");
    expect(typeof state.clearChat).toBe("function");
  });
});
