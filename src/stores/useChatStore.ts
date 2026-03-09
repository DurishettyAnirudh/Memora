import { create } from "zustand";
import { chatApi } from "@/lib/api-client/chat";
import { useTaskStore } from "@/stores/useTaskStore";
import { useCalendarStore } from "@/stores/useCalendarStore";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  events?: SystemEvent[];
  liveContext?: LiveContext;
}

export interface SystemEvent {
  type: string;
  message: string;
  data?: Record<string, unknown>;
}

export interface LiveContext {
  type: "idle" | "task_preview" | "conflict" | "memory_recalled";
  data: Record<string, unknown>;
}

export interface ConfirmationOption {
  id: string;
  label: string;
  description: string;
}

interface ChatState {
  messages: ChatMessage[];
  sessionId: string | null;
  isAITyping: boolean;
  liveContext: LiveContext | null;
  requiresConfirmation: boolean;
  confirmationOptions: ConfirmationOption[];
  sendMessage: (content: string) => Promise<void>;
  confirmChoice: (optionId: string) => Promise<void>;
  loadHistory: () => Promise<void>;
  clearChat: () => void;
}

export const useChatStore = create<ChatState>((set, get) => ({
  messages: [],
  sessionId: null,
  isAITyping: false,
  liveContext: null,
  requiresConfirmation: false,
  confirmationOptions: [],

  sendMessage: async (content) => {
    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content,
      timestamp: new Date().toISOString(),
    };
    set((s) => ({
      messages: [...s.messages, userMsg],
      isAITyping: true,
    }));

    try {
      // Build history from previous messages (last 10)
      const history = get()
        .messages.slice(-10)
        .map((m) => ({ role: m.role, content: m.content }));
      const res = await chatApi.sendMessage(
        content,
        get().sessionId ?? undefined,
        history
      );
      const data = res.data;

      const aiMsg: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: data.reply,
        timestamp: new Date().toISOString(),
        events: data.events,
        liveContext: data.live_context,
      };

      set({
        messages: [...get().messages, aiMsg],
        sessionId: data.session_id,
        isAITyping: false,
        liveContext: data.live_context,
        requiresConfirmation: data.requires_confirmation ?? false,
        confirmationOptions: data.confirmation_options ?? [],
      });

      // Refresh dependent stores after AI actions
      if (data.events?.length) {
        useTaskStore.getState().fetchTasks({});
        const now = new Date();
        const start = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
        const end = new Date(now.getFullYear(), now.getMonth() + 1, 0).toISOString();
        useCalendarStore.getState().fetchEvents(start, end);
      }
    } catch {
      set({ isAITyping: false });
    }
  },

  confirmChoice: async (optionId) => {
    const sessionId = get().sessionId;
    if (!sessionId) return;

    set({ isAITyping: true });
    try {
      const res = await chatApi.confirmChoice(sessionId, optionId);
      const data = res.data;
      const aiMsg: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: data.reply,
        timestamp: new Date().toISOString(),
        events: data.events,
        liveContext: data.live_context,
      };
      set((s) => ({
        messages: [...s.messages, aiMsg],
        isAITyping: false,
        liveContext: data.live_context,
        requiresConfirmation: false,
        confirmationOptions: [],
      }));

      // Refresh after confirmation actions
      if (data.events?.length) {
        useTaskStore.getState().fetchTasks({});
        const now = new Date();
        const start = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
        const end = new Date(now.getFullYear(), now.getMonth() + 1, 0).toISOString();
        useCalendarStore.getState().fetchEvents(start, end);
      }
    } catch {
      set({ isAITyping: false });
    }
  },

  loadHistory: async () => {
    try {
      const res = await chatApi.getHistory(get().sessionId ?? undefined);
      set({ messages: res.data.messages ?? [] });
    } catch {
      // ignore
    }
  },

  clearChat: () =>
    set({
      messages: [],
      sessionId: null,
      liveContext: null,
      requiresConfirmation: false,
      confirmationOptions: [],
    }),
}));
